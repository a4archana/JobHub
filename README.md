# JobHub - Complete MERN Stack Job Portal

A production-ready online recruitment platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🌟 Features

### Authentication Module
- ✅ User registration with role selection (Job Seeker / Recruiter)
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Token refresh mechanism
- ✅ Protected routes with authorization

### Job Seeker Module
- ✅ Browse and filter jobs (location, salary, experience, type)
- ✅ Apply for jobs with cover letter
- ✅ View application status and feedback
- ✅ Track all submitted applications
- ✅ Professional dashboard

### Recruiter Module
- ✅ Post, edit, and delete job vacancies
- ✅ Manage job postings
- ✅ View applicants for each job
- ✅ Update application status
- ✅ Recruiter dashboard with statistics
- ✅ Add required skills and benefits

### Admin Module
- ✅ View all users with role filtering
- ✅ Activate/deactivate user accounts
- ✅ Platform analytics dashboard
- ✅ User statistics
- ✅ Secure admin-only access

### UI/UX Features
- ✅ Responsive mobile-first design
- ✅ Smooth animations and transitions
- ✅ Toast notifications for user feedback
- ✅ Clean, modern interface
- ✅ Dark mode friendly
- ✅ Loading states and error handling

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin support
- **Morgan** - Logging

## 📁 Project Structure

```
job_portal/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Job.js
│   │   │   ├── Application.js
│   │   │   └── Company.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── jobController.js
│   │   │   ├── applicationController.js
│   │   │   └── userController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── jobRoutes.js
│   │   │   ├── applicationRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── utils/
│   │   │   ├── jwt.js
│   │   │   └── validation.js
│   │   └── server.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── JobsPage.jsx
│   │   │   ├── JobDetailsPage.jsx
│   │   │   ├── ApplicationsPage.jsx
│   │   │   ├── RecruiterDashboardPage.jsx
│   │   │   ├── CreateJobPage.jsx
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── JobCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── jobService.js
│   │   │   ├── applicationService.js
│   │   │   └── userService.js
│   │   ├── utils/
│   │   │   ├── helpers.js
│   │   │   └── validation.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/job_portal
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_super_secret_key_change_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Application will open at `http://localhost:3000`

## 🔑 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user (protected)

### Job Endpoints
- `GET /api/jobs` - Get all jobs (with filters)
- `POST /api/jobs` - Create job (recruiter)
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job (recruiter)
- `DELETE /api/jobs/:id` - Delete job (recruiter)
- `GET /api/jobs/recruiter/my-jobs` - Get recruiter's jobs
- `PATCH /api/jobs/:id/status` - Change job status

### Application Endpoints
- `POST /api/applications` - Apply for job (job seeker)
- `GET /api/applications/seeker/my-applications` - Get seeker's applications
- `GET /api/applications/recruiter/job/:jobId` - Get applications for a job
- `GET /api/applications/recruiter/all` - Get all recruiter's applications
- `PATCH /api/applications/:id/status` - Update application status (recruiter)
- `GET /api/applications/:id` - Get application details

### User Endpoints
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile (protected)
- `PATCH /api/users/:id/activate` - Activate user (admin)
- `PATCH /api/users/:id/deactivate` - Deactivate user (admin)
- `GET /api/users/stats/dashboard` - Get user statistics (admin)

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs with salt rounds
- **Role-Based Authorization** - Admin, Recruiter, Job Seeker
- **Protected Routes** - Frontend and backend route protection
- **Input Validation** - Express-validator and Zod schemas
- **CORS Protection** - Configured CORS headers
- **HTTP-Only Cookies** - Secure refresh token storage
- **Rate Limiting Ready** - Structure supports easy integration

## 📊 Database Schema

### User Schema
- fullName, email, password, role
- phone, profileImage, isActive, isVerified
- Seeker: resume, skills, experience, bio, location, expectedSalary
- Recruiter: companyId, companyName, industry, website

### Job Schema
- title, description, company, location
- salary (min, max, currency), jobType, experienceLevel
- requiredSkills, benefits, deadline
- status (open, closed, draft), applicantsCount, views

### Application Schema
- job, jobSeeker, recruiter
- status (pending, accepted, rejected, interview)
- coverLetter, resume, feedback, interviewDate

### Company Schema
- name, description, logo, industry
- website, email, phone, location
- recruiter (owner), jobsPosted

## 🎯 Key Features Explained

### 1. Authentication Flow
- User registers with email and password
- Password is hashed with bcryptjs before storage
- JWT tokens generated (access + refresh)
- Refresh token stored in httpOnly cookie
- Automatic token refresh on 401 response

### 2. Job Management
- Recruiters can post jobs with detailed descriptions
- Add required skills and benefits
- View all applications per job
- Update application status with feedback
- Track job statistics

### 3. Application Processing
- Job seekers browse and filter jobs
- Apply with optional cover letter
- Track application status in real-time
- Receive feedback from recruiters
- Interview scheduling support

### 4. Admin Controls
- View all users with role filtering
- Activate/deactivate user accounts
- Platform statistics and analytics
- User management dashboard

## 🎨 UI/UX Highlights

- **Responsive Design** - Mobile-first approach
- **Glassmorphism Effects** - Modern glass blur effects
- **Smooth Animations** - Fade-in, slide-in animations
- **Toast Notifications** - User feedback for all actions
- **Loading States** - Spinners and loading indicators
- **Error Handling** - Comprehensive error messages
- **Color Schemes** - Accessible color contrast
- **Typography** - Clear, readable fonts

## ⚙️ Configuration

### Environment Variables

**Backend (.env)**
```env
MONGODB_URI=mongodb://localhost:27017/job_portal
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
```

**Frontend (vite.config.js)**
```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  },
}
```

## 🧪 Testing

### Demo Credentials
```
Job Seeker:
Email: seeker@example.com
Password: password123

Recruiter:
Email: recruiter@example.com
Password: password123

Admin:
Email: admin@example.com
Password: password123
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)
1. Set environment variables in deployment platform
2. Push to git repository
3. Deploy using platform CLI or GitHub integration

### Frontend Deployment (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy dist folder
3. Configure API endpoint

## 📈 Performance Optimizations

- Lazy loading for routes
- Image optimization
- Code splitting with Vite
- Database indexing
- API response caching
- Pagination for large datasets

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes and test
4. Submit pull request

## 📄 License

MIT License - Free for personal and commercial use

## 🆘 Support

For issues and questions:
- Check documentation
- Review code comments
- Check error messages
- Review API documentation

## 🎓 Learning Resources

- MERN Stack fundamentals
- JWT authentication
- MongoDB modeling
- React hooks patterns
- Tailwind CSS framework
- RESTful API design

---

**Built with ❤️ for modern recruitment platforms**

Last Updated: February 2024
Version: 1.0.0
