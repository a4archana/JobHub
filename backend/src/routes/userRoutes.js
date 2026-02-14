/**
 * User Routes
 * GET /api/users - Get all users (admin)
 * GET /api/users/:id - Get user profile
 * PUT /api/users/profile - Update profile
 * PATCH /api/users/:id/activate - Activate user (admin)
 * PATCH /api/users/:id/deactivate - Deactivate user (admin)
 * GET /api/users/stats/dashboard - User statistics (admin)
 */
import express from 'express';
import { body } from 'express-validator';
import {
  getUserProfile,
  updateProfile,
  getAllUsers,
  deactivateUser,
  activateUser,
  getUserStats,
} from '../controllers/userController.js';
import { authenticateToken, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/:id', getUserProfile);

// Protected routes
router.put(
  '/profile',
  authenticateToken,
  [
    body('fullName').optional().notEmpty().withMessage('Full name cannot be empty'),
    body('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  ],
  updateProfile
);

// Admin routes
router.get('/', authenticateToken, authorize('admin'), getAllUsers);
router.patch('/:id/deactivate', authenticateToken, authorize('admin'), deactivateUser);
router.patch('/:id/activate', authenticateToken, authorize('admin'), activateUser);
router.get('/stats/dashboard', authenticateToken, authorize('admin'), getUserStats);

export default router;
