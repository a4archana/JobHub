/**
 * Footer Component
 */
import { Briefcase, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className='bg-gray-900 text-white py-12 mt-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
          {/* About */}
          <div>
            <div className='flex items-center gap-2 font-bold text-xl mb-4'>
              <Briefcase size={24} />
              JobHub
            </div>
            <p className='text-gray-400'>
              Connect with opportunities and find your dream job.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className='font-bold mb-4'>Company</h3>
            <ul className='space-y-2 text-gray-400'>
              <li><a href='#' className='hover:text-white'>About Us</a></li>
              <li><a href='#' className='hover:text-white'>Careers</a></li>
              <li><a href='#' className='hover:text-white'>Blog</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className='font-bold mb-4'>Support</h3>
            <ul className='space-y-2 text-gray-400'>
              <li><a href='#' className='hover:text-white'>Help Center</a></li>
              <li><a href='#' className='hover:text-white'>Contact</a></li>
              <li><a href='#' className='hover:text-white'>Privacy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className='font-bold mb-4'>Contact</h3>
            <ul className='space-y-2 text-gray-400'>
              <li className='flex gap-2'><Mail size={16} /> info@jobhub.com</li>
              <li className='flex gap-2'><Phone size={16} /> +91 9876543210</li>
              <li className='flex gap-2'><MapPin size={16} /> Ranchi, Jharkhand - 834001</li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className='border-t border-gray-800 pt-8 flex justify-between items-center'>
          <p className='text-gray-400'>&copy; 2026 JobHub. All rights reserved.</p>
          <div className='flex gap-4'>
            <a href='#' className='text-gray-400 hover:text-white'><Linkedin size={20} /></a>
            <a href='#' className='text-gray-400 hover:text-white'><Twitter size={20} /></a>
            <a href='#' className='text-gray-400 hover:text-white'><Facebook size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
