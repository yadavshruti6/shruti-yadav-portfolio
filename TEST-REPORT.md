# TEST-REPORT — Shruti Yadav Portfolio

**Project:** `~/workspace/portfolio-shruti-yadav/` — Next.js 15.5.29 (App Router) + React 19.1.0 + TypeScript + Tailwind CSS 4 + framer-motion + lucide-react
**Date:** 1 December 2026
**Status: ✅ PASS — `npm run build` succeeds with zero errors and zero warnings.**

## 1. Build

| Check | Result |
|---|---|
| `npm run build` (webpack, no Turbopack) | ✅ Pass, 0 errors, 0 ESLint warnings |
| `npm run dev` (port 3101) | ✅ Pass, HTTP 200, renders content |
| `npm start` production (port 3100) | ✅ Pass, HTTP 200 |
| Routes | `/` (67.9 kB, 171 kB first load), `/_not-found` — both static |
| TypeScript / ESLint | ✅ No type errors, no lint warnings |

Build fixes made along the way:
- `create-next-app` hung on its interactive Turbopack prompt (stdin is not a TTY) — re-ran answering "No"; scripts set to plain `next dev` / `next build` (stable webpack config, no Turbopack).
- Newer `lucide-react` removed brand icons `Github` / `Linkedin` — replaced with inline SVG brand icons in `components/BrandIcons.tsx`.

## 2. Pages & routes (curl, production server)

| URL | Status |
|---|---|
| `/` | 200 (156 kB HTML) |
| `/og.png` | 200 (139,720 B, 1200×630 PNG, generated from the hero design — no stock art) |
| `/screenshots/trelloban.png` | 200 (654,204 B) |
| `/screenshots/rag-doc-intelligence.png` | 200 (71,951 B) |
| `/screenshots/multi-agent-research-assistant.png` | 200 (98,628 B) |
| `/screenshots/churnguard-ml-platform.png` | 200 (121,508 B) |
| `/resume/Shruti_Yadav_Resume_FullStack.pdf` | 200 (125,050 B — byte-identical copy of the original, never edited) |
| `/resume/Shruti_Yadav_Resume_AI_ML.pdf` | 200 (74,704 B — byte-identical copy of the v9 AI/ML resume, never edited) |
| `/favicon.ico` | 200 |

All 7 sections present in the served HTML: `#about`, `#skills`, `#experience`, `#projects`, `#coding`, `#resume`, `#contact`. SEO metadata + Open Graph (`og:image` → `/og.png`, 1200×630) verified in the HTML head.

## 3. Browser tests (Playwright + headless Chromium, localhost only)

Zero console errors and zero failed requests at 390 / 768 / 1280 px on every run. Horizontal overflow = 0 px at all three widths.

| Interaction | Result |
|---|---|
| Project filter — All | 7 featured projects shown |
| Project filter — AI / ML | 5 (Smart Attendance, AgriSense, RAG, Multi-Agent, ChurnGuard) |
| Project filter — Full Stack | 1 (Trelloban) |
| Project filter — Frontend | 1 (NexusHire ATS) |
| Project filter — Backend | 0 + "No projects in this category yet." empty state |
| "More projects" subsection | Always visible, 3 compact cards (BoloFasal, ReviewPilot, Rodic) |
| Expand project details | ✅ ChurnGuard details show accuracy 0.8062 + IBM Telco 7,043 rows; Smart Attendance shows 512-dim embeddings |
| NexusHire live demo link | ✅ `https://nexus-hire-tawny.vercel.app` present, mock-data label kept |
| All 4 screenshots in DOM | ✅ Trelloban, RAG, Multi-Agent, ChurnGuard (`next/image`, optimized) |
| Theme toggle (dark ↔ light) | ✅ Works at all widths; dark is default; preference persists in localStorage |
| Mobile menu (390 px) | ✅ Opens/closes, 15 links, resume download link present |
| Contact form — empty submit | ✅ 3 inline validation errors (name, email, message). A 4th empty `[role="alert"]` match in the test output is Next.js's own `#__next-route-announcer__` (empty, framework-injected) — not a bug. |
| Contact form — valid submit | ✅ Fires `mailto:shrutiyadav7861@gmail.com` with prefilled subject/body; confirmation message shown. (Headless Chromium reports the mailto: navigation as "failed" because no mail client exists — expected, and it proves the mailto fired.) Copy-email button present. |

Screenshots visually inspected (hero + projects at 1280 px, contact at 1280/390 px, light mode): dark glassmorphism theme, gradient headline, stats row, real project screenshots all render correctly.

## 4. External links (curl, from this sandbox)

