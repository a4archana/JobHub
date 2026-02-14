/**
 * User Service
 * User-related API calls
 */
import api from './api';

export const userService = {
  getUserProfile: (id) => api.get(`/users/${id}`),
  updateProfile: (data) => api.put('/users/profile', data),
  getAllUsers: (filters) => api.get('/users', { params: filters }),
  deactivateUser: (id) => api.patch(`/users/${id}/deactivate`),
  activateUser: (id) => api.patch(`/users/${id}/activate`),
  getUserStats: () => api.get('/users/stats/dashboard'),
};
