// All facts here are verified only — never invent, never inflate.
// Sources: Shruti's verified profile, repo package files and READMEs,
// ~/workspace/portfolio-shruti-yadav/VERIFICATION.md (1 Dec 2026),
// and the AgriSense repair report (~/workspace/agrisense-repair/REPAIR-REPORT.md).
// Stack versions below are the exact versions pinned in each repo.

export const PROFILE = {
  name: "Shruti Yadav",
  headline: "Full Stack Developer | Software Engineer | AI/ML Engineer",
  location: "India",
  education: "B.Tech, Electronics & Communication Engineering — IIIT Kota, 2023–2027",
  cgpa: "7.85/10",
  email: "shrutiyadav7861@gmail.com",
  github: "https://github.com/yadavshruti6",
  linkedin: "https://www.linkedin.com/in/shruti-yadav-57108a2a3/",
  leetcode: "https://leetcode.com/u/shrutiyadav7533gmaicom/",
  codechef: "https://www.codechef.com/users/yadavshruti",
  codeforces: "https://codeforces.com/profile/Shzuty",
  hackerrank: "https://www.hackerrank.com/profile/yadavshruti",
  resumeFullStack: "/resume/Shruti_Yadav_Resume_FullStack.pdf",
  resumeAiMl: "/resume/Shruti_Yadav_Resume_AI_ML.pdf",
  photo: "/shruti-photo.jpg",
};

export const STATS = [
  { value: "887", label: "LeetCode problems solved" },
  { value: "2", label: "Internships completed" },
  { value: "10", label: "Projects showcased" },
  { value: "17", label: "LeetCode badges earned" },
];

// Scrolling tech ticker under the hero — verified skills only.
export const TECH_TICKER = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "Python",
  "Flask",
  "FastAPI",
  "Tailwind CSS",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "scikit-learn",
  "LangGraph",
  "Docker",
  "Git",
  "Prisma",
];

export type SkillCategory = {
  name: string;
  icon: string; // lucide icon key used in Skills.tsx
  skills: { name: string; level: number }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    icon: "Code2",
    skills: [
      { name: "C++", level: 92 },
      { name: "Python", level: 88 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 86 },
      { name: "Java", level: 78 },
    ],
  },
  {
    name: "Frontend",
    icon: "LayoutDashboard",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "Redux Toolkit", level: 85 },
      { name: "Redux Saga", level: 82 },
      { name: "Zustand", level: 84 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 92 },
      { name: "Vite", level: 85 },
    ],
  },
  {
    name: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 87 },
      { name: "Flask", level: 84 },
      { name: "REST APIs", level: 90 },
      { name: "JWT Authentication", level: 85 },
    ],
  },
  {
    name: "Databases",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 86 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 84 },
      { name: "Prisma", level: 83 },
      { name: "IndexedDB / Dexie", level: 80 },
    ],
  },
  {
    name: "AI / ML",
    icon: "BrainCircuit",
    skills: [
      { name: "Python (ML)", level: 88 },
      { name: "Face Recognition", level: 85 },
      { name: "InsightFace", level: 84 },
      { name: "Computer Vision", level: 82 },
      { name: "Embeddings & Cosine Similarity", level: 85 },
      { name: "LLM Applications", level: 80 },
      { name: "Multi-Agent Systems", level: 78 },
    ],
  },
  {
    name: "Tools & Deployment",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 80 },
      { name: "Postman", level: 88 },
      { name: "Render", level: 84 },
      { name: "Netlify", level: 86 },
      { name: "Vercel", level: 86 },
    ],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
  tags: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Edusaint",
    role: "Flask Web Developer Intern",
    period: "Oct 2025 – Jan 2026",
    points: [
      "Built backend applications with Flask and MySQL.",
      "Designed and shipped 5+ REST API endpoints.",
      "Made APIs ~30% faster through query optimization and indexing.",
    ],
    tags: ["Flask", "Python", "MySQL", "REST APIs"],
  },
  {
    company: "TickYourList",
    role: "Frontend Developer Intern",
    period: "Jun – Sep 2025",
    points: [
      "Built 10+ React screens for a production-facing product.",
      "State management with Redux Toolkit and Redux Saga, plus API integrations.",
      "Created forms and reusable UI components used across the app.",
    ],
    tags: ["React.js", "Redux Toolkit", "Redux Saga", "REST APIs"],
  },
];

