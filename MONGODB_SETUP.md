# 🗄️ MongoDB Configuration Guide - Complete Beginner Guide

## 📋 Table of Contents
1. [Option 1: Local MongoDB (Recommended for Learning)](#option-1-local-mongodb)
2. [Option 2: MongoDB Atlas (Cloud - Recommended for Production)](#option-2-mongodb-atlas-cloud)
3. [Verification Steps](#verification-steps)
4. [Configure in Your Project](#configure-in-your-project)
5. [Troubleshooting](#troubleshooting)

---

## ✅ Option 1: Local MongoDB (Windows)

### Step 1: Download MongoDB
1. Go to: **https://www.mongodb.com/try/download/community**
2. Select:
   - **OS**: Windows
   - **Version**: Latest (e.g., 7.0.0)
   - **Package**: MSI
3. Click **Download** button
4. File will download as `mongodb-windows-x86_64-7.0.0-signed.msi` (or similar)

### Step 2: Install MongoDB
1. Double-click the `.msi` file
2. Click **Next** on Welcome screen
3. **Accept the License Agreement** → Click **I Agree**
4. Click **Next** for Setup Type
5. On "Service Configuration" page:
   - ✅ Check **"Install MongoDB as a Service"**
   - Keep service name as **"MongoDB"**
   - Click **Next**
6. On "MongoDB Compass" page:
   - ✅ Check **"Install MongoDB Compass"** (optional but useful)
   - Click **Next**
7. Click **Install** button
8. Wait for installation (2-3 minutes)
9. Click **Finish**

### Step 3: Verify Installation

**Open PowerShell as Administrator** and run:
```powershell
mongod --version
```

**Expected Output:**
```
db version v7.0.0
Build: 1234567890abcdef
```

If you see version number → ✅ **MongoDB Installed Successfully!**

If not → Go to Step 2 again

### Step 4: Start MongoDB Service

**Method A: Automatic (Already Running)**
- MongoDB starts automatically as a Windows Service
- It runs in background without doing anything

**Method B: Manual Start (If Needed)**
```powershell
# Start MongoDB
net start MongoDB

# Stop MongoDB
net stop MongoDB

# Check status
sc query MongoDB
```

### Step 5: Connect to MongoDB

Open **MongoDB Compass** (installed in Step 2):
1. Double-click **MongoDB Compass** icon on desktop
2. It will show connection string: `mongodb://localhost:27017`
3. Click **Connect** button
4. If it says "Connected" → ✅ **MongoDB is Running!**

Or test via PowerShell:
```powershell
# Connect to MongoDB shell
mongosh

# You should see:
# Current Mongosh Log ID: 1234567890abcdef
# Connecting to:
# mongodb://localhost:27017
```

### Step 6: Configure in Your Project

1. Open `backend/.env` file:
```bash
cd backend
notepad .env
```

2. Find this line:
```env
MONGODB_URI=mongodb://localhost:27017/job_portal
```

3. Make sure it's **EXACTLY** like above:
   - `localhost:27017` = local MongoDB address
   - `job_portal` = database name (will auto-create)

4. Save file (Ctrl+S)

### Step 7: Test Connection

In PowerShell, from `backend/` folder:
```powershell
npm run dev
```

**Expected Output:**
```
MongoDB Connected: localhost
Server is running on port 5000
```

✅ **MongoDB is configured locally!**

---

## ✅ Option 2: MongoDB Atlas (Cloud)

### Why Use MongoDB Atlas?
- ✅ Free tier (512 MB storage)
- ✅ No installation needed
- ✅ Works on any computer
- ✅ Easier for production
- ✅ Easy to share database with team

### Step 1: Create MongoDB Atlas Account

1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Fill in the form:
   - **First Name**: Your name
   - **Last Name**: Your name
   - **Email**: Your email address
   - **Password**: Create a strong password
   - **Organization Name**: My Job Portal (or any name)
3. Click **Create My Atlas Account**
4. Check email for verification link and click it

### Step 2: Create a Free Cluster

1. After login, you'll see **"Deploy your database"** page
2. Click **"Build a Database"** or **"Create"** button
3. Select **"M0 Free"** (Free tier)
4. Click **"Create"**
5. Wait 2-3 minutes for cluster creation
6. You'll see: **"Your cluster is being created"** → then **"Cluster Created"**

### Step 3: Set Database Username & Password

1. On Atlas dashboard, go to **"Database Access"** (left menu)
2. Click **"Add New Database User"**
3. Fill in:
   - **Username**: `jobportal` (or any username)
   - **Password**: Create a strong password (copy it somewhere safe!)
   - **Built-in Role**: Select **"Atlas admin"**
4. Click **"Add User"**

### Step 4: Get Connection String

1. Go to **"Clusters"** (left menu)
2. Click **"Connect"** button on your cluster
3. Select **"Drivers"** → **"Node.js"**
4. Choose **"Node.js 4.1 or later"**
5. Copy the connection string (looks like):
```
mongodb+srv://jobportal:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Important**: Replace:
- `jobportal` = your username
- `PASSWORD` = your password (the one you created in Step 3)
- `/?retryWrites=true&w=majority` = keep as is

### Step 5: Add Your IP Address

1. In Atlas, go to **"Network Access"** (left menu)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for testing only!)
   - Or add your specific IP
4. Click **"Confirm"**

### Step 6: Configure in Your Project

1. Open `backend/.env`:
```bash
cd backend
notepad .env
```

2. Find this line:
```env
MONGODB_URI=mongodb://localhost:27017/job_portal
```

3. Replace with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://jobportal:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/job_portal?retryWrites=true&w=majority
```

**Make sure to:**
- Replace `YOUR_PASSWORD` with actual password
- Replace `cluster0.xxxxx` with your actual cluster name
- Keep `/job_portal` at the end (database name)

4. Save file (Ctrl+S)

### Step 7: Test Connection

In PowerShell, from `backend/` folder:
```powershell
npm run dev
```

**Expected Output:**
```
MongoDB Connected: mongodb+srv://...
Server is running on port 5000
```

✅ **MongoDB Atlas is configured!**

---

## 🔍 Verification Steps

### Check 1: MongoDB is Running (Local Only)

```powershell
# Check if MongoDB service is running
sc query MongoDB

# Should show: STATE: 4 RUNNING
```

### Check 2: Connect via Compass

1. Open **MongoDB Compass**
2. Connection string should be:
   - **Local**: `mongodb://localhost:27017`
   - **Atlas**: `mongodb+srv://username:password@cluster.xxxxx.mongodb.net`
3. Click **Connect**
4. You should see your database listed

### Check 3: Connect via mongosh (Shell)

```powershell
# For local MongoDB
mongosh

# For Atlas MongoDB
mongosh "mongodb+srv://jobportal:PASSWORD@cluster0.xxxxx.mongodb.net"

# You should see:
# >
```

### Check 4: Create Sample Data

```powershell
mongosh

# In mongosh shell, run:
use job_portal
db.users.insertOne({ name: "Test User", email: "test@example.com" })
db.users.find()

# Should show:
# { _id: ObjectId(...), name: "Test User", email: "test@example.com" }
```

---

## ⚙️ Configure in Your Project

### Backend Configuration

**File**: `backend/.env`

```env
# For Local MongoDB
MONGODB_URI=mongodb://localhost:27017/job_portal

# OR For MongoDB Atlas
MONGODB_URI=mongodb+srv://jobportal:PASSWORD@cluster0.xxxxx.mongodb.net/job_portal?retryWrites=true&w=majority

# Other settings
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
```

### Database Connection File

**File**: `backend/src/config/database.js`

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

This file is **already created** in your project. Just make sure `.env` has correct connection string.

---

## 🐛 Troubleshooting

### Problem 1: "MongoDB is not recognized"
```powershell
# Solution: Reinstall MongoDB or add to PATH
# Or use full path:
"C:\Program Files\MongoDB\Server\7.0\bin\mongod" --version
```

### Problem 2: "Cannot connect to localhost:27017"
```powershell
# Check if MongoDB is running
sc query MongoDB

# Start it manually
net start MongoDB

# Or in PowerShell (Admin):
mongod
```

### Problem 3: "ECONNREFUSED 127.0.0.1:27017"
```
This means:
- MongoDB is NOT running
- Check with: sc query MongoDB
- Start with: net start MongoDB
- Or check firewall settings
```

### Problem 4: "MongoDB Atlas connection timeout"
```
This means:
- Wrong connection string
- Wrong password
- IP not whitelisted
- No internet connection

Solutions:
1. Copy connection string again from Atlas
2. Check password is correct (no spaces!)
3. Go to Network Access → Add IP Address
4. Check internet connection
```

### Problem 5: "ENOENT: no such file or directory"
```
This means:
- MongoDB data folder not found
- Run: mongod --dbpath "C:\data\db"

Or create folder:
mkdir C:\data\db
mongod --dbpath "C:\data\db"
```

### Problem 6: "13 Permission denied"
```
Solution:
- Run PowerShell as Administrator
- Or change folder permissions
- Or use MongoDB Atlas instead
```

### Problem 7: Backend won't start, can't connect to DB
```bash
# Check .env file
notepad backend/.env

# Make sure MONGODB_URI is correct:
# Local: mongodb://localhost:27017/job_portal
# Atlas: mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/job_portal

# Then restart:
npm run dev
```

---

## 📝 Quick Reference

### MongoDB Atlas
- **Sign up**: https://www.mongodb.com/cloud/atlas
- **Connection String Format**: `mongodb+srv://username:password@cluster.xxxxx.mongodb.net/dbname`
- **Free Tier**: 512 MB storage
- **Need Password**: Yes (database user password)

### Local MongoDB
- **Download**: https://www.mongodb.com/try/download/community
- **Connection String**: `mongodb://localhost:27017/job_portal`
- **Installation**: Windows MSI installer
- **Service Name**: MongoDB
- **No Password**: Default (unless configured)

### Connection String Rules
```
mongodb://username:password@host:port/database
mongodb+srv://username:password@cluster.xxxxx.mongodb.net/database

Parts:
- mongodb:// or mongodb+srv:// = protocol
- username = database user (Atlas only)
- password = database user password (Atlas only)
- host = localhost or cluster name
- port = 27017 (default)
- database = job_portal (your database name)
```

---

## 🎯 Recommended Setup for This Project

### For Learning/Development
✅ **Use Option 1 (Local MongoDB)**
- Faster
- No login needed
- Works offline
- Great for testing

### For Production/Team Work
✅ **Use Option 2 (MongoDB Atlas)**
- Easy to share
- Secure
- Automatic backups
- Scales easily

---

## ✅ Final Checklist

After completing setup:

- [ ] MongoDB installed or Atlas account created
- [ ] Connection string copied
- [ ] `.env` file updated with connection string
- [ ] Backend can connect to MongoDB
- [ ] Can see `MongoDB Connected` message
- [ ] No connection errors

**You're ready to use MongoDB! 🎉**

---

## 📚 Additional Resources

- **MongoDB Official Docs**: https://docs.mongodb.com/
- **Mongoose Docs**: https://mongoosejs.com/
- **MongoDB Compass**: https://www.mongodb.com/products/compass
- **MongoDB Shell**: https://www.mongodb.com/products/shell

