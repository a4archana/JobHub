/**
 * Application Routes
 * POST /api/applications - Apply for job
 * GET /api/applications/seeker/my-applications - Get seeker's applications
 * GET /api/applications/recruiter/job/:jobId - Get job applications
 * GET /api/applications/recruiter/all - Get all recruiter's applications
 * PATCH /api/applications/:id/status - Update application status
 * GET /api/applications/:id - Get application details
 */
import express from 'express';
import { body } from 'express-validator';
import {
  applyJob,
  getSeekerApplications,
  getJobApplications,
  updateApplicationStatus,
  getApplicationById,
  getRecruiterAllApplications,
} from '../controllers/applicationController.js';
import { getSeekerApplicationForJob } from '../controllers/applicationController.js';
import { authenticateToken, authorize } from '../middleware/auth.js';

const router = express.Router();

// Apply for job - job seekers
router.post(
  '/',
  authenticateToken,
  authorize('job_seeker'),
  [
    body('jobId').notEmpty().withMessage('Job ID is required'),
  ],
  applyJob
);

// Get seeker's applications
router.get(
  '/seeker/my-applications',
  authenticateToken,
  authorize('job_seeker'),
  getSeekerApplications
);

// Get application for current seeker for a specific job
router.get(
  '/seeker/job/:jobId',
  authenticateToken,
  authorize('job_seeker'),
  getSeekerApplicationForJob
);

// Get job applications - recruiters
router.get(
  '/recruiter/job/:jobId',
  authenticateToken,
  authorize('recruiter'),
  getJobApplications
);

// Get all recruiter applications
router.get(
  '/recruiter/all',
  authenticateToken,
  authorize('recruiter'),
  getRecruiterAllApplications
);

// Get single application
router.get('/:id', authenticateToken, getApplicationById);

// Update application status
router.patch(
  '/:id/status',
  authenticateToken,
  authorize('recruiter'),
  [
    body('status').isIn(['pending', 'accepted', 'rejected', 'interview']).withMessage('Invalid status'),
  ],
  updateApplicationStatus
);

export default router;