export type ProjectCategory = "Full Stack" | "Backend" | "Frontend" | "AI-ML";

export type Project = {
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  details: string[];
  stack: string[];
  repo?: string;
  live?: string;
  screenshot?: string;
  status?: "live" | "not-deployed" | "in-progress";
  statusNote?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Smart Attendance AI",
    category: "AI-ML",
    tagline: "Face-recognition attendance system",
    description:
      "A face-recognition attendance system with student, teacher and admin workflows — single-face and multi-face recognition in one pass.",
    details: [
      "512-dimensional facial embeddings generated with InsightFace (0.7+).",
      "Cosine-similarity matching against enrolled student embeddings.",
      "Single-face and multi-face recognition modes.",
      "Student, teacher and admin workflows with attendance records.",
      "Face service built on OpenCV and PyTorch; API secured with JWT and bcrypt.",
    ],
    stack: [
      "React 18.2",
      "Vite 5",
      "Express 4.18.2",
      "MongoDB",
      "Mongoose 8",
      "JWT",
      "Flask",
      "OpenCV",
      "PyTorch",
      "InsightFace 0.7+",
    ],
    repo: "https://github.com/yadavshruti6/Smart-Attendance-AI",
    status: "not-deployed",
    statusNote:
      "Not deployed by design — face-recognition data of real students must not sit on a public server.",
  },
  {
    title: "Trelloban",
    category: "Full Stack",
    tagline: "Advanced task & project management with drag-and-drop",
    description:
      "A full-featured Kanban task and project management app with smooth drag-and-drop boards, workspaces and persistent data.",
    details: [
      "Drag-and-drop boards powered by dnd-kit (core 6.1.0, sortable 8.0.0).",
      "Boards, lists, cards, labels and due dates with persistent storage.",
      "Next.js 14.2.30 frontend with an Express 4.21 + Prisma 5.19.1 + MySQL backend.",
      "Global state managed with Zustand 4.5.5; API tests in the repo.",
    ],
    stack: [
      "Next.js 14.2.30",
      "React 18.3.1",
      "TypeScript 5.5.4",
      "Tailwind CSS 3.4.10",
      "Zustand 4.5.5",
      "dnd-kit",
      "Express 4.21",
      "Prisma 5.19.1",
      "MySQL",
    ],
    repo: "https://github.com/yadavshruti6/Trelloban-kanban-app",
    live: "https://clinquant-starship-7b9d1d.netlify.app",
    screenshot: "/screenshots/trelloban.png",
    status: "live",
  },
  {
    title: "AgriSense AI",
    category: "AI-ML",
    tagline: "AI-powered agriculture assistant — in progress",
    description:
      "An AI/ML agriculture application that aims to help farmers with crop, soil, irrigation and yield predictions. The prediction modules are currently being rebuilt, so the app is not yet live.",
    details: [
      "Flask 3.1.1 backend with a React 19 + Vite dashboard.",
      "Prediction modules are being rebuilt — the app is not yet live.",
      "No live demo and no model outputs are claimed until the rebuild is verified.",
    ],
    stack: [
      "Flask 3.1.1",
      "Python",
      "scikit-learn 1.6.1",
      "React 19",
      "Vite 6.2.3",
      "Tailwind CSS 4.1.14",
      "MySQL",
      "JWT",
    ],
    repo: "https://github.com/yadavshruti6/AgriSense-AI",
    status: "in-progress",
    statusNote:
      "In progress — the prediction modules are being rebuilt and the app is not yet live. No demo, no metrics claimed.",
  },
  {
    title: "NexusHire ATS",
    category: "Frontend",
    tagline: "Applicant tracking system prototype",
    description:
      "An applicant tracking system prototype with candidate management and recruitment workflows — a frontend-only build running on mock data.",
    details: [
      "Candidate management: profiles, stages, notes and search.",
      "Recruitment workflows: jobs, pipelines and interview stages.",
      "Local-first persistence with Dexie 4.2.0 over IndexedDB — data survives reloads.",
      "Mock API layer (MSW) with seeded data; Radix/shadcn UI, React Hook Form + Zod, Recharts.",
      "Clearly labelled: mock data, frontend-only — no backend, no real candidates.",
    ],
    stack: [
      "React 19.1.1",
      "TypeScript 5.8.3",
      "Vite 7.1.6",
      "Tailwind CSS 4.1.13",
      "Dexie 4.2.0",
      "IndexedDB",
      "Radix / shadcn",
      "react-router 7.9.1",
      "RHF + Zod",
      "Recharts",
      "MSW",
    ],
    repo: "https://github.com/yadavshruti6/NexusHire",
    live: "https://nexus-hire-tawny.vercel.app",
    screenshot: "/screenshots/nexushire.png",
    status: "live",
    statusNote: "Mock data, frontend-only prototype.",
  },
  {
    title: "RAG Document Intelligence",
    category: "AI-ML",
    tagline: "Extractive Q&A over your documents, with page citations",
    description:
      "Upload documents and ask questions — the app retrieves the relevant passages with TF-IDF and answers extractively, citing the exact page each fact came from.",
    details: [
      "TF-IDF retrieval with cosine similarity (scikit-learn 1.6.0) — no embeddings service needed.",
      "Extractive question answering with page-level citations.",
      "Optional Gemini generation only when a key is set, with fallback to extractive.",
      "21 tests passed, 0 failed.",
    ],
    stack: [
      "FastAPI 0.115.6",
      "Python",
      "TF-IDF",
      "Cosine Similarity",
      "scikit-learn 1.6.0",
      "Extractive Q&A",
    ],
    repo: "https://github.com/yadavshruti6/rag-doc-intelligence",
    live: "https://rag-doc-intelligence-of7e.onrender.com",
    screenshot: "/screenshots/rag-doc-intelligence.png",
    status: "live",
  },
  {
    title: "Multi-Agent Research Assistant",
    category: "AI-ML",
    tagline: "LangGraph agents that research and write structured briefs",
    description:
      "A multi-agent research system where Planner, Researcher, Summarizer and Critic agents collaborate to turn a topic into a structured research brief, with live progress streamed over SSE.",
    details: [
      "LangGraph 1.2.24 StateGraph with Planner, Researcher, Summarizer and Critic agents.",
      "DuckDuckGo and Wikipedia tools for live research.",
      "Structured research briefs as the final output.",
      "Real-time progress streamed via Server-Sent Events.",
      "35 tests passed, 0 failed (deterministic mode, no LLM key).",
    ],
    stack: [
      "FastAPI 0.165.0",
      "LangGraph 1.2.24",
      "Python",
      "duckduckgo-search",
      "Wikipedia",
      "SSE",
    ],
    repo: "https://github.com/yadavshruti6/multi-agent-research-assistant",
    live: "https://multi-agent-research-assistant-t9yn.onrender.com",
    screenshot: "/screenshots/multi-agent-research-assistant.png",
    status: "live",
  },
  {
    title: "ChurnGuard ML Platform",
    category: "AI-ML",
    tagline: "Production churn prediction with a real trained model",
    description:
      "A churn prediction platform built around a real trained GradientBoosting model, with single predictions, CSV batch scoring and a live dashboard.",
    details: [
      "Real GradientBoosting model — accuracy 0.8062, precision 0.6735, recall 0.5241, F1 0.5895, ROC-AUC 0.8433.",
      "Trained on the public IBM Telco Customer Churn dataset (7,043 rows).",
      "FastAPI 0.165.0 backend with SQLite persistence.",
      "Live UI for single predictions and CSV batch scoring.",
    ],
    stack: [
      "FastAPI 0.165.0",
      "Python",
      "scikit-learn 1.9.1",
      "GradientBoosting",
      "SQLite",
      "pandas",
    ],
    repo: "https://github.com/yadavshruti6/churnguard-ml-platform",
    live: "https://churnguard-ml-platform.onrender.com",
    screenshot: "/screenshots/churnguard-ml-platform.png",
    status: "live",
  },
];

