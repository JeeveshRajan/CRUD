# Full Stack User Management Application

A complete full-stack application with authentication and user management features.

## 🚀 Tech Stack

- **Frontend**: React + Vite + Redux Toolkit + Material-UI
- **Backend**: Node.js + Express + PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: PostgreSQL

## 📁 Project Structure

```
project/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── redux/        # Redux state management
│   │   └── api/          # API configuration
│   └── vercel.json       # Vercel deployment config
│
├── backend/           # Express backend API
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Request handlers
│   │   ├── models/      # Database models
│   │   ├── routes/      # API routes
│   │   └── middleware/  # Auth middleware
│   └── server.js        # Server entry point
│
├── DEPLOYMENT.md      # Detailed deployment guide
└── QUICK_DEPLOY.md    # Quick deployment steps
```

## 🎯 Features

- ✅ User authentication (Signup/Login)
- ✅ JWT-based protected routes
- ✅ Full CRUD operations for user management
- ✅ Material-UI for beautiful interface
- ✅ Redux Toolkit for state management
- ✅ PostgreSQL database integration

## 🛠️ Local Development

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database running
- npm or yarn package manager

### Setup Backend

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   PORT=4000
   DB_USER=your_db_user
   DB_HOST=localhost
   DB_NAME=your_db_name
   DB_PASS=your_db_password
   DB_PORT=5432
   JWT_SECRET=your_super_secret_jwt_key
   FRONTEND_URL=http://localhost:5173
   NODE_ENV=development
   ```

4. Create database table:
   ```sql
   CREATE TABLE users (
       id SERIAL PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       email VARCHAR(255) UNIQUE NOT NULL,
       password_hash VARCHAR(255) NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

5. Start backend server:
   ```bash
   npm run dev
   ```

Backend runs on: `http://localhost:4000`

### Setup Frontend

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

Frontend runs on: `http://localhost:5173`

## 📦 Deployment

### Quick Deployment Guide
See **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** for a fast 5-step deployment process.

### Detailed Deployment Guide
See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for comprehensive deployment instructions.

**Recommended Deployment:**
- Frontend → **Vercel** (free, excellent for React apps)
- Backend → **Render** or **Railway** (free tiers available)
- Database → **Neon** or **Supabase** (free PostgreSQL)

## 🔐 Environment Variables

### Backend Required Variables
- `PORT` - Server port (default: 4000)
- `DB_USER` - PostgreSQL username
- `DB_HOST` - Database host
- `DB_NAME` - Database name
- `DB_PASS` - Database password
- `DB_PORT` - Database port (default: 5432)
- `JWT_SECRET` - Secret key for JWT tokens (min 32 chars)
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend Required Variables
- `VITE_API_URL` - Backend API URL (e.g., `http://localhost:4000/api`)

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Users (Protected - requires JWT)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

ISC

---

**Ready to deploy?** Check out [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) to get started! 🚀

