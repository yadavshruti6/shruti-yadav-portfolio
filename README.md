# Shruti Yadav — Developer Portfolio

Premium developer portfolio for **Shruti Yadav** — Full Stack Developer, Software Engineer, AI/ML Engineer. B.Tech ECE, IIIT Kota (2023–2027).

Built with **Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + framer-motion + lucide-react**.

## Run it

```bash
npm install
npm run dev      # development server (http://localhost:3000)
npm run build    # production build (webpack; no Turbopack)
npm start        # serve the production build
```

> Do not run `next dev` and `next start` at the same time from this directory — they share `.next/` and the dev server will wipe the production build.

## What's inside

- **Hero** — animated intro, headline, CTAs (View Projects / Download Resume / Contact), animated stats row.
- **About / Skills / Experience / Projects / Coding Profiles / Resume / Contact** — all sections on one page with smooth scroll, sticky nav + mobile menu, dark theme by default with a light/dark toggle.
- **Projects** — 7 featured projects with filters (All / Full Stack / Backend / Frontend / AI-ML), real screenshots where available, versioned tech stacks, GitHub + live demo links, expandable details; plus 3 compact "More projects" cards.
- **Contact form** — client-side validation, then a verified `mailto:` flow (prefilled subject/body to shrutiyadav7861@gmail.com) + copy-email button. It does not claim to send email directly.
- **Resumes** — both PDFs in `public/resume/` (Full-Stack original + AI/ML v9), clearly labelled.
- **SEO** — metadata + Open Graph in `app/layout.tsx`; OG image at `public/og.png` (1200×630, generated from the hero design).

## Facts & honesty rules

Every stat, stack version and link is traced to `VERIFICATION.md` (verified 1 Dec 2026) or the original brief. Nothing is invented:

- **AgriSense AI is IN-PROGRESS** — repo link only, no live demo, no metrics, no claimed outputs. Its prediction modules are being rebuilt.
- **Smart Attendance AI is not deployed by design** (biometric data stays local).
- **NexusHire ATS is mock data, frontend-only** — labelled as such even though it has a live demo.
- **Codeforces is link-only** — no rating or solved count shown, per the coordinator's rule.
- **LeetCode acceptance 82.04%** is the last-verified value (1 Dec 2026), not a live fetch. Current streak is 0; max consecutive streak is 44 days. No live streak is ever claimed.

## Testing

See [`TEST-REPORT.md`](TEST-REPORT.md) — build result, route checks, Playwright browser tests (390/768/1280 px, console errors, filters, form, theme toggle, mobile menu), external-link checks, and the honest list of remaining issues.
