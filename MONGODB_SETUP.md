# MongoDB Setup Guide

## Option 1: Install MongoDB Locally (Recommended for Development)

### macOS (using Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Windows
1. Download MongoDB from: https://www.mongodb.com/try/download/community
2. Run the installer
3. MongoDB will start automatically as a service

### Linux (Ubuntu/Debian)
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Verify MongoDB is Running
```bash
mongosh
# or
mongo
```

If you see the MongoDB shell, it's working!

---

## Option 2: Use MongoDB Atlas (Cloud - Free Tier Available)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (free tier is fine)
4. Create a database user
5. Get your connection string
6. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/musicplayer?retryWrites=true&w=majority
   ```

---

## After Setup

1. Make sure MongoDB is running
2. Restart the backend server:
   ```bash
   cd backend
   npm start
   ```
3. Try signing up again on the website

---

## Troubleshooting

- **Connection timeout**: MongoDB is not running or connection string is wrong
- **Authentication failed**: Check username/password in connection string
- **Network error**: Check firewall settings or use MongoDB Atlas