| Link | Result | Note |
|---|---|---|
| `github.com/yadavshruti6` | 200 | |
| `linkedin.com/in/shruti-yadav-57108a2a3` | 999 | LinkedIn bot-block response, not a dead link |
| Trelloban demo (Netlify) | 200 | |
| NexusHire demo (Vercel) | 200 | |
| RAG demo (Render) | HEAD 405 → GET 200 | FastAPI rejects HEAD; GET verified live |
| Multi-Agent demo (Render) | HEAD 405 → GET 200 | Same as above |
| ChurnGuard demo (Render) | 200 | |
| BoloFasal demo (GitHub Pages) | 200 | |
| LeetCode profile | 403 | LeetCode bot-block on HEAD; profile verified via GraphQL in VERIFICATION.md |

Playwright's in-page HEAD checks for the same links failed with TLS `EPROTO` — a sandbox egress-proxy limitation, not a link problem; curl (above) is the authority here.

## 5. VERIFICATION.md corrections applied (all of them)

- **LeetCode:** 887 (337/425/125), rating 1,455, Top 60.58%, global rank 537,914, 10 contests, **total active days 310** (corrected from 313), profile ranking 52,714, 17 badges, max streak 44, current streak 0 (last submission 16 Nov 2026). Acceptance 82.04% shown as "last-verified value (1 Dec 2026)", not a live fetch.
- **CodeChef:** "1 star, rating 729, 54 solved" (729 from Starters 222, Jan 2026).
- **Codeforces:** link only — no rating/solved shown (coordinator hard rule; the API value found by verification was deliberately not used).
- **HackerRank:** C++ and React badges only, "gold and bronze tiers present" — no invented numbers.
- **Stacks:** exact pinned versions from VERIFICATION.md §1 for all 7 projects (e.g. Trelloban Next.js 14.2.30 / Zustand 4.5.5 / Prisma 5.19.1; RAG FastAPI 0.115.6, 21 tests passed; Multi-Agent LangGraph 1.2.24, 35 tests passed; ChurnGuard scikit-learn 1.9.1, accuracy 0.8062 / precision 0.6735 / recall 0.5241 / F1 0.5895 / ROC-AUC 0.8433, IBM Telco 7,043 rows).
- **Screenshots:** all 4 real 1280×800 PNGs used (Trelloban, RAG, Multi-Agent, ChurnGuard — each visually confirmed to be the real app UI). Smart Attendance, AgriSense and NexusHire use honest link cards (no fake images). NexusHire's card copy was corrected to "No screenshot available for this project."
- **Extra cards:** BoloFasal, ReviewPilot, Rodic Grievance Redressal added as compact "More projects" cards using only VERIFICATION.md §4 facts.
- **AgriSense AI:** unchanged — **IN-PROGRESS**, repo link only, no live demo, no metrics, no claimed outputs. The prediction modules are being rebuilt; the app is not yet live. No AgriSense code was run, cloned, installed or loaded at any point.

## 6. Issues found during testing (all fixed except the noted ones)

1. **Stale-server incident (fixed, process lesson):** after a sandbox reset, an old `next-server` process kept serving a stale build whose CSS hash no longer existed on disk, so the page rendered unstyled (CSS 400) and Playwright clicks failed. Fixed by killing the stale process and starting a fresh server from the current build. Lesson for the coordinator: always `kill` any running `next-server` before `npm start` after a rebuild, and verify the served CSS hash matches `.next/static/css/`.
2. **Dev + prod share `.next` (known Next.js behaviour):** running `next dev` while a production server is up wipes the production build (`required-server-files.json` ENOENT → prod 500s). Never run both at once from the same directory. The workspace is left with a fresh production build; no server is running.
3. **No placeholder content anywhere.** Every stat, stack version and link is traced to the brief or VERIFICATION.md.

## 7. Remaining issues / open items (honest list)

- **No live-browser (user-facing) check:** all testing was headless Chromium on localhost. A real-browser pass (clicking the live demo links, the mailto flow with a real mail client) is still worth doing once deployed.
- **Backend filter is empty by design:** no featured project is Backend-only, so the Backend filter shows the empty state. Acceptable, but if the coordinator wants it populated, a backend-heavy repo (e.g. `remote-data-processing-pipeline`) could be added as a smaller card.
- **NexusHire has no screenshot** (it was not screenshot-tested by the verification agent) — it renders an honest link card with its live demo link.
- **LinkedIn returns 999 and LeetCode 403 to automated HEAD requests** — both links are the verified profile URLs; they open fine in a real browser.
- **OG image URL in metadata** uses `https://shruti-yadav-portfolio.vercel.app` as the assumed deployment domain — update `metadataBase` / OG `url` in `app/layout.tsx` if the real Vercel domain differs.
- **No GitHub push / deploy done** (per instructions — coordinator handles that).
