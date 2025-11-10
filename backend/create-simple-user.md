# Create New MongoDB User with Simple Password

## Steps:

1. Go to MongoDB Atlas Dashboard
2. Click "Database Access" (left sidebar)
3. Click "Add New Database User"
4. Authentication Method: Password
5. Username: `musicplayer` (or any name you prefer)
6. Password: Click "Autogenerate Secure Password" OR create a simple password like: `MusicPlayer123!`
   - ⚠️ Save this password!
7. Database User Privileges: "Read and write to any database"
8. Click "Add User"

## Then update your .env file:

Replace the connection string with the new username and password:

```
MONGODB_URI=mongodb+srv://musicplayer:MusicPlayer123!@cluster0.lztmwsf.mongodb.net/musicplayer?retryWrites=true&w=majority
```

If your password has special characters, you may need to URL-encode them.

