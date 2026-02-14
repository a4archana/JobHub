# 🚀 DEVELOPER CHECKLIST - BEFORE RUNNING THE PROJECT

## ✅ Pre-Installation Requirements

### System Requirements
- [ ] Node.js v14+ installed (`node --version`)
- [ ] npm 6+ installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] MongoDB available (local or Atlas)
- [ ] A code editor (VS Code recommended)

### Project Files
- [ ] All 50+ project files downloaded/cloned
- [ ] Project structure is intact
- [ ] Both `backend/` and `frontend/` folders exist

---

## ✅ Backend Setup

### Step 1: Navigate to Backend
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```
⏱️ **Wait Time**: 2-3 minutes

**Expected Packages** (key ones):
- [ ] express
- [ ] mongoose
- [ ] bcryptjs
- [ ] jsonwebtoken
- [ ] cors
- [ ] cookie-parser
- [ ] express-validator
- [ ] dotenv
- [ ] morgan

### Step 3: Environment Setup
```bash
cp .env.example .env
```

### Step 4: Edit `.env` File
- [ ] Set MONGODB_URI (default localhost is fine for testing)
- [ ] Set JWT_ACCESS_SECRET (or use default)
- [ ] Set JWT_REFRESH_SECRET (or use default)
- [ ] Verify PORT=5000

**Minimal .env for testing:**
```env
MONGODB_URI=mongodb://localhost:27017/job_portal
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=test_secret_key_12345
JWT_REFRESH_SECRET=test_refresh_secret_12345
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
```

### Step 5: Start MongoDB
Choose one option:

**Option A: Local MongoDB**
```bash
# Windows: In separate terminal
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create account
- Create cluster
- Get connection string
- Update MONGODB_URI in .env

### Step 6: Verify Database Connection
```bash
npm run dev
```

**Expected Output:**
```
MongoDB Connected: localhost
Server is running on port 5000
```

### Backend Checklist
- [ ] No errors in console
- [ ] MongoDB connection successful
- [ ] Server running on port 5000
- [ ] Can see "Server is running" message

---

## ✅ Frontend Setup

### Step 1: Open New Terminal

### Step 2: Navigate to Frontend
```bash
cd frontend
```

### Step 3: Install Dependencies
```bash
npm install
```
⏱️ **Wait Time**: 2-3 minutes

**Expected Packages** (key ones):
- [ ] react
- [ ] react-dom
- [ ] react-router-dom
- [ ] axios
- [ ] react-hook-form
- [ ] zod
- [ ] react-toastify
- [ ] tailwindcss
- [ ] lucide-react

### Step 4: No .env Needed
- Vite config already has API proxy
- No environment file needed for frontend

### Step 5: Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
VITE v4.4.5  ready in 200 ms

