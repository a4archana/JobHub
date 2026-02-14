/**
 * Not Found Page
 */
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center'>
      <h1 className='text-6xl font-bold text-gray-800 mb-4'>404</h1>
      <p className='text-2xl text-gray-600 mb-8'>Page Not Found</p>
      <Link
        to='/'
        className='bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700'
      >
        Go Home
      </Link>
    </div>
  );
};
