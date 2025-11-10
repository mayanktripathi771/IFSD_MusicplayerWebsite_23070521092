# How to Fix "Request timed out" / "ECONNREFUSED" Error

## The Problem

The error `ECONNREFUSED` means MongoDB Atlas is **refusing your connection** because your IP address is not allowed.

## Step-by-Step Fix

### Step 1: Go to MongoDB Atlas Dashboard
1. Open: https://cloud.mongodb.com/
2. Log in to your account
3. Select your project/cluster

### Step 2: Allow Network Access
1. Click **"Network Access"** in the left sidebar (under Security)
2. You'll see a list of IP addresses (might be empty)

### Step 3: Add Your IP Address
**Option A: Allow from Anywhere (Easiest for Development)**
1. Click **"Add IP Address"** button (green button)
2. Click **"Allow Access from Anywhere"**
   - This adds `0.0.0.0/0` (allows all IPs)
3. Click **"Confirm"**
4. Wait 1-2 minutes for changes to take effect

**Option B: Add Your Current IP (More Secure)**
1. Click **"Add IP Address"** button
2. Click **"Add Current IP Address"** (if available)
3. Or manually enter your IP address
4. Click **"Confirm"**

### Step 4: Verify Network Access
- You should see your IP address (or 0.0.0.0/0) in the list
- Status should be "Active" (green checkmark)

### Step 5: Test the Connection
Wait 1-2 minutes, then run:
```bash
cd backend
node test-mongodb-connection.js
```

## Visual Guide

```
MongoDB Atlas Dashboard
├── Security (left sidebar)
│   ├── Database Access ← (for username/password)
│   └── Network Access ← (THIS IS WHAT YOU NEED!)
│       └── Add IP Address
│           └── Allow Access from Anywhere (0.0.0.0/0)
```

## Common Issues

### Issue 1: Changes Not Applied Yet
- **Solution:** Wait 1-2 minutes after adding IP address
- MongoDB Atlas needs time to update network rules

### Issue 2: IP Address Changed
- If you're on a different network, your IP changed
- **Solution:** Use "Allow Access from Anywhere" (0.0.0.0/0)

### Issue 3: Cluster is Paused
- Free tier clusters pause after inactivity
- **Solution:** Go to your cluster and click "Resume" or "Resume Cluster"

## Quick Checklist

- [ ] Logged into MongoDB Atlas
- [ ] Went to "Network Access" section
- [ ] Clicked "Add IP Address"
- [ ] Selected "Allow Access from Anywhere" (0.0.0.0/0)
- [ ] Clicked "Confirm"
- [ ] Waited 1-2 minutes
- [ ] Ran test script: `node test-mongodb-connection.js`

## After Fixing

Once network access is allowed, you should see:
- ✅ Connection successful
- OR
- ❌ Authentication error (which means network is working, just need to fix password)

If you still get timeout after allowing network access, check:
1. Is your cluster running? (not paused)
2. Did you wait 1-2 minutes for changes to apply?
3. Is your internet connection working?

