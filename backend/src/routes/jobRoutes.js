/**
 * Job Routes
 * GET /api/jobs - Get all jobs
 * POST /api/jobs - Create job
 * GET /api/jobs/:id - Get job by ID
 * PUT /api/jobs/:id - Update job
 * DELETE /api/jobs/:id - Delete job
 * GET /api/jobs/recruiter/my-jobs - Get recruiter's jobs
 * PATCH /api/jobs/:id/status - Change job status
 */
import express from 'express';
import { body } from 'express-validator';
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  getRecruiterJobs,
  changeJobStatus,
} from '../controllers/jobController.js';
import { authenticateToken, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllJobs);
router.get('/:id', getJobById);

// Protected routes for recruiters
router.post(
  '/',
  authenticateToken,
  authorize('recruiter'),
  [
    body('title').notEmpty().withMessage('Job title is required'),
    body('description').notEmpty().withMessage('Job description is required'),
    body('location').notEmpty().withMessage('Location is required'),
    body('salary.min').isNumeric().withMessage('Min salary must be a number'),
    body('salary.max').isNumeric().withMessage('Max salary must be a number'),
    body('jobType').isIn(['Full-time', 'Part-time', 'Contract', 'Internship']).withMessage('Invalid job type'),
    body('experienceLevel').isIn(['Entry', 'Mid', 'Senior', 'Lead']).withMessage('Invalid experience level'),
    body('deadline').isISO8601().withMessage('Invalid deadline date'),
  ],
  createJob
);

router.put('/:id', authenticateToken, authorize('recruiter'), updateJob);
router.delete('/:id', authenticateToken, authorize('recruiter'), deleteJob);
router.patch('/:id/status', authenticateToken, authorize('recruiter'), changeJobStatus);

// Get recruiter's jobs
router.get('/recruiter/my-jobs', authenticateToken, authorize('recruiter'), getRecruiterJobs);

export default router;
