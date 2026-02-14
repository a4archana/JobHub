/**
 * Authentication Routes
 * POST /api/auth/register - Register
 * POST /api/auth/login - Login
 * POST /api/auth/logout - Logout
 * POST /api/auth/refresh - Refresh token
 * GET /api/auth/me - Get current user
 */
import express from 'express';
import { body } from 'express-validator';
import {
  register,
  login,
  logout,
  refreshToken,
  getCurrentUser,
} from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('fullName').notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('confirmPassword').notEmpty().withMessage('Confirm password is required'),
    body('role').isIn(['job_seeker', 'recruiter']).withMessage('Invalid role'),
    body('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  ],
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  login
);

router.post('/logout', logout);
router.post('/refresh', refreshToken);
router.get('/me', authenticateToken, getCurrentUser);

export default router;
