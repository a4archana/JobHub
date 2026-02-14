/**
 * Application Service
 * Application-related API calls
 */
import api from './api';

export const applicationService = {
  applyJob: (data) => api.post('/applications', data),
  getSeekerApplicationForJob: (jobId) => api.get(`/applications/seeker/job/${jobId}`),
  getSeekerApplications: (filters) =>
    api.get('/applications/seeker/my-applications', { params: filters }),
  getJobApplications: (jobId, filters) =>
    api.get(`/applications/recruiter/job/${jobId}`, { params: filters }),
  getRecruiterAllApplications: (filters) =>
    api.get('/applications/recruiter/all', { params: filters }),
  getApplicationById: (id) => api.get(`/applications/${id}`),
  updateApplicationStatus: (id, status, feedback) =>
    api.patch(`/applications/${id}/status`, { status, feedback }),
};
