# 🚨 FIX ECONNREFUSED Error - Step by Step

## The Problem
MongoDB Atlas is **blocking your connection** because network access is not properly configured.

## ✅ THE FIX (Follow Exactly):

### Step 1: Open MongoDB Atlas
1. Go to: **https://cloud.mongodb.com/**
2. **Log in** to your account

### Step 2: Select the Correct Project
1. Make sure you're in the **correct project** (the one with cluster0.lztmwsf)
2. Check the project name at the top

### Step 3: Go to Network Access
1. Look at the **LEFT SIDEBAR**
2. Find **"Security"** section
3. Click **"Network Access"** (NOT "Database Access")

### Step 4: Check Current IPs
Look at the IP Access List:
- If you see **"0.0.0.0/0"** → Check if status is **"Active"** (green checkmark)
- If you DON'T see **"0.0.0.0/0"** → Continue to Step 5

### Step 5: Add IP Address
1. Click the **green "Add IP Address"** button (top right corner)
2. A popup/modal will appear
3. Click **"Allow Access from Anywhere"** button
   - This adds `0.0.0.0/0`
4. Click **"Confirm"** button
5. Wait for it to appear in the list

### Step 6: Verify It's Active
1. Look for **"0.0.0.0/0"** in the list
2. Check the **Status** column
3. It should show **"Active"** with a **green checkmark** ✅
4. If it shows "Pending" → Wait 2-3 minutes

### Step 7: Wait and Test
1. Wait **2-3 minutes** after adding
2. Run: `cd backend && node test-mongodb-connection.js`

## 🔍 If Still Not Working:

### Option A: Delete and Re-add
1. In Network Access, find **"0.0.0.0/0"**
2. Click the **trash/delete icon** next to it
3. Confirm deletion
4. Add it again (Step 5)
5. Wait 2-3 minutes

### Option B: Check Project
1. Make sure you're in the **correct project**
2. The project should contain cluster: **cluster0.lztmwsf**
3. If wrong project, switch to the correct one

### Option C: Check Cluster Status
1. Go to **"Database"** (left sidebar)
2. Check if cluster is **Active** (green dot)
3. If paused, click **"Resume"**

## 📸 What You Should See:

```
Network Access Page:
┌─────────────────────────────────────┐
│ IP Access List                       │
├─────────────────────────────────────┤
│ Access List Entry    Status          │
│ 0.0.0.0/0           ✅ Active        │
└─────────────────────────────────────┘
```

## ⚠️ Common Mistakes:

1. ❌ Going to "Database Access" instead of "Network Access"
2. ❌ Not clicking "Confirm" after selecting "Allow Access from Anywhere"
3. ❌ Not waiting long enough (need 2-3 minutes)
4. ❌ Being in the wrong project
5. ❌ Status is "Pending" but testing immediately

## ✅ Success Indicators:

- ✅ See "0.0.0.0/0" in Network Access list
- ✅ Status shows "Active" (green checkmark)
- ✅ Test script shows "SUCCESS! MongoDB Connected!"
- ✅ OR shows "Authentication failed" (network working, just need password fix)

