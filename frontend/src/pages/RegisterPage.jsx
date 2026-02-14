/**
 * Register Page
 */
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { registerSchema } from '../utils/validation';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { Eye, EyeOff } from 'lucide-react';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const role = watch('role');

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await authService.register(data);
      login(response.data.accessToken, response.data.user);
      toast.success('Registration successful!');
      navigate(data.role === 'job_seeker' ? '/jobs' : '/recruiter/dashboard');
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-primary flex items-center justify-center py-12 px-4'>
      <div className='bg-white rounded-lg shadow-xl p-8 w-full max-w-md'>
        <h1 className='text-3xl font-bold text-center mb-8 text-gray-800'>Create Account</h1>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          {/* Full Name */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Full Name</label>
            <input
              {...register('fullName')}
              type='text'
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
              placeholder='John Doe'
            />
            {errors.fullName && <p className='text-red-500 text-sm mt-1'>{errors.fullName.message}</p>}
          </div>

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

          {/* Role Selection */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>I am a</label>
            <div className='grid grid-cols-2 gap-4'>
              <label className='flex items-center'>
                <input
                  {...register('role')}
                  type='radio'
                  value='job_seeker'
                  className='w-4 h-4'
                />
                <span className='ml-2 text-gray-700'>Job Seeker</span>
              </label>
              <label className='flex items-center'>
                <input
                  {...register('role')}
                  type='radio'
                  value='recruiter'
                  className='w-4 h-4'
                />
                <span className='ml-2 text-gray-700'>Recruiter</span>
              </label>
            </div>
            {errors.role && <p className='text-red-500 text-sm mt-1'>{errors.role.message}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Phone (Optional)</label>
            <input
              {...register('phone')}
              type='tel'
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
              placeholder='1234567890'
            />
            {errors.phone && <p className='text-red-500 text-sm mt-1'>{errors.phone.message}</p>}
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

          {/* Confirm Password */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Confirm Password</label>
            <div className='relative'>
              <input
                {...register('confirmPassword')}
                type={showConfirmPassword ? 'text' : 'password'}
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
                placeholder='••••••••'
              />
              <button
                type='button'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className='absolute right-3 top-2.5'
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.confirmPassword && <p className='text-red-500 text-sm mt-1'>{errors.confirmPassword.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type='submit'
            disabled={isLoading}
            className='w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50'
          >
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        {/* Login Link */}
        <p className='text-center mt-6 text-gray-600'>
          Already have an account?{' '}
          <Link to='/login' className='text-blue-600 font-bold hover:underline'>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};
