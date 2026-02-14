# Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

**Expected Output:**
```
Server is running on port 5000
MongoDB Connected: localhost
```

### Step 2: Frontend Setup (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v4.4.5  ready in XXX ms

➜  Local:   http://localhost:3000/
```

### Step 3: Access the Application

Open browser and go to: **http://localhost:3000**

---

## 📋 Prerequisites

- **Node.js**: v14 or higher - [Download](https://nodejs.org/)
- **npm**: Comes with Node.js
- **MongoDB**: 
  - **Option 1**: Local - [Download](https://www.mongodb.com/try/download/community)
  - **Option 2**: Cloud - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git**: [Download](https://git-scm.com/)

### Verify Installation

```bash
# Check Node.js
node --version
# Should show v14+

# Check npm
npm --version
# Should show 6+

# Check MongoDB (if local)
mongod --version
# Should show version info
```

---

## 📦 Installation Details

### Full Backend Setup

1. **Clone/Navigate to project**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

4. **Edit .env file** - Update these values:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/job_portal
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/job_portal

# Server
PORT=5000
NODE_ENV=development

# JWT Secrets (Change these in production!)
JWT_ACCESS_SECRET=your_super_secret_key_change_in_production_12345
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production_12345

# Token Expiry
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
```

5. **Start MongoDB** (if using local)
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

6. **Run backend**
```bash
npm run dev
```

### Full Frontend Setup

1. **Navigate to frontend**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **No .env needed** - Backend URL configured in vite.config.js

4. **Run frontend**
```bash
npm run dev
```

---

## 🔐 Default Test Accounts

After setup, use these credentials to test:

### Job Seeker Account
- **Email**: seeker@example.com
- **Password**: password123

### Recruiter Account
- **Email**: recruiter@example.com
- **Password**: password123

### Admin Account
- **Email**: admin@example.com
- **Password**: password123

> **Note**: These are example accounts. Create real accounts after initial testing.

---

## 🧪 First-Time Testing

### 1. Register as Job Seeker
- Go to http://localhost:3000/register
- Fill form with your details
- Select "Job Seeker" role
- Click Register

### 2. Browse Jobs
- Click "Browse Jobs" or go to /jobs
- See list of available jobs
- Click on a job to view details

### 3. Apply for Job
- On job details page
- Click "Apply Now"
- Write cover letter (optional)
- Submit application

### 4. Track Applications
- Click "My Applications" in header
- See all submitted applications
- Track status changes

### 5. Test Recruiter Features
- Logout and register as Recruiter
- Go to /recruiter/dashboard
- Click "Post New Job"
- Fill job details and post
- View applicants under "View Applicants"

### 6. Test Admin Features
- Logout and login as admin
- Go to /admin/dashboard
- View all users
- Manage user status

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error**: `EADDRINUSE: address already in use :::5000`
```bash
# Port 5000 already in use. Either:
# Kill process on port 5000
npx kill-port 5000

# OR change PORT in .env
PORT=5001
```

**Error**: `Cannot connect to MongoDB`
```bash
# Make sure MongoDB is running
# Windows: mongod in terminal
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Check MONGODB_URI in .env
```

### Frontend Won't Start

**Error**: `EACCES: permission denied`
```bash
# Run with sudo (not recommended)
sudo npm run dev

# OR clear npm cache
npm cache clean --force
rm -rf node_modules
npm install
npm run dev
```

### Connection Issues

**Error**: `Cannot POST /api/auth/login`
```bash
# Make sure backend is running on port 5000
# Check vite.config.js proxy setting
# Restart both servers
```

**Error**: `CORS error`
```bash
# Backend is not allowing frontend origin
# Check backend/src/server.js CORS config
# Should have: origin: 'http://localhost:3000'
```

### Database Issues

**Error**: `Connection refused to localhost:27017`
```bash
# MongoDB not running. Start it:
# Windows: mongod
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

**Error**: `auth failed`
```bash
# Using MongoDB Atlas? Check:
# - Username and password in connection string
# - IP address whitelisted
# - Database name is correct
```

---

## 📊 Verify Installation

### Check Backend Health
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"Server is running",...}
```

### Check Frontend
```
Visit http://localhost:3000
# Should load home page without errors
```

### Check Database
```bash
# In MongoDB shell
mongo
> use job_portal
> db.users.find()
# Should show collections created
```

---

## 🚀 Production Build

### Build Frontend
```bash
cd frontend
npm run build
# Creates dist/ folder
```

### Deploy Backend
1. Set environment variables on hosting
2. Push to Git repository
3. Deploy using Heroku, Railway, or similar

### Deploy Frontend
1. Build: `npm run build`
2. Deploy dist folder to Vercel, Netlify, or similar

---

## 📁 Project Structure Summary

```
job_portal/
├── backend/              # Express server
│   ├── src/
│   │   ├── models/      # MongoDB schemas
│   │   ├── controllers/ # Business logic
│   │   ├── routes/      # API endpoints
│   │   └── middleware/  # Auth, validation
│   ├── package.json
│   └── .env
│
├── frontend/            # React app
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── services/    # API calls
│   │   ├── context/     # State management
│   │   └── hooks/       # Custom hooks
│   ├── package.json
│   └── vite.config.js
│
└── README.md           # This file
```

---

## 🆘 Getting Help

### Check Logs
- **Backend**: Check terminal output
- **Frontend**: Check browser console (F12)
- **Network**: Check Network tab in DevTools

### Common Issues
1. **Token not working** - Clear localStorage
2. **Styles not loading** - Clear browser cache (Ctrl+Shift+Delete)
3. **Database not syncing** - Restart MongoDB and backend

### Useful Commands

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install

# Kill process on port
npx kill-port 5000

# View logs
npm run dev -- --verbose

# Build for production
npm run build
```

---

## 📚 Next Steps

1. **Explore the code** - Understand project structure
2. **Read documentation** - Check API_REFERENCE.md
3. **Customize** - Modify colors, texts, features
4. **Add features** - Extend functionality
5. **Deploy** - Put online for production

---

## ✅ Checklist

Before considering setup complete:

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can browse jobs
- [ ] Can apply for job
- [ ] Can view applications
- [ ] No console errors
- [ ] No network errors
- [ ] Responsive on mobile

---

## 🎉 You're Ready!

Congratulations! Your MERN Stack Job Portal is now running. 

Start building amazing features! 🚀

---

**Last Updated**: February 2024
**Version**: 1.0.0
**License**: MIT
