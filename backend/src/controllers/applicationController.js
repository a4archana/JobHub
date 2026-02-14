/**
 * Application Controller
 * Handles job applications
 */
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { handleValidationErrors } from '../utils/validation.js';

/**
 * Apply for a job
 * POST /api/applications
 */
export const applyJob = async (req, res, next) => {
  try {
    const validationError = handleValidationErrors(req, res);
    if (validationError) return validationError;

    const { jobId, coverLetter } = req.body;
    const { resume, resumeName } = req.body;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      jobSeeker: req.user.userId,
    });

    if (existingApplication) {
      return res.status(409).json({ message: 'You have already applied for this job' });
    }

    // Create application
    const application = new Application({
      job: jobId,
      jobSeeker: req.user.userId,
      recruiter: job.company,
      jobTitle: job.title,
      companyName: job.companyName,
      coverLetter,
      resume: resume || undefined,
      // optionally store resume filename
      resumeName: resumeName || undefined,
      status: 'pending',
    });

    await application.save();

    // Increment applicants count
    job.applicantsCount += 1;
    await job.save();

    res.status(201).json({
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get applications for job seeker
 * GET /api/applications/seeker/my-applications
 */
export const getSeekerApplications = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { jobSeeker: req.user.userId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const applications = await Application.find(filter)
      .populate('job')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(filter);

    res.json({
      applications,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get applications for a recruiter's job
 * GET /api/applications/recruiter/job/:jobId
 */
export const getJobApplications = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check authorization
    if (job.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const filter = { job: req.params.jobId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const applications = await Application.find(filter)
      .populate('jobSeeker', 'fullName email phone skills')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(filter);

    res.json({
      applications,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a seeker's application for a specific job
 * GET /api/applications/seeker/job/:jobId
 */
export const getSeekerApplicationForJob = async (req, res, next) => {
  try {
    const app = await Application.findOne({ job: req.params.jobId, jobSeeker: req.user.userId });
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json({ application: app });
  } catch (error) {
    next(error);
  }
};

/**
 * Update application status (Recruiter)
 * PATCH /api/applications/:id/status
 */
export const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status, feedback } = req.body;

    if (!['pending', 'accepted', 'rejected', 'interview'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check authorization
    if (application.recruiter.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    application.status = status;
    if (feedback) application.feedback = feedback;

    await application.save();

    res.json({
      message: 'Application status updated',
      application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single application
 * GET /api/applications/:id
 */
export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('job')
      .populate('jobSeeker', 'fullName email phone skills');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check authorization
    if (
      application.jobSeeker.toString() !== req.user.userId &&
      application.recruiter.toString() !== req.user.userId
    ) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.json({ application });
  } catch (error) {
    next(error);
  }
};

/**
 * Get recruiter's all applications
 * GET /api/applications/recruiter/all
 */
export const getRecruiterAllApplications = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    // Get all jobs by this recruiter
    const jobs = await Job.find({ company: req.user.userId }).select('_id');
    const jobIds = jobs.map(job => job._id);

    const filter = { job: { $in: jobIds } };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const applications = await Application.find(filter)
      .populate('job', 'title companyName')
      .populate('jobSeeker', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(filter);

    res.json({
      applications,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};
