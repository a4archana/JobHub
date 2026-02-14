/**
 * Admin Dashboard Page
 */
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { userService } from '../services/userService';
import { Users, Eye, CheckCircle, XCircle } from 'lucide-react';

export const AdminDashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    jobSeekers: 0,
    recruiters: 0,
    activeUsers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, [page, roleFilter]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch statistics
      const statsRes = await userService.getUserStats();
      setStats(statsRes.data.stats);

      // Fetch users
      const usersRes = await userService.getAllUsers({
        role: roleFilter,
        page,
        limit: 10,
      });
      setUsers(usersRes.data.users);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId, isActive) => {
    try {
      if (isActive) {
        await userService.deactivateUser(userId);
        toast.success('User deactivated');
      } else {
        await userService.activateUser(userId);
        toast.success('User activated');
      }
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  return (
    <div className='min-h-screen bg-gray-100 py-12 px-4'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-4xl font-bold mb-12 text-gray-800'>Admin Dashboard</h1>

        {/* Stats */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Total Users</p>
                <p className='text-4xl font-bold text-blue-600'>{stats.totalUsers}</p>
              </div>
              <Users className='text-blue-600' size={40} />
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Job Seekers</p>
                <p className='text-4xl font-bold text-green-600'>{stats.jobSeekers}</p>
              </div>
              <Users className='text-green-600' size={40} />
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Recruiters</p>
                <p className='text-4xl font-bold text-orange-600'>{stats.recruiters}</p>
              </div>
              <Users className='text-orange-600' size={40} />
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600'>
            <div className='flex justify-between items-center'>
              <div>
                <p className='text-gray-600 text-sm'>Active Users</p>
                <p className='text-4xl font-bold text-purple-600'>{stats.activeUsers}</p>
              </div>
              <Eye className='text-purple-600' size={40} />
            </div>
          </div>
        </div>

        {/* Users Management */}
        <div className='bg-white rounded-lg shadow-md p-8'>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-2xl font-bold'>Users Management</h2>
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setPage(1);
              }}
              className='px-4 py-2 border border-gray-300 rounded-lg'
            >
              <option value=''>All Roles</option>
              <option value='job_seeker'>Job Seeker</option>
              <option value='recruiter'>Recruiter</option>
              <option value='admin'>Admin</option>
            </select>
          </div>

          {loading ? (
            <div className='text-center py-12'>
              <div className='animate-spin inline-block'>
                <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full'></div>
              </div>
            </div>
          ) : users.length === 0 ? (
            <p className='text-gray-600 text-center py-8'>No users found</p>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full text-sm text-left'>
                <thead className='bg-gray-100 border-b'>
                  <tr>
                    <th className='px-6 py-3 font-semibold'>Name</th>
                    <th className='px-6 py-3 font-semibold'>Email</th>
                    <th className='px-6 py-3 font-semibold'>Role</th>
                    <th className='px-6 py-3 font-semibold'>Status</th>
                    <th className='px-6 py-3 font-semibold'>Joined</th>
                    <th className='px-6 py-3 font-semibold'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id} className='border-b hover:bg-gray-50'>
                      <td className='px-6 py-4 font-medium'>{user.fullName}</td>
                      <td className='px-6 py-4'>{user.email}</td>
                      <td className='px-6 py-4'>
                        <span className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs'>
                          {user.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className='px-6 py-4'>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className='px-6 py-4'>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className='px-6 py-4'>
                        <button
                          onClick={() => handleToggleStatus(user._id, user.isActive)}
                          className={`flex items-center gap-2 px-3 py-1 rounded-lg text-white text-sm ${
                            user.isActive
                              ? 'bg-red-600 hover:bg-red-700'
                              : 'bg-green-600 hover:bg-green-700'
                          }`}
                        >
                          {user.isActive ? (
                            <>
                              <XCircle size={16} /> Deactivate
                            </>
                          ) : (
                            <>
                              <CheckCircle size={16} /> Activate
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