➜  Local:   http://localhost:3000/
```

### Frontend Checklist
- [ ] No errors in console
- [ ] Server running on port 3000
- [ ] Browser automatically opens (or manually open http://localhost:3000)
- [ ] Homepage loads successfully

---

## ✅ Verification Tests

### Test 1: Homepage Loads
- [ ] Homepage displays correctly
- [ ] No console errors
- [ ] Hero section visible
- [ ] Navigation bar visible

### Test 2: Register Page
- [ ] Navigate to `/register`
- [ ] Form loads
- [ ] Can select role (Job Seeker/Recruiter)
- [ ] Can input all fields

### Test 3: Login Page
- [ ] Navigate to `/login`
- [ ] Form loads
- [ ] Can input credentials
- [ ] Submit button appears

### Test 4: Jobs Page
- [ ] Navigate to `/jobs`
- [ ] Job listings appear (may be empty initially)
- [ ] Filters visible
- [ ] Pagination appears (if jobs exist)

### Test 5: API Connection
- Open browser DevTools (F12)
- Go to Network tab
- Try to register
- [ ] No 404 errors
- [ ] Requests go to localhost:5000

---

## ✅ Troubleshooting Common Issues

### Backend Won't Start

**Error**: `Port 5000 already in use`
```bash
# Kill process on port 5000
npx kill-port 5000
# Then try again
npm run dev
```

**Error**: `Cannot connect to MongoDB`
```bash
# Make sure MongoDB is running
mongod  # Windows
brew services start mongodb-community  # macOS
sudo systemctl start mongod  # Linux
```

**Error**: `Module not found: jsonwebtoken`
```bash
npm install jsonwebtoken
# Or reinstall all packages
rm -rf node_modules
npm install
```

### Frontend Won't Start

**Error**: `Port 3000 already in use`
```bash
# Kill process on port 3000
npx kill-port 3000
npm run dev
```

**Error**: `Module not found`
```bash
# Reinstall packages
rm -rf node_modules
npm install
npm run dev
```

### Connection Issues

**Error**: `Cannot POST /api/auth/login`
```bash
# Backend not running or wrong port
# Make sure:
# 1. Backend terminal shows "Server is running"
# 2. Port is 5000
# 3. Try accessing http://localhost:5000/api/health
```

**Error**: `CORS error`
```bash
# Backend CORS config issue
# Check backend/src/server.js
# Should have: origin: 'http://localhost:3000'
```

---

## ✅ First-Time User Flow

1. **Register**
   - Go to http://localhost:3000/register
   - Fill in details
   - Select role: "Job Seeker"
   - Click Register
   - [ ] Should redirect to jobs page after login

2. **Browse Jobs**
   - Click "Browse Jobs"
   - [ ] Should see jobs list (may be empty)
   - Can use filters

3. **Recruiter Test** (New tab/window)
   - Register as Recruiter
   - Go to /recruiter/dashboard
   - [ ] Should see "Post New Job" button

4. **Admin Test**
   - Manual user update needed (for testing)
   - Or use direct DB commands

---

## ✅ Development Workflow

### Editing Backend Code
1. Edit file in `backend/src/`
2. Server auto-restarts (nodemon)
3. [ ] No need to manually restart

### Editing Frontend Code
1. Edit file in `frontend/src/`
2. Browser auto-refreshes (Vite HMR)
3. [ ] Changes appear immediately

### Testing API Endpoints
- Use Postman or Insomnia
- Set Authorization: Bearer <token>
- POST to http://localhost:5000/api/...
- [ ] Responses should match API_REFERENCE.md

---

## ✅ Performance Checklist

### Before Pushing to Production
- [ ] No console errors
- [ ] No network errors
- [ ] Response times < 1 second
- [ ] No memory leaks
- [ ] Mobile responsive
- [ ] Dark mode compatible
- [ ] Images optimized
- [ ] Code minified

---

## ✅ Security Checklist

- [ ] JWT secrets changed from defaults
- [ ] No sensitive data in frontend code
- [ ] CORS configured correctly
- [ ] Passwords hashed in database
- [ ] No SQL injection possible
- [ ] Input validation enabled
- [ ] HTTPS ready for production

---

## ✅ Testing Checklist

### Authentication
- [ ] Can register new user
- [ ] Can login with existing user
- [ ] Can logout
- [ ] Cannot access protected routes without login
- [ ] Token refresh works

### Job Seeker
- [ ] Can browse jobs
- [ ] Can filter jobs
- [ ] Can apply for job
- [ ] Can view application status
- [ ] Can see all applications

### Recruiter
- [ ] Can create job
- [ ] Can edit job
- [ ] Can delete job
- [ ] Can view applicants
- [ ] Can update application status
- [ ] Can see dashboard stats

### Admin
- [ ] Can view all users
- [ ] Can filter by role
- [ ] Can deactivate user
- [ ] Can activate user
- [ ] Can see statistics

---

## 🎯 You're Ready When:

- ✅ Both servers running without errors
- ✅ Frontend loads at http://localhost:3000
- ✅ Backend healthy at http://localhost:5000/api/health
- ✅ Can register and login
- ✅ Can navigate all pages
- ✅ No console errors
- ✅ No network errors
- ✅ All features tested

---

## 📞 Quick Reference

### Useful Commands

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run dev         # Start with auto-reload
npm start           # Start production

# Frontend
cd frontend
npm install         # Install dependencies
npm run dev         # Start dev server
npm run build       # Build for production

# Kill port processes
npx kill-port 5000
npx kill-port 3000

# Database
mongod              # Start MongoDB (Windows)
mongo              # Connect to MongoDB shell
```

### Common Files to Check

- Backend config: `backend/src/server.js`
- Database: `backend/src/config/database.js`
- Routes: `backend/src/routes/*.js`
- Frontend routing: `frontend/src/App.jsx`
- Styling: `frontend/src/index.css`

### Documentation Files

- **Setup**: QUICK_START.md
- **API**: API_REFERENCE.md
- **Backend**: backend/README.md
- **Frontend**: frontend/README.md
- **Project**: PROJECT_SUMMARY.md

---

## 🎉 FINAL CHECKLIST

Before considering the setup complete:

- [ ] Read QUICK_START.md
- [ ] Installed all prerequisites
- [ ] Backend running without errors
- [ ] Frontend running without errors
- [ ] Can register and login
- [ ] Can browse jobs
- [ ] Can apply for jobs
- [ ] Can view applications
- [ ] Can create job (recruiter)
- [ ] Can view admin panel
- [ ] All documentation reviewed

---

**You're all set! Happy development! 🚀**

If you get stuck, check the troubleshooting section or review the documentation files.
