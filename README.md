# BitPath — AI-Powered Personalized Engineering Path Generator

> A working prototype that fixes the broken **"Generate My Custom Path"** feature on [cynbit.in/bitelevate/paths](https://cynbit.in/bitelevate/paths)

Built for the **Cynbit Full Stack Developer Intern** technical assessment by **Advika Tiwari**.

---

## 🧠 What It Does

BitPath is a standalone web app that lets prospective BitElevate students:

1. Answer a **5-question quiz** (skill level, track, hours/day, goal, interests)
2. Get a **AI-generated personalized 60-day learning path** powered by Google Gemini
3. See a **week-by-week curriculum** with projects, deliverables & resources
4. View their **capstone project** and skill outcomes
5. Click through to **enroll in BitElevate**

## 🐛 Problem It Solves

The `Generate My Custom Path` button on [cynbit.in/bitelevate/paths](https://cynbit.in/bitelevate/paths) is **completely non-functional** — clicking it does nothing. This is a live broken CTA on Cynbit's most revenue-critical page (₹1,499 paid enrollment). BitPath is a production-ready implementation of what that page should do.

---

## 🏗️ Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Frontend     | React 18 + Vite + Tailwind CSS    |
| Backend      | Node.js + Express                 |
| AI           | Groq API (Llama 3 / auto-selected) |
| Database     | PostgreSQL 16 (via Docker volume) |
| Container    | Docker + Docker Compose           |
| Deploy       | Railway (Docker Compose native)   |

---

## 🚀 Quick Start (Docker)

**Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop/)

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/cynbit-bitpath.git
cd cynbit-bitpath

# 2. Configure
cp .env.example .env
# Edit .env and add your GROQ_API_KEY

# 3. Run everything
docker compose up --build

# 4. Open
# Frontend: http://localhost:3000
# API:      http://localhost:5000/health
```

That's it. All three services (frontend, backend, postgres) start together.

---

## 🔑 Environment Variables

| Variable        | Required | Description                                             |
|-----------------|----------|---------------------------------------------------------|
| `GROQ_API_KEY` | ✅ Yes  | Get free at [console.groq.com/keys](https://console.groq.com/keys) |
| `DB_PASSWORD`   | No       | Postgres password (defaults to `bitpath_secret`)        |
| `CORS_ORIGIN`   | No       | Frontend URL (defaults to `http://localhost:3000`)      |

---

## 📁 Project Structure

```
cynbit-bitpath/
├── docker-compose.yml          ← orchestrates all 3 services
├── .env.example                ← copy to .env and fill in keys
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js            ← Express server
│       ├── gemini.js           ← Gemini AI prompt + call
│       ├── routes/
│       │   ├── generate.js     ← POST /api/generate
│       │   └── paths.js        ← GET  /api/paths
│       └── db/
│           ├── connection.js   ← PostgreSQL pool + helpers
│           └── schema.sql      ← table definitions
└── frontend/
    ├── Dockerfile              ← multi-stage: build + nginx
    ├── nginx.conf              ← SPA routing + API proxy
    ├── vite.config.js
    └── src/
        ├── App.jsx             ← state machine (quiz → loading → result)
        ├── components/
        │   ├── Quiz.jsx        ← 5-step quiz flow
        │   ├── PathResult.jsx  ← generated path display
        │   ├── WeekCard.jsx    ← expandable week details
        │   └── EnrollCTA.jsx   ← enrollment button
        └── index.css           ← Tailwind + custom utilities
```

---

## 🌐 API Reference

### `POST /api/generate`

Generates a personalized 60-day learning path.

**Request:**
```json
{
  "skillLevel": "Intermediate",
  "track": "Full Stack SaaS",
  "hoursPerDay": "2-3 hours",
  "goal": "Get placed at a tech company",
  "technologies": "React, Node.js, PostgreSQL"
}
```

**Response:** `{ success: true, path: { title, tagline, weeks: [...], ... } }`

### `GET /api/paths`

Returns the 20 most recently generated paths (metadata only).

### `GET /health`

Health check: `{ status: "ok", service: "BitPath API" }`

---

## 🧪 Development (without Docker)

```bash
# Backend
cd backend
npm install
cp ../.env.example .env  # add GEMINI_API_KEY + DATABASE_URL
npm run dev              # runs on :5000

# Frontend (new terminal)
cd frontend
npm install
npm run dev              # runs on :5173, proxies /api → :5000
```

---

## 📝 Technical Report

See [`report/technical-report.md`](./report/technical-report.md) for the full problem statement, architecture decisions, implementation notes, and results.

---

## 🏆 Improvements Over Current cynbit.in/bitelevate/paths

| Current Site | BitPath |
|---|---|
| `Generate My Custom Path` → does nothing | Fully functional AI path generation |
| Generic "unstructured learning" copy | Personalized 60-day week-by-week syllabus |
| No user input collected | 5-question quiz captures user profile |
| Zero conversion from path page | Direct enrollment CTA with personalized reason |
| Static decorative terminal UI | Live AI-powered dynamic result |

---

Made with ❤️ by Advika Tiwari for Cynbit Technologies
