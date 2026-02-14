/**
 * Recruiter Dashboard Page
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { jobService } from '../services/jobService';
import { applicationService } from '../services/applicationService';
import { Briefcase, Users, Eye, Trash2, Plus, Settings } from 'lucide-react';

export const RecruiterDashboardPage = () => {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    pending: 0,
    accepted: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const jobsRes = await jobService.getRecruiterJobs(1, 100);
      setJobs(jobsRes.data.jobs);

      const appsRes = await applicationService.getRecruiterAllApplications({ limit: 100 });
      const allApps = appsRes.data.applications;

      setStats({
        totalJobs: jobsRes.data.jobs.length,
        totalApplications: allApps.length,
        pending: allApps.filter(a => a.status === 'pending').length,
        accepted: allApps.filter(a => a.status === 'accepted').length,
      });
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      await jobService.deleteJob(jobId);
      toast.success('Job deleted');
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to delete job');
    }
  };

  const handlePublishJob = async (jobId) => {
    try {
      await jobService.changeJobStatus(jobId, 'open');
      toast.success('Job published');
      fetchDashboardData();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to publish job';
      toast.error(message);
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex justify-between items-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-800'>Recruiter Dashboard</h1>
          <Link
            to='/recruiter/create-job'
            className='flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700'
          >
            <Plus size={20} /> Post New Job
          </Link>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Total Jobs Posted</p>
                <p className='text-4xl font-bold text-blue-600'>{stats.totalJobs}</p>
              </div>
              <Briefcase className='text-blue-600' size={40} />
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Total Applications</p>
                <p className='text-4xl font-bold text-green-600'>{stats.totalApplications}</p>
              </div>
              <Users className='text-green-600' size={40} />
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Pending Review</p>
                <p className='text-4xl font-bold text-yellow-600'>{stats.pending}</p>
              </div>
              <Eye className='text-yellow-600' size={40} />
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Accepted</p>
                <p className='text-4xl font-bold text-green-600'>{stats.accepted}</p>
              </div>
              <Users className='text-green-600' size={40} />
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className='bg-white rounded-lg shadow-md p-8'>
          <h2 className='text-2xl font-bold mb-6'>Your Job Postings</h2>
          {loading ? (
            <div className='text-center py-12'>
              <div className='animate-spin inline-block'>
                <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full'></div>
              </div>
            </div>
          ) : jobs.length === 0 ? (
            <p className='text-gray-600 text-center py-8'>No jobs posted yet</p>
          ) : (
            <div className='space-y-4'>
              {jobs.map(job => (
                <div key={job._id} className='flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50'>
                  <div>
                    <h3 className='font-bold text-lg'>{job.title}</h3>
                    <p className='text-gray-600'>{job.location} • {job.applicantsCount} applicants</p>
                  </div>
                  <div className='flex gap-3'>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      job.status === 'open' ? 'bg-green-100 text-green-800' :
                      job.status === 'closed' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {job.status}
                    </span>
                    <Link
                      to={`/recruiter/job/${job._id}/applications`}
                      className='bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700'
                    >
                      View Applicants
                    </Link>
                    {/* Publish button shown when job is not open */}
                    {job.status !== 'open' && (
                      <button
                        onClick={() => handlePublishJob(job._id)}
                        className='bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700'
                      >
                        Publish
                      </button>
                    )}
                    <Link
                      to={`/recruiter/edit-job/${job._id}`}
                      className='bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700'
                    >
                      <Settings size={18} />
                    </Link>
                    <button
                      onClick={() => handleDeleteJob(job._id)}
                      className='bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700'
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
