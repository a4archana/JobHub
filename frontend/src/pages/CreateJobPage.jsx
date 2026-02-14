/**
 * Create/Edit Job Page
 */
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { jobSchema } from '../utils/validation';
import { jobService } from '../services/jobService';
import { ArrowLeft, Plus, X } from 'lucide-react';

export const CreateJobPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEdit, setIsEdit] = useState(!!id);
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [benefits, setBenefits] = useState([]);
  const [benefitInput, setBenefitInput] = useState('');

  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({
    resolver: zodResolver(jobSchema),
    shouldFocusError: false,
  });

  useEffect(() => {
    if (isEdit) {
      fetchJob();
    }
  }, [id, isEdit]);

  const fetchJob = async () => {
    try {
      const response = await jobService.getJobById(id);
      const job = response.data.job;
      reset({
        title: job.title,
        description: job.description,
        companyName: job.companyName,
        location: job.location,
        jobType: job.jobType,
        experienceLevel: job.experienceLevel,
        'salary.min': job.salary.min,
        'salary.max': job.salary.max,
        deadline: job.deadline?.split('T')[0],
      });
      setSkills(job.requiredSkills || []);
      setBenefits(job.benefits || []);
    } catch (error) {
      toast.error('Failed to load job');
      navigate('/recruiter/dashboard');
    }
  };

  const onSubmit = async (data) => {
    // Ensure required skills provided (skills are managed outside RHF)
    if (!skills || skills.length === 0) {
      toast.error('Please add at least one required skill');
      return;
    }

    // merge salary into data if register uses dot-names the nested salary will already be present
    setLoading(true);
    try {
      const payload = {
        ...data,
        requiredSkills: skills,
        benefits: benefits,
      };

      if (isEdit) {
        await jobService.updateJob(id, payload);
        toast.success('Job updated successfully!');
      } else {
        await jobService.createJob(payload);
        toast.success('Job created successfully!');
      }

      navigate('/recruiter/dashboard');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save job';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (idx) => {
    setSkills(skills.filter((_, i) => i !== idx));
  };

  const addBenefit = () => {
    if (benefitInput.trim()) {
      setBenefits([...benefits, benefitInput.trim()]);
      setBenefitInput('');
    }
  };

  const removeBenefit = (idx) => {
    setBenefits(benefits.filter((_, i) => i !== idx));
  };

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-4xl mx-auto'>
        <button
          onClick={() => navigate('/recruiter/dashboard')}
          className='flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6'
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        <div className='bg-white rounded-lg shadow-md p-8'>
          <h1 className='text-4xl font-bold mb-8'>{isEdit ? 'Edit Job' : 'Post a New Job'}</h1>

          <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
            {/* Title */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Job Title *</label>
              <input
                {...register('title')}
                type='text'
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                placeholder='e.g. Senior Frontend Developer'
              />
              {errors.title && <p className='text-red-500 text-sm mt-1'>{errors.title.message}</p>}
            </div>

            {/* Company Name */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Company Name *</label>
              <input
                {...register('companyName')}
                type='text'
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                placeholder='Your company name'
              />
              {errors.companyName && <p className='text-red-500 text-sm mt-1'>{errors.companyName.message}</p>}
            </div>

            {/* Description */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Job Description *</label>
              <textarea
                {...register('description')}
                rows='6'
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                placeholder='Detailed job description...'
              />
              {errors.description && <p className='text-red-500 text-sm mt-1'>{errors.description.message}</p>}
            </div>

            {/* Location & Salary */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Location *</label>
                <input
                  {...register('location')}
                  type='text'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                  placeholder='e.g. New York, NY'
                />
                {errors.location && <p className='text-red-500 text-sm mt-1'>{errors.location.message}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Min Salary *</label>
                <input
                  {...register('salary.min', { valueAsNumber: true })}
                  type='number'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                  placeholder='50000'
                />
                {errors.salary?.min && <p className='text-red-500 text-sm mt-1'>{errors.salary.min.message}</p>}
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Max Salary *</label>
                <input
                  {...register('salary.max', { valueAsNumber: true })}
                  type='number'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                  placeholder='100000'
                />
                {errors.salary?.max && <p className='text-red-500 text-sm mt-1'>{errors.salary.max.message}</p>}
              </div>
            </div>

            {/* Job Type & Experience */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Job Type *</label>
                <select
                  {...register('jobType')}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                >
                  <option value=''>Select...</option>
                  <option value='Full-time'>Full-time</option>
                  <option value='Part-time'>Part-time</option>
                  <option value='Contract'>Contract</option>
                  <option value='Internship'>Internship</option>
                </select>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Experience Level *</label>
                <select
                  {...register('experienceLevel')}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                >
                  <option value=''>Select...</option>
                  <option value='Entry'>Entry</option>
                  <option value='Mid'>Mid</option>
                  <option value='Senior'>Senior</option>
                  <option value='Lead'>Lead</option>
                </select>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Deadline *</label>
                <input
                  {...register('deadline')}
                  type='date'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                />
              </div>
            </div>

            {/* Required Skills */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Required Skills *</label>
              <div className='flex gap-2 mb-3'>
                <input
                  type='text'
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                  placeholder='Enter a skill and press Enter'
                />
                <button
                  type='button'
                  onClick={addSkill}
                  className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2'
                >
                  <Plus size={18} /> Add
                </button>
              </div>
              <div className='flex flex-wrap gap-2'>
                {skills.map((skill, idx) => (
                  <div key={idx} className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-2'>
                    {skill}
                    <button
                      type='button'
                      onClick={() => removeSkill(idx)}
                      className='hover:text-red-600'
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Benefits</label>
              <div className='flex gap-2 mb-3'>
                <input
                  type='text'
                  value={benefitInput}
                  onChange={(e) => setBenefitInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                  className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                  placeholder='Enter a benefit'
                />
                <button
                  type='button'
                  onClick={addBenefit}
                  className='bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2'
                >
                  <Plus size={18} /> Add
                </button>
              </div>
              <div className='space-y-2'>
                {benefits.map((benefit, idx) => (
                  <div key={idx} className='flex justify-between items-center bg-green-50 p-2 rounded'>
                    <span>{benefit}</span>
                    <button
                      type='button'
                      onClick={() => removeBenefit(idx)}
                      className='text-red-600 hover:text-red-800'
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className='flex gap-4 pt-6'>
              <button
                type='submit'
                disabled={loading}
                className='flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50'
              >
                {loading ? 'Saving...' : (isEdit ? 'Update Job' : 'Post Job')}
              </button>
              <button
                type='button'
                onClick={() => navigate('/recruiter/dashboard')}
                className='flex-1 bg-gray-300 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-400'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
