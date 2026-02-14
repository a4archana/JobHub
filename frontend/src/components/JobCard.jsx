/**
 * Job Card Component
 */
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Users, ArrowRight } from 'lucide-react';
import { formatSalary, formatDate, truncateText, getStatusColor } from '../utils/helpers';

export const JobCard = ({ job }) => {
  return (
    <div className='bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-blue-600'>
      <div className='flex justify-between items-start mb-4'>
        <div>
          <h3 className='text-xl font-bold text-gray-800 mb-2'>{job.title}</h3>
          <p className='text-gray-600 font-medium'>{job.companyName}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(job.status)}`}>
          {job.status}
        </span>
      </div>

      <p className='text-gray-600 mb-4'>{truncateText(job.description, 120)}</p>

      <div className='grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600'>
        <div className='flex items-center gap-2'>
          <MapPin size={16} className='text-blue-600' />
          {job.location}
        </div>
        <div className='flex items-center gap-2'>
          <DollarSign size={16} className='text-green-600' />
          {formatSalary(job.salary?.min)} - {formatSalary(job.salary?.max)}
        </div>
        <div className='flex items-center gap-2'>
          <Clock size={16} className='text-orange-600' />
          {job.jobType}
        </div>
        <div className='flex items-center gap-2'>
          <Users size={16} className='text-purple-600' />
          {job.applicantsCount} applied
        </div>
      </div>

      {job.requiredSkills && job.requiredSkills.length > 0 && (
        <div className='mb-4'>
          <p className='text-xs font-semibold text-gray-600 mb-2'>Required Skills:</p>
          <div className='flex flex-wrap gap-2'>
            {job.requiredSkills.slice(0, 3).map((skill, idx) => (
              <span key={idx} className='bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs'>
                {skill}
              </span>
            ))}
            {job.requiredSkills.length > 3 && (
              <span className='bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs'>
                +{job.requiredSkills.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      <div className='flex justify-between items-center pt-4 border-t'>
        <p className='text-xs text-gray-500'>
          Posted {formatDate(job.createdAt)}
        </p>
        <Link
          to={`/job/${job._id}`}
          className='text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium'
        >
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};
