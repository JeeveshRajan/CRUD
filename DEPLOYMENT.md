# Deployment Guide - Full Stack Application

This guide will help you deploy your full-stack application to production.

## Architecture Overview

- **Frontend**: Deploy to Vercel (React + Vite)
- **Backend**: Deploy to Render or Railway (Express.js)
- **Database**: Use Neon, Supabase, or Render PostgreSQL

---

## 🚀 Step-by-Step Deployment

### **Step 1: Set Up Cloud PostgreSQL Database**

Choose one of these providers:

#### Option A: Neon (Recommended - Free Tier)
1. Go to [neon.tech](https://neon.tech)
2. Sign up for free
3. Create a new project
4. Copy your connection string (it looks like: `postgresql://user:password@host/database?sslmode=require`)
5. Save these credentials:
   - `DB_HOST`
   - `DB_USER`
   - `DB_NAME`
   - `DB_PASS`
   - `DB_PORT` (usually 5432)

#### Option B: Supabase
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy connection string or individual credentials

#### Option C: Render PostgreSQL
1. Go to [render.com](https://render.com)
2. Create a new PostgreSQL database
3. Copy connection details

---

### **Step 2: Create Database Schema**

Connect to your database and run this SQL:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### **Step 3: Deploy Backend to Render (Recommended)**

#### 3.1 Prepare Backend for Deployment

1. **Create a root package.json** (optional, for monorepo):
```json
{
  "name": "project-root",
  "private": true
}
```

2. **Update backend/src/server.js** (already done - it uses PORT env var)

#### 3.2 Deploy to Render

1. Go to [render.com](https://render.com)
2. Sign up/login
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repository
5. Configure:
   - **Name**: `your-app-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for better performance)

6. **Add Environment Variables**:
   ```
   PORT=10000
   DB_USER=your_db_user
   DB_HOST=your_db_host
   DB_NAME=your_db_name
   DB_PASS=your_db_password
   DB_PORT=5432
   JWT_SECRET=your_super_secret_jwt_key_here
   FRONTEND_URL=https://your-frontend.vercel.app
   NODE_ENV=production
   ```

7. Click **"Create Web Service"**
8. Wait for deployment (~5 minutes)
9. Copy your backend URL (e.g., `https://your-app-backend.onrender.com`)

---

### **Step 4: Deploy Frontend to Vercel**

#### 4.1 Prepare Frontend

The frontend is already configured. Just ensure you have the API URL.

#### 4.2 Deploy to Vercel

**Method 1: Using Vercel CLI (Recommended)**

1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

3. Login to Vercel:
   ```bash
   vercel login
   ```

4. Deploy:
   ```bash
   vercel
   ```

5. Follow prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name? (Enter name or press Enter)
   - Directory? (Enter `frontend` or `.`)
   - Override settings? **No**

6. When asked for environment variables, add:
   ```
   VITE_API_URL=https://your-app-backend.onrender.com/api
   ```

**Method 2: Using Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

6. **Add Environment Variable**:
   - Key: `VITE_API_URL`
   - Value: `https://your-app-backend.onrender.com/api`

7. Click **"Deploy"**

---

### **Step 5: Update CORS in Backend**

After getting your Vercel frontend URL, update your backend environment variables on Render:

1. Go to Render Dashboard → Your Backend Service → Environment
2. Update `FRONTEND_URL` to your Vercel URL:
   ```
   FRONTEND_URL=https://your-app.vercel.app
   ```
3. Save changes (this will trigger a redeploy)

---

### **Step 6: Update Frontend API URL**

If you already deployed frontend, update the environment variable:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Update `VITE_API_URL` with your backend URL
3. Redeploy (or it will auto-redeploy on next commit)

---

## 🔧 Alternative: Deploy Backend to Railway

If you prefer Railway:

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select your repository
5. Add service → Select `backend` folder
6. Add environment variables (same as Render)
7. Add PostgreSQL plugin if needed
8. Deploy!

---

## 📝 Environment Variables Summary

### Backend (.env on Render/Railway)
```env
PORT=10000
DB_USER=your_db_user
DB_HOST=your_db_host
DB_NAME=your_db_name
DB_PASS=your_db_password
DB_PORT=5432
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
FRONTEND_URL=https://your-frontend.vercel.app
NODE_ENV=production
```

### Frontend (Environment Variables on Vercel)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🧪 Testing Your Deployment

1. **Test Backend**: Visit `https://your-backend.onrender.com/` - Should show `{"message":"API up"}`

2. **Test Frontend**: Visit your Vercel URL and try:
   - Sign up a new user
   - Login
   - Create/Edit/Delete users

3. **Check Browser Console** (F12) for any errors

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Backend not connecting to database
- **Solution**: Check all DB environment variables are correct
- **Solution**: Ensure database allows connections from Render's IPs

**Problem**: CORS errors
- **Solution**: Update `FRONTEND_URL` in backend env vars

**Problem**: 503 errors (especially on Render free tier)
- **Solution**: Free tier sleeps after 15 min inactivity - first request takes ~30s

### Frontend Issues

**Problem**: API calls failing
- **Solution**: Check `VITE_API_URL` is set correctly
- **Solution**: Check browser console for CORS errors
- **Solution**: Ensure backend is awake (make a request to backend URL first)

**Problem**: 404 on refresh
- **Solution**: Already handled by Vercel rewrites in `vercel.json`

---

## 🔐 Security Checklist

- [ ] Use strong `JWT_SECRET` (32+ random characters)
- [ ] Use SSL/HTTPS (automatically provided by Vercel & Render)
- [ ] Database has SSL enabled
- [ ] Environment variables are set (not hardcoded)
- [ ] CORS is properly configured

---

## 📚 Useful Commands

### Local Development
```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

### Deployment
```bash
# Frontend (Vercel CLI)
cd frontend
vercel --prod
```

---

## 🎉 You're Done!

Your application should now be live at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`

Happy deploying! 🚀