// Smaller verified repos — compact cards, only facts from VERIFICATION.md §4.
export type MoreProject = {
  title: string;
  description: string;
  tags: string[];
  repo: string;
  live?: string;
  screenshot?: string;
};

export const MORE_PROJECTS: MoreProject[] = [
  {
    title: "BoloFasal",
    description:
      "Voice-first crop advisor in Hindi, Hinglish and English — a solo entry for the Wispr Flow Hackathon (Round 2), built on AgriSense-AI.",
    tags: ["Voice-first", "Hindi / Hinglish / English", "Wispr Flow Hackathon"],
    repo: "https://github.com/yadavshruti6/BoloFasal",
    live: "https://yadavshruti6.github.io/BoloFasal/",
    screenshot: "/screenshots/bolofasal.png",
  },
  {
    title: "ReviewPilot",
    description:
      "Multi-agent AI code review for GitHub pull requests — Security, Correctness, Performance and Quality agents with AST + pattern rules and 0–100 scoring.",
    tags: ["Next.js", "TypeScript", "Prisma", "JWT", "vitest"],
    repo: "https://github.com/yadavshruti6/reviewpilot",
  },
  {
    title: "Rodic Grievance Redressal",
    description:
      "Contractor grievance portal — a case-study project with a React frontend, Node.js backend and PostgreSQL, containerised with Docker and deployable via Render.",
    tags: ["React", "Node.js", "PostgreSQL", "Docker"],
    repo: "https://github.com/yadavshruti6/rodic-grievance-redressal",
  },
];

