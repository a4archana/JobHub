/**
 * Job Seeker Applications Page
 */
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { applicationService } from '../services/applicationService';
import { formatDate, getStatusColor } from '../utils/helpers';
import { Eye, Trash2 } from 'lucide-react';

export const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchApplications();
  }, [page, statusFilter]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await applicationService.getSeekerApplications({
        status: statusFilter,
        page,
        limit: 10,
      });
      setApplications(response.data.applications);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex justify-between items-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-800'>My Applications</h1>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className='px-4 py-2 border border-gray-300 rounded-lg'
          >
            <option value=''>All Status</option>
            <option value='pending'>Pending</option>
            <option value='interview'>Interview</option>
            <option value='accepted'>Accepted</option>
            <option value='rejected'>Rejected</option>
          </select>
        </div>

        {loading ? (
          <div className='text-center py-12'>
            <div className='inline-block animate-spin'>
              <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full'></div>
            </div>
          </div>
        ) : applications.length === 0 ? (
          <div className='text-center py-12 bg-white rounded-lg'>
            <p className='text-xl text-gray-600'>No applications yet. Start applying now!</p>
          </div>
        ) : (
          <>
            <div className='grid gap-6 mb-8'>
              {applications.map((app) => (
                <div key={app._id} className='bg-white rounded-lg shadow-md p-6'>
                  <div className='flex justify-between items-start mb-4'>
                    <div>
                      <h3 className='text-2xl font-bold text-gray-800'>{app.jobTitle}</h3>
                      <p className='text-gray-600'>{app.companyName}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full font-semibold text-sm ${getStatusColor(app.status)}`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>

                  <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-gray-600'>
                    <div>
                      <p className='font-semibold'>Applied On</p>
                      <p>{formatDate(app.appliedAt)}</p>
                    </div>
                    {app.interviewDate && (
                      <div>
                        <p className='font-semibold'>Interview Date</p>
                        <p>{formatDate(app.interviewDate)}</p>
                      </div>
                    )}
                    {app.feedback && (
                      <div className='col-span-2'>
                        <p className='font-semibold'>Feedback</p>
                        <p>{app.feedback}</p>
                      </div>
                    )}
                  </div>

                  {app.coverLetter && (
                    <div className='bg-gray-50 p-4 rounded-lg mb-4'>
                      <p className='font-semibold mb-2'>Cover Letter</p>
                      <p className='text-gray-700'>{app.coverLetter}</p>
                    </div>
                  )}

                  {app.resume && (
                    <div className='mb-4'>
                      <p className='font-semibold mb-2'>Resume</p>
                      <a
                        href={app.resume}
                        target='_blank'
                        rel='noreferrer'
                        className='text-blue-600 underline'
                      >
                        {app.resumeName || 'View Resume'}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className='flex justify-center gap-2'>
                <button
                  onClick={() => setPage(prev => Math.max(1, prev - 1))}
                  disabled={page === 1}
                  className='px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50'
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-4 py-2 rounded-lg ${
                      page === p
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={page === totalPages}
                  className='px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50'
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
