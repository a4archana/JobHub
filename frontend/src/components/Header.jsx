/**
 * Reusable Components
 * Header Component
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { Menu, X, LogOut, Home, Briefcase, FileText } from 'lucide-react';

export const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await authService.logout();
      logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className='bg-white shadow-md sticky top-0 z-50'>
      <nav className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center'>
        {/* Logo */}
        <Link to='/' className='flex items-center gap-2 font-bold text-2xl text-blue-600'>
          <Briefcase size={28} />
          JobHub
        </Link>

        {/* Desktop Menu */}
        <div className='hidden md:flex gap-6 items-center'>
          <Link to='/' className='text-gray-700 hover:text-blue-600'>Home</Link>
          <Link to='/jobs' className='text-gray-700 hover:text-blue-600'>Browse Jobs</Link>

          {isAuthenticated ? (
            <>
              {user?.role === 'job_seeker' && (
                <Link to='/applications' className='text-gray-700 hover:text-blue-600'>
                  My Applications
                </Link>
              )}
              {user?.role === 'recruiter' && (
                <Link to='/recruiter/dashboard' className='text-gray-700 hover:text-blue-600'>
                  Dashboard
                </Link>
              )}
              {user?.role === 'admin' && (
                <Link to='/admin/dashboard' className='text-gray-700 hover:text-blue-600'>
                  Admin
                </Link>
              )}
              <div className='flex items-center gap-4'>
                <span className='text-sm text-gray-600'>{user?.fullName}</span>
                <button
                  onClick={handleLogout}
                  className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600'
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to='/login'
                className='text-gray-700 hover:text-blue-600'
              >
                Login
              </Link>
              <Link
                to='/register'
                className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700'
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className='md:hidden'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='md:hidden bg-gray-50 p-4 space-y-2'>
          <Link to='/' className='block text-gray-700 hover:text-blue-600 p-2'>
            Home
          </Link>
          <Link to='/jobs' className='block text-gray-700 hover:text-blue-600 p-2'>
            Browse Jobs
          </Link>

          {isAuthenticated ? (
            <>
              {user?.role === 'job_seeker' && (
                <Link to='/applications' className='block text-gray-700 hover:text-blue-600 p-2'>
                  My Applications
                </Link>
              )}
              <button
                onClick={handleLogout}
                className='w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-left'
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to='/login' className='block text-gray-700 hover:text-blue-600 p-2'>
                Login
              </Link>
              <Link to='/register' className='block bg-blue-600 text-white px-4 py-2 rounded-lg'>
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};
