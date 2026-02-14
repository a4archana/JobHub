/**
 * Main App Component
 */
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

// Context
import { AuthProvider } from './context/AuthContext';

// Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

// Pages
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { JobsPage } from './pages/JobsPage';
import { JobDetailsPage } from './pages/JobDetailsPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { RecruiterDashboardPage } from './pages/RecruiterDashboardPage';
import { RecruiterJobApplicationsPage } from './pages/RecruiterJobApplicationsPage';
import { CreateJobPage } from './pages/CreateJobPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className='flex flex-col min-h-screen'>
          <Header />
          <main className='flex-grow'>
            <Routes>
              {/* Public Routes */}
              <Route path='/' element={<HomePage />} />
              <Route path='/login' element={<LoginPage />} />
              <Route path='/register' element={<RegisterPage />} />
              <Route path='/jobs' element={<JobsPage />} />
              <Route path='/job/:id' element={<JobDetailsPage />} />

              {/* Job Seeker Routes */}
              <Route
                path='/applications'
                element={
                  <ProtectedRoute requiredRole='job_seeker'>
                    <ApplicationsPage />
                  </ProtectedRoute>
                }
              />

              {/* Recruiter Routes */}
              <Route
                path='/recruiter/dashboard'
                element={
                  <ProtectedRoute requiredRole='recruiter'>
                    <RecruiterDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path='/recruiter/create-job'
                element={
                  <ProtectedRoute requiredRole='recruiter'>
                    <CreateJobPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path='/recruiter/edit-job/:id'
                element={
                  <ProtectedRoute requiredRole='recruiter'>
                    <CreateJobPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path='/recruiter/job/:jobId/applications'
                element={
                  <ProtectedRoute requiredRole='recruiter'>
                    <RecruiterJobApplicationsPage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path='/admin/dashboard'
                element={
                  <ProtectedRoute requiredRole='admin'>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />

              {/* 404 */}
              <Route path='*' element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        
        {/* Toast Notifications */}
        <ToastContainer
          position='top-right'
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </AuthProvider>
    </Router>
  );
}

export default App;
