/**
 * Login Page
 */
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { loginSchema } from '../utils/validation';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { Eye, EyeOff } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await authService.login(data);
      login(response.data.accessToken, response.data.user);
      toast.success('Login successful!');
      
      // Redirect based on role
      const role = response.data.user.role;
      if (role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else if (role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/jobs');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-primary flex items-center justify-center py-12 px-4'>
      <div className='bg-white rounded-lg shadow-xl p-8 w-full max-w-md'>
        <h1 className='text-3xl font-bold text-center mb-8 text-gray-800'>Welcome Back</h1>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          {/* Email */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Email</label>
            <input
              {...register('email')}
              type='email'
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
              placeholder='john@example.com'
            />
            {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Password</label>
            <div className='relative'>
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                placeholder='••••••••'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-2.5'
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type='submit'
            disabled={isLoading}
            className='w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50'
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className='text-center mt-6 text-gray-600'>
          Don't have an account?{' '}
          <Link to='/register' className='text-blue-600 font-bold hover:underline'>
            Sign up here
          </Link>
        </p>

        {/* Demo Credentials */}
        <div className='mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200'>
          <p className='text-sm font-semibold text-blue-900 mb-2'>Demo Credentials:</p>
          <p className='text-xs text-blue-800'>Seeker: seeker@example.com</p>
          <p className='text-xs text-blue-800'>Recruiter: recruiter@example.com</p>
          <p className='text-xs text-blue-800'>Password: password123</p>
        </div>
      </div>
    </div>
  );
};
