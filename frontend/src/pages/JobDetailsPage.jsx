/**
 * Job Details Page
 */
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { jobService } from '../services/jobService';
import { applicationService } from '../services/applicationService';
import { useAuth } from '../hooks/useAuth';
import { MapPin, DollarSign, Clock, Users, Briefcase, ArrowLeft } from 'lucide-react';
import { formatSalary, formatDate } from '../utils/helpers';

export const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [coverLetterError, setCoverLetterError] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [resumePreviewName, setResumePreviewName] = useState('');
  const [hasApplied, setHasApplied] = useState(false);
  const [applicationData, setApplicationData] = useState(null);

  useEffect(() => {
    fetchJob();
    checkIfApplied();
  }, [id]);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const response = await jobService.getJobById(id);
      setJob(response.data.job);
    } catch (error) {
      toast.error('Failed to load job details');
      navigate('/jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to apply');
      navigate('/login');
      return;
    }

    if (user?.role !== 'job_seeker') {
      toast.error('Only job seekers can apply');
      return;
    }

    // Final client-side validation before submit
    const validationError = validateCoverLetter(coverLetter);
    if (validationError) {
      setCoverLetterError(validationError);
      toast.error(validationError);
      return;
    }

    try {
      setApplying(true);
      // If a resume file is provided, convert to base64
      let resumeBase64 = undefined;
      let resumeName = undefined;
      if (resumeFile) {
        resumeName = resumeFile.name;
        resumeBase64 = await fileToBase64(resumeFile);
      }

      await applicationService.applyJob({
        jobId: id,
        coverLetter,
        resume: resumeBase64,
        resumeName,
      });
      toast.success('Application submitted successfully!');
      setShowApplicationForm(false);
      setCoverLetter('');
      setHasApplied(true);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to apply';
      toast.error(message);
    } finally {
      setApplying(false);
    }
  };

  // helper to convert file to base64
  const fileToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });

  const checkIfApplied = async () => {
    try {
      const res = await applicationService.getSeekerApplicationForJob(id);
      if (res.data && res.data.application) {
        setHasApplied(true);
        setApplicationData(res.data.application);
      }
    } catch (err) {
      // 404 means not applied — ignore
    }
  };

  // Client-side validation helper
  const validateCoverLetter = (text) => {
    if (!text || !text.trim()) return 'Cover letter is required.';
    const len = text.trim().length;
    if (len < 50) return 'Please provide at least 50 characters in your cover letter.';
    if (len > 1000) return 'Cover letter cannot exceed 1000 characters.';
    return '';
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='animate-spin'>
          <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full'></div>
        </div>
      </div>
    );
  }

  if (!job) {
    return <div className='text-center py-12 text-gray-600'>Job not found</div>;
  }

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-4xl mx-auto'>
        {/* Back Button */}
        <button
          onClick={() => navigate('/jobs')}
          className='flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6'
        >
          <ArrowLeft size={20} /> Back to Jobs
        </button>

        {/* Job Header */}
        <div className='bg-white rounded-lg shadow-md p-8 mb-8'>
          <div className='flex justify-between items-start mb-4'>
            <div>
              <h1 className='text-4xl font-bold text-gray-800 mb-2'>{job.title}</h1>
              <p className='text-xl text-gray-600'>{job.companyName}</p>
            </div>
            <span className='bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold'>
              {job.status}
            </span>
          </div>

          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-t border-b'>
            <div className='flex items-center gap-2'>
              <MapPin className='text-blue-600' size={20} />
              <div>
                <p className='text-sm text-gray-600'>Location</p>
                <p className='font-semibold'>{job.location}</p>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <DollarSign className='text-green-600' size={20} />
              <div>
                <p className='text-sm text-gray-600'>Salary</p>
                <p className='font-semibold'>{formatSalary(job.salary?.min)} - {formatSalary(job.salary?.max)}</p>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <Clock className='text-orange-600' size={20} />
              <div>
                <p className='text-sm text-gray-600'>Job Type</p>
                <p className='font-semibold'>{job.jobType}</p>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <Briefcase className='text-purple-600' size={20} />
              <div>
                <p className='text-sm text-gray-600'>Experience</p>
                <p className='font-semibold'>{job.experienceLevel}</p>
              </div>
            </div>
          </div>

          <div className='mt-6 text-sm text-gray-600'>
            <p>Posted: {formatDate(job.createdAt)}</p>
            <p>Deadline: {formatDate(job.deadline)}</p>
            <p>Applicants: {job.applicantsCount}</p>
          </div>
        </div>

        {/* Job Description */}
        <div className='bg-white rounded-lg shadow-md p-8 mb-8'>
          <h2 className='text-2xl font-bold mb-4'>Job Description</h2>
          <p className='text-gray-700 whitespace-pre-wrap mb-8'>{job.description}</p>

          {job.qualifications && (
            <>
              <h3 className='text-xl font-bold mb-4'>Qualifications</h3>
              <p className='text-gray-700 mb-8'>{job.qualifications}</p>
            </>
          )}

          {job.requiredSkills && job.requiredSkills.length > 0 && (
            <>
              <h3 className='text-xl font-bold mb-4'>Required Skills</h3>
              <div className='flex flex-wrap gap-2 mb-8'>
                {job.requiredSkills.map((skill, idx) => (
                  <span key={idx} className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full'>
                    {skill}
                  </span>
                ))}
              </div>
            </>
          )}

          {job.benefits && job.benefits.length > 0 && (
            <>
              <h3 className='text-xl font-bold mb-4'>Benefits</h3>
              <ul className='list-disc list-inside text-gray-700 space-y-2'>
                {job.benefits.map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Apply Button */}
        {isAuthenticated && user?.role === 'job_seeker' && !hasApplied && (
          <>
            {!showApplicationForm ? (
              <button
                onClick={() => setShowApplicationForm(true)}
                className='w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 text-lg'
              >
                Apply Now
              </button>
            ) : (
              <form onSubmit={handleApply} className='bg-white rounded-lg shadow-md p-8 mb-8'>
                <h2 className='text-2xl font-bold mb-6'>Apply for this Job</h2>
                <textarea
                  value={coverLetter}
                  onChange={(e) => {
                    const v = e.target.value;
                    setCoverLetter(v);
                    const err = validateCoverLetter(v);
                    // Only show length errors while typing; clear required message until submit
                    if (v.trim().length === 0) setCoverLetterError('');
                    else setCoverLetterError(err);
                  }}
                  placeholder="Tell us why you're a great fit for this position..."
                  rows='6'
                  aria-invalid={coverLetterError ? 'true' : 'false'}
                  aria-describedby={coverLetterError ? 'coverLetterError' : 'coverLetterHelp'}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none mb-2 ${coverLetterError ? 'border-red-500' : 'border-gray-300'}`}
                />
                <div className='flex items-center justify-between mb-4'>
                  <small id='coverLetterHelp' className='text-gray-500'>Minimum 50 characters. Maximum 1000 characters.</small>
                  <small className='text-gray-500'>{coverLetter.trim().length}/1000</small>
                </div>
                {coverLetterError && (
                  <p id='coverLetterError' className='text-sm text-red-600 mb-4' role='alert'>
                    {coverLetterError}
                  </p>
                )}
                <div className='mb-4'>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>Upload Resume (PDF/DOC)</label>
                  <input
                    type='file'
                    accept='.pdf,.doc,.docx'
                    onChange={(e) => {
                      const f = e.target.files?.[0] || null;
                      setResumeFile(f);
                      setResumePreviewName(f ? f.name : '');
                    }}
                    className='w-full'
                  />
                  {resumePreviewName && <p className='text-sm text-gray-600 mt-1'>Selected: {resumePreviewName}</p>}
                </div>
                <div className='flex gap-4'>
                  <button
                    type='submit'
                    disabled={applying}
                    className='flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50'
                  >
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button
                    type='button'
                    onClick={() => {
                      setShowApplicationForm(false);
                      setCoverLetter('');
                    }}
                    className='flex-1 bg-gray-300 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-400'
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {hasApplied && applicationData && (
          <div className='bg-green-100 border border-green-400 text-green-800 px-6 py-4 rounded-lg'>
            <p className='font-bold'>✓ You have already applied for this job</p>
            <div className='mt-2 text-sm'>
              <p>Status: <span className='font-semibold'>{applicationData.status}</span></p>
              {applicationData.resume && (
                <p>
                  Resume: <a className='text-blue-600 underline' href={applicationData.resume} target='_blank' rel='noreferrer'>View Resume</a>
                </p>
              )}
            </div>
          </div>
        )}

        {!isAuthenticated && (
          <button
            onClick={() => navigate('/login')}
            className='w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 text-lg'
          >
            Login to Apply
          </button>
        )}
      </div>
    </div>
  );
};
