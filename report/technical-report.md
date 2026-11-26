# Technical Report — BitPath: AI-Powered Learning Path Generator for Cynbit

**Applicant:** Advika Tiwari  
**Role:** Full Stack Developer Intern  
**Target Website:** [https://cynbit.in](https://cynbit.in)  
**Target Page Improved:** [https://cynbit.in/bitelevate/paths](https://cynbit.in/bitelevate/paths)  

---

## 1. Executive Summary

During a comprehensive user and developer audit of **cynbit.in**, multiple functional, UX, and SEO gaps were identified across the site. The highest-impact gap was found on **`/bitelevate/paths`**, which supports Cynbit's flagship paid internship program (**BitElevate**, ₹1,499 enrollment). On this page, the primary call-to-action button — **`Generate My Custom Path`** — is completely non-functional (clicking it triggers no modal, API call, or navigation).

To solve this, I designed and built **BitPath**, a full-stack working prototype that replaces the dead static block with an interactive 5-step onboarding quiz, a Node.js/Express REST API, dynamic LLM-powered curriculum generation (via Groq), PostgreSQL persistence, and a personalized **60-day week-by-week roadmap** leading directly to BitElevate enrollment.

---

## 2. Website Audit & Problem Statement

### 2.1 User & Developer Audit Findings on `cynbit.in`
Testing across desktop (`1440×900`) and mobile (`390×844`) viewports revealed:

1. **Dead Primary CTA on `/bitelevate/paths` (Critical Conversion Gap):**
   - Clicking `Generate My Custom Path` performs no action.
   - Furthermore, `/bitelevate` links *"View full 60-day syllabus"* to `/bitelevate/paths`, which instead shows *"Unstructured learning"* with no syllabus preview.
2. **Additional Functional Gaps Observed:**
   - `/case-studies`: Category filter tabs (e.g., *Cloud Strategy*) do not filter the 13 rendered cards.
   - `/blog`: Search input lacks live filtering or an embedded submit trigger; Page 1's *Previous Page* points to `/blog?page=0`.
   - `/services`: Service-block *Inquire* triggers do not open a modal or scroll to a form.
   - Sitewide UX/SEO: `Join Us` header CTA opens a newsletter modal rather than `/careers`; duplicate `| Cynbit Technologies` title suffixes; `og:image` uses `.svg` (unsupported by major social crawlers); mobile sticky bottom bar overlaps the hero CTA.

### 2.2 Why `/bitelevate/paths` Was Chosen
BitElevate is a direct revenue-generating product (₹1,499 instant enrollment via Cashfree). Prospective students who are unsure which of the 6 tracks (*Full Stack SaaS, Python Backend, AI & Vector Intelligence, Frontend Architecture, QA & Automation, UI/UX & Design Systems*) fits their background rely on a personalized recommendation before committing. Fixing this broken funnel directly improves **functionality, user interaction, and enrollment conversion**.

---

## 3. Solution Architecture

BitPath transforms `/bitelevate/paths` into an end-to-end interactive experience:

```
┌──────────────────────────┐      POST /api/generate       ┌──────────────────────────┐
│   React + Vite Frontend  │ ────────────────────────────► │  Node.js + Express API   │
│  (5-Step Quiz & Roadmap) │ ◄──────────────────────────── │ (Validation & Prompting) │
└──────────────────────────┘       Structured JSON         └────────────┬─────────────┘
                                                                        │
                                             ┌──────────────────────────┴──────────────────────────┐
                                             ▼                                                     ▼
                              ┌─────────────────────────────┐                       ┌─────────────────────────────┐
                              │     Groq LLM Inference      │                       │     PostgreSQL Database     │
                              │ (Auto-selected chat model)  │                       │  (generated_paths JSONB)    │
                              └─────────────────────────────┘                       └─────────────────────────────┘
```

### User Flow
1. **5-Step Profiling Quiz:** Captures `skillLevel`, `track`, `hoursPerDay`, `goal`, and optional `technologies`.
2. **AI Curriculum Generation:** Backend constructs a structured prompt tailored to BitElevate's 8-week (60-day) format and enforces strict JSON output.
3. **Interactive 60-Day Roadmap:** Renders a custom title, tagline, KPI strip, unlocked skills, expandable 8-week cards (topics, mini-project, deliverable, free resources), capstone project, and a personalized **Enroll in BitElevate — ₹1,499** CTA.

---

## 4. Technical Stack Choices & Rationale

| Layer | Choice | Rationale |
|---|---|---|
| **Frontend** | React 18 + Vite + Tailwind CSS | Matches Cynbit's React/Tailwind stack; Vite provides fast builds and clean dev proxying; dark teal aesthetic mirrors `cynbit.in`. |
| **Backend** | Node.js + Express (ESM) | Lightweight, non-blocking I/O ideal for proxying LLM requests and serving REST endpoints (`/api/generate`, `/api/paths`, `/health`). |
| **AI Engine** | Groq SDK (`groq-sdk`) | Ultra-low-latency inference; backend dynamically queries `groq.models.list()` to select the best available chat model and strips reasoning/markdown wrappers before JSON parsing. |
| **Database** | PostgreSQL 16 (`pg` + JSONB) | Stores structured user profiles and generated `path_data` JSONB for analytics; gracefully degrades if `DATABASE_URL` is omitted in lightweight local runs. |
| **Containerization** | Docker & Docker Compose | Multi-stage frontend build (`node:20-alpine` → `nginx:alpine`) + backend container + Postgres 16 with healthchecks for reproducible one-command startup (`docker compose up --build`). |

---

## 5. Implementation Highlights

- **Resilient JSON Extraction:** LLM outputs can occasionally include markdown fences or `<think>` blocks. The backend strips reasoning tags and code fences, falling back to regex object extraction before `JSON.parse()`.
- **Dynamic Model Selection:** Instead of hardcoding a single model ID that may be deprecated, `pickModel()` inspects `groq.models.list()`, excludes audio/guard models, and selects from a prioritized list of active chat models.
- **Non-Blocking Persistence:** Database writes in `POST /api/generate` execute asynchronously after response validation so transient DB issues never block the user from receiving their roadmap.
- **Production-Ready Nginx Config:** Frontend Docker image serves static assets with `gzip`, 1-year immutable asset caching, SPA fallback, and `/api/` reverse proxying to the backend container.

---

## 6. Results & Impact

- **Before (`cynbit.in/bitelevate/paths`):** Static decorative terminal UI; clicking `Generate My Custom Path` yields zero feedback.
- **After (BitPath Prototype):**
  - End-to-end working flow from 5-step quiz → live AI-generated 8-week curriculum in ~2–3 seconds.
  - Clear, personalized value proposition tied directly to the ₹1,499 BitElevate enrollment CTA.
  - Containerized and cloud-deployable architecture ready to be embedded directly into Cynbit's Next.js App Router (`/bitelevate/paths`).

---

## 7. Future Improvements

1. **Direct Next.js Integration:** Port the `Quiz` and `PathResult` components into Cynbit's existing Next.js App Router + Prisma + Resend stack so generated paths can be emailed to leads automatically.
2. **PDF / Shareable Link Export:** Persist each generated path with a shareable `/paths/:uuid` URL and one-click PDF export.
3. **Conversion Analytics:** Track quiz drop-off per step and click-through rate on the `Enroll in BitElevate` CTA.
