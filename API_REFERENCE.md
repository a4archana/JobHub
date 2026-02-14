# API Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication

### Register
**POST** `/auth/register`

Request:
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": "job_seeker",
  "phone": "1234567890"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "accessToken": "eyJhbGc...",
  "user": {
    "id": "userId",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "job_seeker"
  }
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "accessToken": "eyJhbGc...",
  "user": {
    "id": "userId",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "job_seeker"
  }
}
```

## Jobs

### Get All Jobs
**GET** `/jobs?search=developer&location=NYC&page=1&limit=10`

Query Parameters:
- `search` - Job title/keyword
- `location` - Job location
- `jobType` - Full-time, Part-time, Contract, Internship
- `experienceLevel` - Entry, Mid, Senior, Lead
- `minSalary` - Minimum salary
- `maxSalary` - Maximum salary
- `page` - Page number
- `limit` - Items per page

Response (200):
```json
{
  "jobs": [
    {
      "_id": "jobId",
      "title": "Senior Developer",
      "companyName": "TechCorp",
      "location": "New York",
      "salary": { "min": 100000, "max": 150000 },
      "jobType": "Full-time",
      "experienceLevel": "Senior",
      "applicantsCount": 5,
      "status": "open",
      "createdAt": "2024-02-14T00:00:00Z"
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

### Get Job Details
**GET** `/jobs/:jobId`

Response (200):
```json
{
  "job": {
    "_id": "jobId",
    "title": "Senior Developer",
    "description": "We are looking for...",
    "companyName": "TechCorp",
    "location": "New York",
    "salary": { "min": 100000, "max": 150000, "currency": "USD" },
    "jobType": "Full-time",
    "experienceLevel": "Senior",
    "requiredSkills": ["React", "Node.js", "MongoDB"],
    "benefits": ["Health Insurance", "401k"],
    "deadline": "2024-03-14T00:00:00Z",
    "status": "open",
    "applicantsCount": 5,
    "views": 150,
    "company": {
      "_id": "recruiterId",
      "fullName": "Jane Smith",
      "companyName": "TechCorp"
    },
    "createdAt": "2024-02-14T00:00:00Z"
  }
}
```

### Create Job
**POST** `/jobs`

Headers:
```
Authorization: Bearer <accessToken>
```

Request:
```json
{
  "title": "Senior Developer",
  "description": "We are looking for...",
  "companyName": "TechCorp",
  "location": "New York",
  "salary": { "min": 100000, "max": 150000 },
  "jobType": "Full-time",
  "experienceLevel": "Senior",
  "requiredSkills": ["React", "Node.js"],
  "qualifications": "BS in CS required",
  "benefits": ["Health Insurance"],
  "deadline": "2024-03-14T00:00:00Z"
}
```

Response (201):
```json
{
  "message": "Job created successfully",
  "job": { /* job object */ }
}
```

### Update Job
**PUT** `/jobs/:jobId`

Headers:
```
Authorization: Bearer <accessToken>
```

Request: Same as Create Job

Response (200):
```json
{
  "message": "Job updated successfully",
  "job": { /* job object */ }
}
```

### Delete Job
**DELETE** `/jobs/:jobId`

Headers:
```
Authorization: Bearer <accessToken>
```

Response (200):
```json
{
  "message": "Job deleted successfully"
}
```

## Applications

### Apply for Job
**POST** `/applications`

Headers:
```
Authorization: Bearer <accessToken>
```

Request:
```json
{
  "jobId": "jobId",
  "coverLetter": "I am interested in this role because..."
}
```

Response (201):
```json
{
  "message": "Application submitted successfully",
  "application": {
    "_id": "applicationId",
    "job": "jobId",
    "jobSeeker": "seekerId",
    "recruiter": "recruiterId",
    "jobTitle": "Senior Developer",
    "companyName": "TechCorp",
    "status": "pending",
    "coverLetter": "...",
    "appliedAt": "2024-02-14T00:00:00Z"
  }
}
```

### Get Seeker Applications
**GET** `/applications/seeker/my-applications?status=pending&page=1`

Headers:
```
Authorization: Bearer <accessToken>
```

Query Parameters:
- `status` - pending, accepted, rejected, interview
- `page` - Page number
- `limit` - Items per page

Response (200):
```json
{
  "applications": [
    {
      "_id": "applicationId",
      "job": {
        "_id": "jobId",
        "title": "Senior Developer",
        "companyName": "TechCorp"
      },
      "status": "pending",
      "appliedAt": "2024-02-14T00:00:00Z"
    }
  ],
  "pagination": { /* pagination info */ }
}
```

### Get Job Applications (Recruiter)
**GET** `/applications/recruiter/job/:jobId?page=1`

Headers:
```
Authorization: Bearer <accessToken>
```

Response (200):
```json
{
  "applications": [
    {
      "_id": "applicationId",
      "jobSeeker": {
        "_id": "seekerId",
        "fullName": "John Doe",
        "email": "john@example.com",
        "skills": ["React", "Node.js"]
      },
      "status": "pending",
      "coverLetter": "...",
      "appliedAt": "2024-02-14T00:00:00Z"
    }
  ],
  "pagination": { /* pagination info */ }
}
```

### Update Application Status
**PATCH** `/applications/:applicationId/status`

Headers:
```
Authorization: Bearer <accessToken>
```

Request:
```json
{
  "status": "accepted",
  "feedback": "Great experience! Let's proceed.",
  "interviewDate": "2024-02-21T10:00:00Z"
}
```

Response (200):
```json
{
  "message": "Application status updated",
  "application": { /* application object */ }
}
```

## Users

### Get User Profile
**GET** `/users/:userId`

Response (200):
```json
{
  "user": {
    "_id": "userId",
    "fullName": "John Doe",
    "email": "john@example.com",
    "role": "job_seeker",
    "phone": "1234567890",
    "profileImage": "...",
    "skills": ["React", "Node.js"],
    "experience": 5,
    "location": "New York",
    "bio": "Full-stack developer with 5 years experience"
  }
}
```

### Update Profile
**PUT** `/users/profile`

Headers:
```
Authorization: Bearer <accessToken>
```

Request:
```json
{
  "fullName": "John Doe",
  "phone": "1234567890",
  "bio": "Updated bio",
  "skills": ["React", "Node.js", "MongoDB"],
  "experience": 6,
  "location": "San Francisco"
}
```

Response (200):
```json
{
  "message": "Profile updated successfully",
  "user": { /* user object */ }
}
```

### Get All Users (Admin)
**GET** `/users?role=job_seeker&page=1&limit=10`

Headers:
```
Authorization: Bearer <adminAccessToken>
```

Query Parameters:
- `role` - job_seeker, recruiter, admin
- `search` - Search by name or email
- `page` - Page number
- `limit` - Items per page

Response (200):
```json
{
  "users": [ /* array of users */ ],
  "pagination": { /* pagination info */ }
}
```

### Deactivate User (Admin)
**PATCH** `/users/:userId/deactivate`

Headers:
```
Authorization: Bearer <adminAccessToken>
```

Response (200):
```json
{
  "message": "User deactivated successfully",
  "user": { /* user object with isActive: false */ }
}
```

### Get User Statistics (Admin)
**GET** `/users/stats/dashboard`

Headers:
```
Authorization: Bearer <adminAccessToken>
```

Response (200):
```json
{
  "stats": {
    "totalUsers": 250,
    "jobSeekers": 180,
    "recruiters": 65,
    "admins": 5,
    "activeUsers": 220
  }
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "message": "Job not found"
}
```

### 409 Conflict
```json
{
  "message": "Email already registered"
}
```

### 500 Server Error
```json
{
  "message": "Internal server error"
}
```

## Rate Limiting

Currently no rate limiting implemented. Consider adding for production:
- npm install express-rate-limit

## Pagination

All list endpoints support pagination:
```
page=1&limit=10
```

Response includes pagination info:
```json
{
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "pages": 10
  }
}
```

## Common Headers

```
Content-Type: application/json
Authorization: Bearer <accessToken>
```

## Token Format

Access tokens are included in response after login/register. Include in all protected requests:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
