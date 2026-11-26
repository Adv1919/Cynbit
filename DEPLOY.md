# BitPath — Deployment Guide

## 🚀 Deploy in 3 Steps (Browser Only, No Local Installs)

---

### Step 1 — Push to GitHub

1. Go to [github.com/new](https://github.com/new)
2. Name the repo: `cynbit-bitpath` → click **Create repository**
3. On the empty repo page, click **uploading an existing file**
4. Drag the entire `cynbit-bitpath/` folder into the browser upload area
5. Scroll down → **Commit changes**

---

### Step 2 — Deploy Backend to Railway

1. Go to [railway.app](https://railway.app) → **Sign in with GitHub**
2. Click **New Project** → **Deploy from GitHub repo** → select `cynbit-bitpath`
3. Railway creates a service. Click it → **Settings** → set **Root Directory** to `backend`
4. Click **+ New** → **Database** → **PostgreSQL** (Railway provisions it automatically)
5. Go to backend service → **Variables** tab → add:
   - `GROQ_API_KEY` = your key from [console.groq.com/keys](https://console.groq.com/keys)
   - `DATABASE_URL` = click the PostgreSQL service → copy the **DATABASE_URL** value
   - `CORS_ORIGIN` = `https://your-project.vercel.app` ← fill after Vercel deploy
   - `NODE_ENV` = `production`
6. Click **Deploy** → wait ~2 min → copy your Railway URL (e.g. `https://backend-production-xxxx.up.railway.app`)

---

### Step 3 — Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) → **Sign up with GitHub**
2. Click **Add New Project** → select `cynbit-bitpath`
3. Under **Framework Preset** → Vercel should auto-detect **Vite**
4. Set **Root Directory** → `frontend`
5. Under **Environment Variables** add:
   - `VITE_API_URL` = your Railway backend URL from Step 2
6. Click **Deploy** → wait ~1 min → get your live URL 🎉

---

### Update CORS

Go back to Railway → backend service → Variables:
- Update `CORS_ORIGIN` = your Vercel URL (e.g. `https://cynbit-bitpath.vercel.app`)
- Railway redeploys automatically

---

## ✅ You'll Have

- **GitHub repo**: `github.com/YOUR_USERNAME/cynbit-bitpath`
- **Live URL**: `https://cynbit-bitpath.vercel.app`
- **API**: `https://backend-xxxx.railway.app/health`

---

## 🐳 Optional: Run Locally with Docker

If you later install Docker Desktop:

```bash
cp .env.example .env     # fill in GEMINI_API_KEY
docker compose up --build
# → Frontend: http://localhost:3000
# → API:      http://localhost:5000/health
```
