# 🚀 Quick Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (free)
- Render or Railway account (free)
- Database provider (Neon/Supabase - free)

---

## ⚡ Fast Track (5 Steps)

### 1️⃣ Set Up Database (5 minutes)
1. Go to [neon.tech](https://neon.tech) and create account
2. Create new project
3. Copy connection string
4. Run this SQL in the SQL Editor:
   ```sql
   CREATE TABLE users (
       id SERIAL PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       email VARCHAR(255) UNIQUE NOT NULL,
       password_hash VARCHAR(255) NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

### 2️⃣ Deploy Backend to Render (10 minutes)
1. Go to [render.com](https://render.com)
2. **New +** → **Web Service**
3. Connect GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build**: `npm install`
   - **Start**: `npm start`
5. Add Environment Variables:
   ```
   PORT=10000
   DB_USER=(from Neon)
   DB_HOST=(from Neon)
   DB_NAME=(from Neon)
   DB_PASS=(from Neon)
   DB_PORT=5432
   JWT_SECRET=your_random_secret_key_32_chars_min
   FRONTEND_URL=(we'll update after Vercel)
   NODE_ENV=production
   ```
6. Deploy and copy backend URL

### 3️⃣ Deploy Frontend to Vercel (5 minutes)

**Option A: Via GitHub (Easiest)**
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. **Add New Project**
4. Import your repo
5. Settings:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
6. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```
7. Deploy

**Option B: Via CLI**
```bash
cd frontend
npm install -g vercel
vercel login
vercel
# Follow prompts, add VITE_API_URL when asked
```

### 4️⃣ Update CORS
1. Get your Vercel URL (from deployment)
2. Go to Render → Your Backend → Environment
3. Update `FRONTEND_URL` to your Vercel URL
4. Save (auto-redeploys)

### 5️⃣ Test!
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`
- Test: Sign up, login, create users!

---

## 🔑 Generate JWT Secret
```bash
# On Mac/Linux
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

---

## ⚠️ Important Notes

1. **Render Free Tier**: Backend sleeps after 15 min - first request takes ~30s
2. **Database**: Use connection pooling for production
3. **Environment Variables**: Never commit `.env` files
4. **CORS**: Always update after deployment

---

## 📞 Need Help?

Check `DEPLOYMENT.md` for detailed instructions and troubleshooting!

