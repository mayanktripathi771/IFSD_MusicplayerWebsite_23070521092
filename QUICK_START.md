# Quick Start - Fix MongoDB Connection

## Option 1: MongoDB Atlas (Cloud - 2 minutes) ⚡ RECOMMENDED

### Step 1: Create Free MongoDB Atlas Account
1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up (it's free!)
3. Create a **FREE M0 cluster** (takes ~3 minutes)

### Step 2: Get Connection String
1. Click **"Connect"** on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 3: Create Database User
1. Go to **"Database Access"** → **"Add New Database User"**
2. Username: `musicplayer` (or any name)
3. Password: Create a strong password (save it!)
4. Click **"Add User"**

### Step 4: Allow Network Access
1. Go to **"Network Access"** → **"Add IP Address"**
2. Click **"Allow Access from Anywhere"** (for development)
3. Click **"Confirm"**

### Step 5: Update Connection String
Replace `<username>` and `<password>` in your connection string with your actual credentials, and add `/musicplayer` before the `?`:

**Example:**
```
mongodb+srv://musicplayer:YourPassword123@cluster0.xxxxx.mongodb.net/musicplayer?retryWrites=true&w=majority
```

### Step 6: Update .env File
Run this command (replace with your actual connection string):
```bash
cd backend
./setup-mongodb.sh 'mongodb+srv://musicplayer:YourPassword123@cluster0.xxxxx.mongodb.net/musicplayer?retryWrites=true&w=majority'
```

Or manually edit `backend/.env`:
```
MONGODB_URI=mongodb+srv://musicplayer:YourPassword123@cluster0.xxxxx.mongodb.net/musicplayer?retryWrites=true&w=majority
```

### Step 7: Restart Backend
```bash
cd backend
npm start
```

✅ Done! Try signing up again on the website.

---

## Option 2: Install MongoDB Locally (10-15 minutes)

### macOS:
```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Verify it's running:
```bash
mongosh
# If you see MongoDB shell, it's working! Type 'exit' to leave.
```

Then restart your backend server.

---

## Troubleshooting

- **Still getting timeout?** Make sure you:
  1. Replaced `<username>` and `<password>` in connection string
  2. Added `/musicplayer` before the `?` in the connection string
  3. Allowed network access in MongoDB Atlas
  4. Restarted the backend server after updating .env

- **Connection refused?** Backend server might not be running:
  ```bash
  cd backend && npm start
  ```

