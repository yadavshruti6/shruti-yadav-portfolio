# Portfolio Verification Report — Shruti Yadav

**Verified:** 1 December 2026, ~17:30–17:55 IST
**GitHub user:** [yadavshruti6](https://github.com/yadavshruti6) (30 public repos)
**Rule followed:** every stack item below is traced to a source file in the repo. Nothing was guessed or invented. Where a live value could not be fetched, it is marked as such.

---

## 1. Project stacks (verified from code)

### 1.1 Trelloban-kanban-app — Trello-style Kanban board
- **Repo:** https://github.com/yadavshruti6/Trelloban-kanban-app (monorepo, npm workspaces `apps/*`)
- **Live demo:** https://clinquant-starship-7b9d1d.netlify.app (README: Netlify frontend + Render backend API)
- **Frontend** — `apps/web/package.json`: Next.js **14.2.30**, React **18.3.1**, TypeScript **5.5.4**, Tailwind CSS **3.4.10**, Zustand **4.5.5**, @dnd-kit/core **6.1.0** + sortable **8.0.0**, framer-motion **11.11.17**, lucide-react **0.446.0**
- **Backend** — `apps/api/package.json`: Express **4.21.0**, Prisma **5.19.1** (`@prisma/client` 5.19.1), Zod **3.23.8**, helmet **8.0.0**, cors, dotenv, morgan; dev: tsx, supertest **7.0.0**
- **Database** — `apps/api/prisma/schema.prisma`: `datasource db { provider = "mysql" }` (MySQL via Prisma; models Board/List/Label/Member/Activity)
- **Tests:** `apps/api/test/api.test.ts` exists (`npm test` → `tsx --test test/api.test.ts`)

### 1.2 Smart-Attendance-AI — face-recognition attendance system
- **Repo:** https://github.com/yadavshruti6/Smart-Attendance-AI
- **Deployment status:** **NOT deployed, by design.** README states: "Working locally — not deployed by design. … face-recognition data of real students must not sit on a public server." No live demo exists or is planned.
- **Client** — `student-attendance-system/client/package.json`: React **18.2.0**, Vite **5.0.8**, Tailwind CSS **3.3.6**, axios **1.6.2**, recharts **3.2.1**, react-router-dom **6.21.0**, react-hot-toast, lucide-react
- **Server** — `student-attendance-system/server/package.json`: Express **4.18.2**, Mongoose **8.0.3** (MongoDB), jsonwebtoken **9.0.2**, bcryptjs **2.4.3**, multer, express-validator, csv-writer, uuid
- **Python face service** — `student-attendance-system/server/python/requirements.txt` + `api_server.py` (imports verified): Flask, OpenCV (`opencv-python` ≥4.8, `cv2` used), PyTorch (`torch` ≥2.0), **InsightFace** ≥0.7 (`models/insightface_model.py`, `load_model`), onnxruntime ≥1.15, PyMongo ≥4.0
- **Tests:** `student-attendance-system/server/test/api.test.js` and `test/services.test.js` both exist (HTTP 200)

### 1.3 AgriSense-AI — AI precision-agriculture platform
- **Repo:** https://github.com/yadavshruti6/AgriSense-AI
- **Status (README, current): "Working locally — deployment pending. … no live deployment yet"** (blocked on a TiDB sign-in and a weather API key). Verified from the repo only; a separate agent is repairing it — nothing was modified here.
- **Backend** — `requirements.txt` (pinned): Flask **3.1.1**, Flask-CORS 5.0.1, Flask-Bcrypt 1.0.1, Flask-JWT-Extended 4.6.0, mysql-connector-python 9.2.0, scikit-learn **1.6.1**, pandas 2.2.3, numpy 2.1.3, joblib 1.4.2, matplotlib 3.10.0, gunicorn 23.0.0, openpyxl 3.1.5
- **ML models** — `model/` contains 10 trained `.pkl` files: crop_recommendation, disease, farm_efficiency, fertilizer, heat_stress, irrigation, irrigation_time, rain_impact, soil_health, yield (+ label_encoders). README: all are **RandomForest (9 classifiers + 1 regressor)**; `training/` has one training script per model.
- **Dashboard** — `dashboard/package.json`: React **19.0.1**, Vite **6.2.3**, Tailwind CSS **4.1.14**, lucide-react 0.546.0, TypeScript ~5.8.2
- **Hardware** — `esp32/` contains PlatformIO firmware (`platformio.ini`, `src/`) reading soil/weather sensors
- **Other:** MySQL 8.0, JWT auth (24 h expiry, bcrypt, admin/user roles), OpenWeatherMap integration, CSV/Excel export

### 1.4 NexusHire — recruitment operations platform (ATS prototype)
- **Repo:** https://github.com/yadavshruti6/NexusHire (exact name confirmed via repo list)
- **Live demo (README):** https://nexus-hire-tawny.vercel.app
- **Stack** — `package.json` + `src/lib/db.ts` + README: React **19.1.1**, TypeScript **~5.8.3**, Vite **7.1.6**, Tailwind CSS **4.1.13**, **Dexie 4.2.0 (IndexedDB)** — confirmed in code: `src/lib/db.ts` does `import Dexie, { type EntityTable } from "dexie"` with tables `jobs`, `candidates`, `assessments`, `timeline`; Radix UI / shadcn components, react-router-dom **7.9.1**, react-hook-form 7.63.0 + Zod **4.1.11**, Recharts 2.15.4, MSW **2.11.3** (mock API), date-fns 4.1.0, Sonner, lucide-react 0.544.0, @hello-pangea/dnd 18.0.1
- **Note:** runs entirely on mocked/seeded data by default; local-first (Dexie/IndexedDB persistence, data survives reloads)

### 1.5 rag-doc-intelligence — RAG PDF Q&A
- **Repo:** https://github.com/yadavshruti6/rag-doc-intelligence
- **Live demo:** https://rag-doc-intelligence-of7e.onrender.com
- **Stack** — `requirements.txt`: FastAPI **0.115.6**, uvicorn[standard] 0.34.0, pypdf 5.4.0, scikit-learn **1.6.0**, numpy 2.2.1, python-multipart; pytest 8.3.4 + httpx (dev/test)
- **Retrieval:** scikit-learn **TF-IDF + cosine similarity**, in-memory (explicitly no torch / sentence-transformers / FAISS / Chroma — see requirements.txt header comment)
- **Answers:** extractive by default (quotes best chunk with page citation); optional Gemini generation via `app/gemini.py` only when `GOOGLE_API_KEY` is set, with fallback to extractive (README)
- **Tests:** `tests/` (test_api, test_chunking, test_retrieval) — **21 passed, 0 failed** (TEST-REPORT.md, 1 Dec 2026)

### 1.6 multi-agent-research-assistant — LangGraph research agents
- **Repo:** https://github.com/yadavshruti6/multi-agent-research-assistant
- **Live demo:** https://multi-agent-research-assistant-t9yn.onrender.com
- **Stack** — `requirements.txt`: FastAPI **0.165.0**, uvicorn[standard] 0.55.0, pydantic 2.14.4, **LangGraph 1.2.24**, duckduckgo-search 8.1.1, requests 2.34.2, python-dotenv
- **Agents:** Planner, Researcher, Summarizer, Critic orchestrated with LangGraph; free DuckDuckGo + Wikipedia search; deterministic summarisation; optional Gemini LLM node (`app.py` docstring + FastAPI description verified)
- **Tests:** **35 passed, 0 failed** (TEST-REPORT.md, 1 Dec 2026, Python 3.12, no LLM key → deterministic mode)

### 1.7 churnguard-ml-platform — churn prediction (ML platform)
- **Repo:** https://github.com/yadavshruti6/churnguard-ml-platform
- **Live demo:** https://churnguard-ml-platform.onrender.com
- **Stack** — `requirements.txt`: FastAPI **0.165.0**, uvicorn 0.55.0, scikit-learn **1.9.1**, pandas 3.1.1, numpy 2.5.5, joblib 1.6.0, pydantic 2.14.4, python-multipart; pytest 9.2.0, httpx
- **Model** — `train.py` + `model/metrics.json` (committed, measured): **GradientBoostingClassifier** (beat RandomForest on F1), trained on the public **IBM Telco Customer Churn dataset (7,043 rows)**; test n=1,409, train n=5,634; **accuracy 0.8062, precision 0.6735, recall 0.5241, F1 0.5895, ROC AUC 0.8433**; SQLite store; single-page UI served by the same FastAPI service

---

## 2. Coding-profile stats (live, 1 Dec 2026)

| Platform | Claim | Live value (1 Dec 2026) | Verdict | Source |
|---|---|---|---|---|
| LeetCode | 887 solved (337 E / 425 M / 125 H) | **887 (337 Easy / 425 Medium / 125 Hard)**, 1,553 submissions | ✅ Confirmed | GraphQL `matchedUser.submitStatsGlobal` |
| LeetCode | Contest rating 1,455 | **1,454.57** | ✅ Confirmed (≈1,455) | GraphQL `userContestRanking.rating` |
| LeetCode | Top 60.58% in contests | **60.58%** | ✅ Confirmed | GraphQL `userContestRanking.topPercentage` |
| LeetCode | Global ranking 537,914 | **537,914** | ✅ Confirmed | GraphQL `userContestRanking.globalRanking` |
| LeetCode | 10 contests attended | **10** | ✅ Confirmed | GraphQL `attendedContestsCount` |
| LeetCode | Profile ranking 52,602 | **52,714** | ⚠️ Changed slightly since 28 Nov | GraphQL `profile.ranking` |
| LeetCode | 17 badges | **17** — 365 Days Badge; 200/100/50 Days 2026; 100/50 Days 2025; LeetCoding Challenge Jan–Sep 2026, Nov–Dec 2025 | ✅ Confirmed | GraphQL `badges` |
| LeetCode | Max consecutive streak 44 days | **44** (computed from submission calendar) | ✅ Confirmed | GraphQL `userCalendar.submissionCalendar` |
| LeetCode | NO live streak | **Current streak 0**; last submission **16 Nov 2026** (15 days ago) | ✅ Confirmed | submission calendar |
| LeetCode | Total active days 313 | **310** (API field `totalActiveDays`; 310 active days in last-365d window) | ⚠️ Corrected: 310, not 313 | GraphQL `userCalendar` |
| LeetCode | Acceptance 82.04% | **Not retrievable** — public GraphQL exposes no acceptance-rate field | ❓ Unverified today (keep known value, do not present as live-verified) | — |
| LeetCode | Reputation / star rating | Reputation **0**, star rating **3.0** | ℹ️ Extra live data | GraphQL `profile` |
| CodeChef | 1 star, 54 solved | **54 solved confirmed** ("Problems Solved: 54" in live page HTML). Latest rated-contest rating **729** (Starters 222, 21 Jan 2026); prior: 769 (Starters 217, 17 Dec 2025), 670 (Starters 190, 11 Jun 2025). Star glyph is React-rendered and not extractable from static HTML; **729 is in the 1★ band (<1400)**, consistent with 1 star | ✅ 54 solved confirmed; 1★ band-consistent (not directly scraped) | `curl https://www.codechef.com/users/yadavshruti` (HTTP 200) |
| Codeforces | Profile exists? | **Yes — confirmed via official API.** Handle `Shzuty`, **rating 720, rank newbie, maxRating 720**, registered 25 Jun 2024 | ✅ Exists; rating 720 / newbie (do not claim more) | `https://codeforces.com/api/user.info?handles=Shzuty` (status OK). Note: direct profile-page curl returned HTTP 000 (connection), API is the authority here |
| HackerRank | Profile exists; C++ and React badges known | **Profile exists** (HTTP 200, 559 KB). Badge titles **"CPP" and "React"** visible in page markup; gold and bronze badge tiers present (per-badge tier mapping not resolvable from static HTML) | ✅ Exists; CPP + React badges confirmed | `curl https://www.hackerrank.com/profile/yadavshruti` (HTTP 200) |

**Profiles:** LeetCode https://leetcode.com/u/shrutiyadav7533gmaicom/ · CodeChef https://www.codechef.com/users/yadavshruti · Codeforces https://codeforces.com/profile/Shzuty · HackerRank https://www.hackerrank.com/profile/yadavshruti

---

## 3. Screenshots (real, 1280×800, Playwright Chromium)

Saved to `~/workspace/portfolio-shruti-yadav/public/screenshots/`. All four loaded live and were captured on 1 Dec 2026 ~17:48–17:49 IST. Two were visually inspected and show real working app UIs (not error/blank pages).

| File | Demo URL | Status | Evidence |
|---|---|---|---|
| `trelloban.png` (654 KB) | https://clinquant-starship-7b9d1d.netlify.app | ✅ Captured, 1st attempt | Page title "Trelloban \| Kanban Workspace"; visually verified — welcome modal, "Create your first board", seeded "Product Roadmap" board (3 lists) |
| `rag-doc-intelligence.png` (72 KB) | https://rag-doc-intelligence-of7e.onrender.com | ✅ Captured, 1st attempt | Page title "RAG Document Intelligence — Ask your PDF"; curl pre-check HTTP 200 in 12.4 s (cold start) |
| `multi-agent-research-assistant.png` (99 KB) | https://multi-agent-research-assistant-t9yn.onrender.com | ✅ Captured, 1st attempt | Page title "Multi-Agent Research Assistant"; curl pre-check HTTP 200 in 23.1 s (cold start) |
| `churnguard-ml-platform.png` (122 KB) | https://churnguard-ml-platform.onrender.com | ✅ Captured, 1st attempt | Page title "ChurnGuard ML Platform — Customer Churn Prediction"; visually verified — dashboard with prediction form and model metrics (accuracy 0.8062, F1 0.5895, ROC AUC 0.8433) matching `model/metrics.json`; curl pre-check HTTP 200 in 48.6 s (cold start) |

**Screenshot method note:** headless Chromium in this sandbox cannot use the egress proxy directly (Chromium rejects credentials in `--proxy-server` → `ERR_NO_SUPPORTED_PROXIES`; unauthenticated proxy use → `ERR_TUNNEL_CONNECTION_FAILED`). Screenshots were captured through a temporary localhost CONNECT relay (`127.0.0.1:18080`, `/tmp/relay.py`) that forwards to the sandbox egress proxy with pre-emptive auth. The relay was stopped after capture. No stock/fake images were used; nothing was skipped.

---

## 4. All public repos (30) + other valuable ones

Full list from `https://api.github.com/users/yadavshruti6/repos?per_page=100` (1 Dec 2026): AgriSense-AI, AnalyticsDashboard, BoloFasal, ChurnGuard, churnguard-ml-platform, Darwix-AI---AI-Engineer-Assessment, edxso-signal-stack, harbor-rl-canary-yadavshruti6, Launchify-landing-page, Leetcode, loan-management-system, multi-agent-research-assistant, MultiAgentAI, My_Portfolio, NexusHire, rag-doc-intelligence, Real-api-client, Realtime-audio-stream, remote-data-processing-pipeline, reviewpilot, rodic-grievance-redressal, rsvr-ticket-dashboard, Smart-Attendance-AI, Smart-user-registration, SmartSchoolLocator, Solar-system-simulation, Student-IQ-AI-Agent, Trelloban-kanban-app, Women-Skill-to-Income, yadavshruti6 (profile README).

### Worth showcasing (real code, README, tests or live demo)
- **reviewpilot** — TypeScript/Next.js multi-agent AI code review for GitHub PRs (Security, Correctness, Performance, Quality agents; AST + pattern rules, 0–100 scoring). Deps verified (`package.json`): Next.js, React, @babel/parser, Prisma, JWT, bcryptjs, zod; `vitest` test script. Showcase-worthy.
- **ChurnGuard** (full-stack MERN variant, distinct from `churnguard-ml-platform`) — README-verified: React 19 + Vite + Tailwind frontend, Express backend, FastAPI ML service (GradientBoosting), CSV import, revenue-at-risk dashboard, retention playbooks. Showcase-worthy.
- **rodic-grievance-redressal** — contractor grievance portal; React frontend + Node backend + PostgreSQL, `docker-compose.yml`, `render.yaml`. Showcase-worthy (case-study project).
- **Student-IQ-AI-Agent** — Next.js + TypeScript AI study assistant (revision notes, quizzes, study plans via LLM). Deps verified: Next.js, React, Tambo AI SDK (`@tambo-ai/react`), TipTap, framer-motion, recharts. Showcase-worthy.
- **BoloFasal** — voice-first crop advisor (Hindi/Hinglish/English), Wispr Flow Hackathon Round 2 solo entry, built on AgriSense-AI. **Live demo:** https://yadavshruti6.github.io/BoloFasal/. Showcase-worthy.
- **AnalyticsDashboard** — Next.js + Tailwind + Recharts responsive analytics dashboard (metric cards, line/bar/pie charts). Showcase-worthy as a smaller project.
- **loan-management-system** — full-stack loan system: Next.js + Node.js + Express + MongoDB + TypeScript + JWT auth. Showcase-worthy as a smaller project.
- **My_Portfolio** — her existing portfolio (React, Tailwind CSS, Framer Motion). Reference only.
- **Leetcode** — 131 C++ DSA solutions in-repo. Supporting evidence for the LeetCode stats.
- **edxso-signal-stack** — real JavaScript project with README (assignment build). Secondary.
- **MultiAgentAI** — Python multi-agent email/JSON/document classification system. Secondary.
- **remote-data-processing-pipeline** — Express.js + Docker event-driven data pipeline (async ingestion, background processing, rate limiting). Secondary.

### Skip (junk / assessment / toy)
Darwix-AI---AI-Engineer-Assessment (assessment repo), harbor-rl-canary-yadavshruti6 (take-home task), rsvr-ticket-dashboard (internship assessment), Real-api-client, Smart-user-registration, SmartSchoolLocator (small demos), Solar-system-simulation (Three.js toy), Realtime-audio-stream, Women-Skill-to-Income (prototype), Launchify-landing-page (landing page only), yadavshruti6 (profile README).

### Caveats
- GitHub's unauthenticated API rate limit (60/hr) was hit mid-task while listing candidate repos; remaining candidate checks were done via `raw.githubusercontent.com` file-existence/content checks instead.
- Smart-Attendance-AI and AgriSense-AI have **no live demo** — do not link a demo for them. NexusHire's live demo URL comes from its README (https://nexus-hire-tawny.vercel.app) and was not screenshot-tested (not in scope).
