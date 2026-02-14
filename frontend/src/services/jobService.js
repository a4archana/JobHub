/**
 * Job Service
 * Job-related API calls
 */
import api from './api';

export const jobService = {
  getAllJobs: (filters) => api.get('/jobs', { params: filters }),
  getJobById: (id) => api.get(`/jobs/${id}`),
  createJob: (data) => api.post('/jobs', data),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
  getRecruiterJobs: (page = 1, limit = 10) =>
    api.get('/jobs/recruiter/my-jobs', { params: { page, limit } }),
  changeJobStatus: (id, status) => api.patch(`/jobs/${id}/status`, { status }),
};