export type CodingProfile = {
  platform: string;
  url: string;
  headline: string;
  stats: { label: string; value: string }[];
  note?: string;
};

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: "LeetCode",
    url: PROFILE.leetcode,
    headline: "887 problems solved",
    stats: [
      { label: "Easy", value: "337" },
      { label: "Medium", value: "425" },
      { label: "Hard", value: "125" },
      { label: "Contest rating", value: "1,455" },
      { label: "Top in contests", value: "60.58%" },
      { label: "Global ranking", value: "537,914" },
      { label: "Contests attended", value: "10" },
      { label: "Total active days", value: "310" },
      { label: "Profile ranking", value: "52,714" },
      { label: "Badges", value: "17" },
    ],
    note: "Max consecutive streak 44 days; current streak 0 — last submission 16 Nov 2026. Acceptance 82.04% is the last-verified value (1 Dec 2026). Values verified 1 Dec 2026.",
  },
  {
    platform: "CodeChef",
    url: PROFILE.codechef,
    headline: "1★ rated · 54 problems solved",
    stats: [
      { label: "Rating", value: "729" },
      { label: "Star", value: "1★" },
      { label: "Solved", value: "54" },
    ],
    note: "Rating 729 from Starters 222 (Jan 2026), in the 1-star band. Verified 1 Dec 2026.",
  },
  {
    platform: "Codeforces",
    url: PROFILE.codeforces,
    headline: "Rating 720 · Newbie",
    stats: [
      { label: "Rating", value: "720" },
      { label: "Rank", value: "Newbie" },
      { label: "Max rating", value: "720" },
    ],
    note: "Rating 720 (Newbie) from the official Codeforces API. Verified 1 Dec 2026.",
  },
  {
    platform: "HackerRank",
    url: PROFILE.hackerrank,
    headline: "Verified skill badges",
    stats: [
      { label: "Verified badge", value: "C++" },
      { label: "Verified badge", value: "React" },
    ],
    note: "Gold and bronze badge tiers present. Verified 1 Dec 2026.",
  },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Coding", href: "#coding" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
