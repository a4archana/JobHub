/**
 * Job Controller
 * Handles job CRUD operations and search
 */
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { handleValidationErrors } from '../utils/validation.js';

/**
 * Create a new job
 * POST /api/jobs
 */
export const createJob = async (req, res, next) => {
  try {
    const validationError = handleValidationErrors(req, res);
    if (validationError) return validationError;

    const { title, description, location, salary, jobType, experienceLevel, requiredSkills, qualifications, benefits, deadline } = req.body;

    const job = new Job({
      title,
      description,
      company: req.user.userId,
      companyName: req.body.companyName || 'Company',
      location,
      salary,
      jobType,
      experienceLevel,
      requiredSkills: requiredSkills || [],
      qualifications,
      benefits: benefits || [],
      deadline,
      status: 'draft',
    });

    await job.save();

    res.status(201).json({
      message: 'Job created successfully',
      job,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all jobs with filters and pagination
 * GET /api/jobs
 */
export const getAllJobs = async (req, res, next) => {
  try {
    const { search, location, jobType, experienceLevel, minSalary, maxSalary, page = 1, limit = 10 } = req.query;

    // Build filter object
    const filter = { status: 'open' };

    if (search) {
      filter.$text = { $search: search };
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      filter.jobType = jobType;
    }

    if (experienceLevel) {
      filter.experienceLevel = experienceLevel;
    }

    if (minSalary || maxSalary) {
      filter['salary.min'] = {};
      if (minSalary) filter['salary.min'].$gte = parseInt(minSalary);
      if (maxSalary) filter['salary.max'] = { ...(filter['salary.max'] || {}), $lte: parseInt(maxSalary) };
    }

    const skip = (page - 1) * limit;

    const jobs = await Job.find(filter)
      .populate('company', 'fullName email companyName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalJobs = await Job.countDocuments(filter);

    res.json({
      jobs,
      pagination: {
        total: totalJobs,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(totalJobs / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single job by ID
 * GET /api/jobs/:id
 */
export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('company', 'fullName email companyName');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json({ job });
  } catch (error) {
    next(error);
  }
};

/**
 * Update job
 * PUT /api/jobs/:id
 */
export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job creator
    if (job.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      message: 'Job updated successfully',
      job: updatedJob,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete job
 * DELETE /api/jobs/:id
 */
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job creator
    if (job.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Delete all applications for this job
    await Application.deleteMany({ job: req.params.id });

    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * Get recruiter's jobs
 * GET /api/jobs/recruiter/my-jobs
 */
export const getRecruiterJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ company: req.user.userId }).sort({ createdAt: -1 });

    res.json({ jobs });
  } catch (error) {
    next(error);
  }
};

/**
 * Change job status
 * PATCH /api/jobs/:id/status
 */
export const changeJobStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['open', 'closed', 'draft'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    job.status = status;
    await job.save();

    res.json({
      message: 'Job status updated',
      job,
    });
  } catch (error) {
    next(error);
  }
};
