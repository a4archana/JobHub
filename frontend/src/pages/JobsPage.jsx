/**
 * Jobs Listing Page
 */
import { useState, useEffect } from 'react';
import { JobCard } from '../components/JobCard';
import { jobService } from '../services/jobService';
import { toast } from 'react-toastify';
import { Search, Filter } from 'lucide-react';

export const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    experienceLevel: '',
  });

  useEffect(() => {
    fetchJobs();
  }, [page, filters]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await jobService.getAllJobs({
        ...filters,
        page,
        limit: 10,
      });
      setJobs(response.data.jobs);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-4xl font-bold mb-8 text-gray-800'>Find Your Next Opportunity</h1>

        {/* Filters */}
        <div className='bg-white rounded-lg shadow-md p-6 mb-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
            <input
              type='text'
              placeholder='Search by title'
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
            />
            <input
              type='text'
              placeholder='Location'
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
            />
            <select
              value={filters.jobType}
              onChange={(e) => handleFilterChange('jobType', e.target.value)}
              className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
            >
              <option value=''>All Job Types</option>
              <option value='Full-time'>Full-time</option>
              <option value='Part-time'>Part-time</option>
              <option value='Contract'>Contract</option>
              <option value='Internship'>Internship</option>
            </select>
            <select
              value={filters.experienceLevel}
              onChange={(e) => handleFilterChange('experienceLevel', e.target.value)}
              className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
            >
              <option value=''>All Levels</option>
              <option value='Entry'>Entry</option>
              <option value='Mid'>Mid</option>
              <option value='Senior'>Senior</option>
              <option value='Lead'>Lead</option>
            </select>
            <button
              onClick={fetchJobs}
              className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2'
            >
              <Filter size={18} /> Filter
            </button>
          </div>
        </div>

        {/* Jobs List */}
        {loading ? (
          <div className='text-center py-12'>
            <div className='inline-block animate-spin'>
              <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full'></div>
            </div>
            <p className='text-gray-600 mt-4'>Loading jobs...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className='text-center py-12 bg-white rounded-lg'>
            <p className='text-xl text-gray-600'>No jobs found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <div className='grid grid-cols-1 gap-6 mb-8'>
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} />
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
