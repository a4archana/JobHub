# Backend Documentation

## Getting Started

### Installation
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Project Structure

### Models
- **User** - User accounts (Job Seekers, Recruiters, Admins)
- **Job** - Job postings
- **Application** - Job applications
- **Company** - Company profiles

### Controllers
- **authController** - Authentication logic
- **jobController** - Job CRUD operations
- **applicationController** - Application management
- **userController** - User management (Admin)

### Routes
- **authRoutes** - `/api/auth/*`
- **jobRoutes** - `/api/jobs/*`
- **applicationRoutes** - `/api/applications/*`
- **userRoutes** - `/api/users/*`

### Middleware
- **auth.js** - JWT verification, authorization, error handling

### Config
- **database.js** - MongoDB connection

### Utils
- **jwt.js** - Token generation and verification
- **validation.js** - Input validation helpers

## Database Models

### User Model
```javascript
{
  fullName: String,
  email: String (unique),
  password: String (hashed),
  role: 'job_seeker' | 'recruiter' | 'admin',
  phone: String,
  profileImage: String,
  isActive: Boolean,
  isVerified: Boolean,
  // Job Seeker fields
  resume: String,
  skills: [String],
  experience: Number,
  bio: String,
  location: String,
  expectedSalary: { min, max },
  // Recruiter fields
  companyId: ObjectId,
  companyName: String,
  industry: String,
  website: String
}
```

### Job Model
```javascript
{
  title: String,
  description: String,
  company: ObjectId (ref: User),
  companyName: String,
  location: String,
  salary: { min, max, currency },
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship',
  experienceLevel: 'Entry' | 'Mid' | 'Senior' | 'Lead',
  requiredSkills: [String],
  qualifications: String,
  benefits: [String],
  deadline: Date,
  status: 'open' | 'closed' | 'draft',
  applicantsCount: Number,
  views: Number,
  isFeatured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Application Model
```javascript
{
  job: ObjectId (ref: Job),
  jobSeeker: ObjectId (ref: User),
  recruiter: ObjectId (ref: User),
  jobTitle: String,
  companyName: String,
  status: 'pending' | 'accepted' | 'rejected' | 'interview',
  coverLetter: String,
  resume: String,
  appliedAt: Date,
  feedback: String,
  interviewDate: Date,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout (clear cookies)
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Jobs
- `GET /api/jobs` - Get all jobs with filters
- `POST /api/jobs` - Create job (recruiter only)
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job (recruiter only)
- `DELETE /api/jobs/:id` - Delete job (recruiter only)
- `GET /api/jobs/recruiter/my-jobs` - Get recruiter's jobs
- `PATCH /api/jobs/:id/status` - Change job status

### Applications
- `POST /api/applications` - Apply for job (job seeker)
- `GET /api/applications/seeker/my-applications` - Seeker's applications
- `GET /api/applications/recruiter/job/:jobId` - Job applications
- `GET /api/applications/recruiter/all` - All recruiter's applications
- `PATCH /api/applications/:id/status` - Update status
- `GET /api/applications/:id` - Get application details

### Users (Admin)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PATCH /api/users/:id/activate` - Activate user
- `PATCH /api/users/:id/deactivate` - Deactivate user
- `GET /api/users/stats/dashboard` - User statistics

## Authentication Flow

1. **Register** → Hash password → Create user → Return tokens
2. **Login** → Verify email → Compare passwords → Return tokens
3. **Protected Routes** → Extract token → Verify JWT → Allow access
4. **Refresh** → Verify refresh token → Issue new access token

## Error Handling

Centralized error handling in middleware:
- Validation errors → 400
- Unauthorized → 401
- Forbidden → 403
- Not found → 404
- Conflict (duplicate) → 409
- Server error → 500

## Validation

Using express-validator:
```javascript
body('email').isEmail().withMessage('Invalid email')
body('password').isLength({ min: 6 }).withMessage('Min 6 chars')
```

## Authorization

Role-based authorization:
```javascript
app.post('/api/jobs', 
  authenticateToken, 
  authorize('recruiter'), 
  createJob
)
```

## Security Features

- **JWT Tokens** - Access (15m) + Refresh (7d)
- **Password Hashing** - bcryptjs with salt rounds
- **Role-Based Access** - Admin, Recruiter, Job Seeker
- **CORS** - Configured for frontend only
- **Input Validation** - All inputs validated
- **HTTP-Only Cookies** - Secure refresh tokens

## Database Indexing

Indexes created for:
- User email (unique)
- Job text search (title, description, company)
- Job status and location
- Application job+seeker (unique)
- Application seeker and recruiter

## Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/job_portal
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
```

## Development

```bash
# Start with nodemon (auto-reload)
npm run dev

# Start production
npm start

# Test
npm test
```

## Best Practices

1. **Validation** - Always validate inputs
2. **Authorization** - Check role before sensitive operations
3. **Errors** - Return meaningful error messages
4. **Logging** - Use Morgan for request logging
5. **Database** - Use indexes for performance
6. **API** - Follow RESTful conventions
7. **Secrets** - Use .env for sensitive data

## Troubleshooting

### Database Connection
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Check network connectivity

### JWT Issues
- Verify secrets in .env
- Check token expiry
- Verify token format (Bearer)

### CORS Errors
- Check frontend URL in CORS config
- Verify credentials: true setting
- Check request headers

### Validation Errors
- Review error messages
- Check request payload
- Verify data types
