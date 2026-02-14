# Job Portal Backend

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/job_portal
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
```

### Running the Server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user (protected)

#### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `POST /api/jobs` - Create job (recruiter only)
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job (recruiter only)
- `DELETE /api/jobs/:id` - Delete job (recruiter only)
- `GET /api/jobs/recruiter/my-jobs` - Get recruiter's jobs
- `PATCH /api/jobs/:id/status` - Change job status

#### Applications
- `POST /api/applications` - Apply for job (job seeker)
- `GET /api/applications/seeker/my-applications` - Get seeker's applications
- `GET /api/applications/recruiter/job/:jobId` - Get applications for a job
- `GET /api/applications/recruiter/all` - Get all recruiter's applications
- `PATCH /api/applications/:id/status` - Update application status (recruiter)
- `GET /api/applications/:id` - Get application details

#### Users
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile (protected)
- `PATCH /api/users/:id/activate` - Activate user (admin)
- `PATCH /api/users/:id/deactivate` - Deactivate user (admin)
- `GET /api/users/stats/dashboard` - Get user statistics (admin)

### Database Models

#### User
- fullName, email, password, role, phone
- profileImage, isActive, isVerified
- Job Seeker: resume, skills, experience, bio, location, expectedSalary
- Recruiter: companyId, companyName, industry, website

#### Job
- title, description, company, location
- salary (min, max, currency), jobType, experienceLevel
- requiredSkills, benefits, deadline
- status (open, closed, draft), applicantsCount, views

#### Application
- job, jobSeeker, recruiter
- status (pending, accepted, rejected, interview)
- coverLetter, resume, feedback, interviewDate

#### Company
- name, description, logo, industry
- website, email, phone, location
- recruiter (owner), jobsPosted

### Error Handling
All errors are handled centrally with proper HTTP status codes:
- 400: Bad Request / Validation Error
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict
- 500: Server Error

### Security Features
- JWT authentication with access and refresh tokens
- Password hashing with bcryptjs
- Role-based authorization
- Input validation with express-validator
- CORS protection
- HTTP-only cookies for refresh tokens
