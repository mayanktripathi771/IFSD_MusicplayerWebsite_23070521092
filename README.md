# Music Player Website - Full Stack Authentication App

A beautiful, modern music player website with full authentication functionality. Built with React (Vite) frontend and Node.js/Express backend with MongoDB.

## Features

- 🔐 User Authentication (Signup/Login)
- 🎵 Music Player with Play/Pause, Next/Previous controls
- 📱 Responsive Design
- 🎨 Modern UI with gradient backgrounds
- 🔒 Protected Routes
- 🎚️ Volume Control
- 📊 Progress Bar with Seek functionality
- 📋 Playlist Management

## Project Structure

```
fullstack-auth-app/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── config/
│   │   └── db.js                # Database connection
│   ├── models/
│   │   └── User.js              # User schema/model
│   ├── routes/
│   │   └── authRoutes.js        # Signup/Login routes
│   ├── controllers/
│   │   └── authController.js    # Logic for signup/login
│   ├── middleware/
│   │   └── authMiddleware.js    # Verify JWT token
│   └── utils/
│       └── generateToken.js     # JWT generation helper
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Signup.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js           # Axios instance
│   │   └── context/
│   │       └── AuthContext.jsx  # Manage auth state globally
│   └── public/
│       └── index.html
├── README.md
└── .gitignore
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/musicplayer
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Note:** Make sure MongoDB is running on your system. If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. Running the Application

#### Start Backend Server

```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

#### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes

- `POST /api/auth/signup` - Register a new user
  - Body: `{ name, email, password }`
  
- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`
  
- `GET /api/auth/me` - Get current user (Protected)
  - Headers: `Authorization: Bearer <token>`

## Technologies Used

### Backend
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- JWT - Authentication
- bcryptjs - Password hashing
- CORS - Cross-origin resource sharing

### Frontend
- React - UI library
- Vite - Build tool
- React Router - Routing
- Axios - HTTP client
- Context API - State management

## Usage

1. **Sign Up**: Create a new account with your name, email, and password
2. **Login**: Sign in with your credentials
3. **Play Music**: Once logged in, you'll see the music player
   - Click play/pause to control playback
   - Use next/previous buttons to navigate tracks
   - Adjust volume with the slider
   - Click on any track in the playlist to play it
   - Drag the progress bar to seek through the track

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

## Security Notes

- Passwords are hashed using bcryptjs
- JWT tokens are used for authentication
- Protected routes require valid JWT tokens
- Change `JWT_SECRET` in production

## License

ISC

## Author

Created as a full-stack authentication application with music player functionality.

