/**
 * Home Page
 */
import { Link } from 'react-router-dom';
import { Search, Briefcase, Users, TrendingUp } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const HomePage = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className='min-h-screen'>
      {/* Hero Section */}
      <section className='bg-gradient-primary text-white py-20 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
          <h1 className='text-5xl font-bold mb-6'>Find Your Dream Job Today</h1>
          <p className='text-xl mb-8 max-w-2xl mx-auto'>
            Connect with thousands of employers and discover amazing career opportunities
          </p>
          <div className='flex gap-4 justify-center'>
            {!isAuthenticated ? (
              <>
                <Link
                  to='/register'
                  className='bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100'
                >
                  Get Started
                </Link>
                <Link
                  to='/jobs'
                  className='bg-blue-400 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-500'
                >
                  Browse Jobs
                </Link>
              </>
            ) : (
              <Link
                to={user?.role === 'job_seeker' ? '/jobs' : '/recruiter/dashboard'}
                className='bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100'
              >
                {user?.role === 'job_seeker' ? 'Browse Jobs' : 'Go to Dashboard'}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className='bg-white py-12 px-4 shadow-md -mt-10 relative z-10'>
        <div className='max-w-7xl mx-auto'>
          <div className='bg-gray-100 p-6 rounded-lg'>
            <h2 className='text-2xl font-bold mb-6 text-center'>Quick Job Search</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              <input
                type='text'
                placeholder='Job title or keyword'
                className='px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
              <input
                type='text'
                placeholder='Location'
                className='px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
              <Link
                to='/jobs'
                className='bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-bold'
              >
                <Search size={20} /> Search
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-20 px-4 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-4xl font-bold text-center mb-12'>Why Choose JobHub?</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-white p-8 rounded-lg shadow-md text-center'>
              <Briefcase className='w-16 h-16 text-blue-600 mx-auto mb-4' />
              <h3 className='text-2xl font-bold mb-3'>Thousands of Jobs</h3>
              <p className='text-gray-600'>
                Browse through thousands of job postings from top companies worldwide
              </p>
            </div>
            <div className='bg-white p-8 rounded-lg shadow-md text-center'>
              <Users className='w-16 h-16 text-green-600 mx-auto mb-4' />
              <h3 className='text-2xl font-bold mb-3'>Top Employers</h3>
              <p className='text-gray-600'>
                Connect with leading companies and discover career growth opportunities
              </p>
            </div>
            <div className='bg-white p-8 rounded-lg shadow-md text-center'>
              <TrendingUp className='w-16 h-16 text-orange-600 mx-auto mb-4' />
              <h3 className='text-2xl font-bold mb-3'>Career Growth</h3>
              <p className='text-gray-600'>
                Advance your career with mentorship and learning opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='bg-blue-600 text-white py-16 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
          {isAuthenticated ? (
            <>
              <h2 className='text-4xl font-bold mb-6'>Ready to Start Your Journey?</h2>
              <Link
                to='/jobs'
                className='bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 inline-block'
              >
                Explore Opportunities
              </Link>
            </>
          ) : (
            <>
              <h2 className='text-4xl font-bold mb-6'>Join Thousands of Job Seekers</h2>
              <Link
                to='/register'
                className='bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 inline-block'
              >
                Sign Up for Free
              </Link>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
