/**
 * User Controller
 * Handles user profile and account operations
 */
import User from '../models/User.js';
import { handleValidationErrors } from '../utils/validation.js';

/**
 * Get user profile
 * GET /api/users/:id
 */
export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    next(error);
  }
};

/**
 * Update user profile
 * PUT /api/users/profile
 */
export const updateProfile = async (req, res, next) => {
  try {
    const validationError = handleValidationErrors(req, res);
    if (validationError) return validationError;

    const { fullName, phone, bio, skills, experience, location, expectedSalary, resumeUrl } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        fullName,
        phone,
        bio,
        skills,
        experience,
        location,
        expectedSalary,
        resume: resumeUrl,
      },
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all users (Admin only)
 * GET /api/users
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const { role, page = 1, limit = 10, search } = req.query;

    const filter = {};
    if (role) filter.role = role;

    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(filter);

    res.json({
      users,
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
 * Deactivate user (Admin only)
 * PATCH /api/users/:id/deactivate
 */
export const deactivateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'User deactivated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Activate user (Admin only)
 * PATCH /api/users/:id/activate
 */
export const activateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'User activated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user statistics (Admin only)
 * GET /api/users/stats/dashboard
 */
export const getUserStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const jobSeekers = await User.countDocuments({ role: 'job_seeker' });
    const recruiters = await User.countDocuments({ role: 'recruiter' });
    const admins = await User.countDocuments({ role: 'admin' });
    const activeUsers = await User.countDocuments({ isActive: true });

    res.json({
      stats: {
        totalUsers,
        jobSeekers,
        recruiters,
        admins,
        activeUsers,
      },
    });
  } catch (error) {
    next(error);
  }
};
