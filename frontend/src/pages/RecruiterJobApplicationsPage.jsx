import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { applicationService } from '../services/applicationService';
import { toast } from 'react-toastify';
import { formatDate, getStatusColor } from '../utils/helpers';

export const RecruiterJobApplicationsPage = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await applicationService.getJobApplications(jobId, { limit: 100 });
      setApplications(res.data.applications);
    } catch (err) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-6xl mx-auto'>
        <div className='flex justify-between items-center mb-6'>
          <h1 className='text-3xl font-bold'>Applicants for Job</h1>
          <Link to='/recruiter/dashboard' className='text-blue-600'>Back to Dashboard</Link>
        </div>

        {loading ? (
          <div className='text-center py-12'>Loading...</div>
        ) : applications.length === 0 ? (
          <div className='text-center py-12 bg-white rounded-lg'>No applicants yet</div>
        ) : (
          <div className='grid md:grid-cols-3 gap-6'>
            <div className='col-span-1 space-y-4'>
              {applications.map(app => (
                <button
                  key={app._id}
                  onClick={() => setSelected(app)}
                  className={`w-full text-left p-4 bg-white rounded-lg shadow ${selected && selected._id === app._id ? 'ring-2 ring-blue-500' : ''}`}>
                  <div className='flex justify-between items-center'>
                    <div>
                      <h3 className='font-semibold'>{app.jobSeeker?.fullName || 'Applicant'}</h3>
                      <p className='text-sm text-gray-600'>{app.jobSeeker?.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(app.status)}`}>{app.status}</span>
                  </div>
                  <p className='text-sm text-gray-500 mt-2'>{formatDate(app.appliedAt)}</p>
                </button>
              ))}
            </div>

            <div className='col-span-2 bg-white rounded-lg p-6 shadow'>
              {!selected ? (
                <div className='text-gray-600'>Select an applicant to see details</div>
              ) : (
                <div>
                  <h2 className='text-2xl font-bold mb-2'>{selected.jobSeeker?.fullName}</h2>
                  <p className='text-gray-600 mb-4'>{selected.jobSeeker?.email} • {selected.jobSeeker?.phone}</p>

                  <div className='mb-4'>
                    <h3 className='font-semibold'>Cover Letter</h3>
                    <p className='text-gray-700'>{selected.coverLetter || '—'}</p>
                  </div>

                  {selected.resume && (
                    <div className='mb-4'>
                      <h3 className='font-semibold'>Resume</h3>
                      <a href={selected.resume} target='_blank' rel='noreferrer' className='text-blue-600 underline'>
                        {selected.resumeName || 'View Resume'}
                      </a>
                    </div>
                  )}

                  <div className='mb-4'>
                    <h3 className='font-semibold'>Skills</h3>
                    <div className='flex flex-wrap gap-2 mt-2'>
                      {(selected.jobSeeker?.skills || []).map((s, i) => (
                        <span key={i} className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className='flex gap-2'>
                    <button
                      onClick={() => changeStatus(selected._id, 'accepted')}
                      className='bg-green-600 text-white px-4 py-2 rounded'>Accept</button>
                    <button
                      onClick={() => changeStatus(selected._id, 'interview')}
                      className='bg-yellow-500 text-white px-4 py-2 rounded'>Interview</button>
                    <button
                      onClick={() => changeStatus(selected._id, 'rejected')}
                      className='bg-red-600 text-white px-4 py-2 rounded'>Reject</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  async function changeStatus(id, status) {
    try {
      await applicationService.updateApplicationStatus(id, status);
      toast.success('Status updated');
      fetchApplications();
    } catch (err) {
      toast.error('Failed to update status');
    }
  }
};
