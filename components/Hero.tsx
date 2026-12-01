"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView } from "framer-motion";
import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE, STATS } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const target = parseInt(value, 10);
    if (Number.isNaN(target)) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
      aria-label="Introduction"
    >
      {/* Gradient orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[120px] dark:bg-violet-600/25" />
        <div className="absolute top-40 -left-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-[100px] dark:bg-cyan-500/15" />
        <div className="absolute top-64 -right-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-[100px] dark:bg-fuchsia-500/15" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          {/* Photo with spinning gradient ring */}
          <motion.div
            variants={item}
            className="relative mx-auto mb-8 h-44 w-44 sm:h-52 sm:w-52"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-violet-500/30 blur-2xl dark:bg-violet-600/30"
            />
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#ec4899,#22d3ee,#8b5cf6)]"
            />
            <div className="absolute inset-[5px] overflow-hidden rounded-full border-4 border-white bg-white shadow-2xl dark:border-zinc-900 dark:bg-zinc-900">
              <Image
                src={PROFILE.photo}
                alt="Shruti Yadav"
                width={320}
                height={320}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </motion.div>

          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-600 dark:text-violet-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for full-time roles — immediate joining
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-5xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
              Shruti Yadav
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 text-xl font-semibold text-zinc-700 sm:text-2xl dark:text-zinc-200"
          >
            Full Stack Developer | Software Engineer | AI/ML Engineer
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
          >
            I build fast, reliable web products and intelligent systems — from
            drag-and-drop Kanban boards to face-recognition attendance and
            multi-agent research tools.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" /> India
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>B.Tech ECE, IIIT Kota · 2023–2027</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>CGPA 7.85/10</span>
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-violet-600/30 transition hover:-translate-y-0.5 hover:bg-violet-500 sm:w-auto"
            >
              View Projects <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeFullStack}
              download="Shruti_Yadav_Resume_FullStack.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-7 py-3.5 text-base font-semibold text-zinc-800 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white sm:w-auto dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-7 py-3.5 text-base font-semibold text-zinc-800 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white sm:w-auto dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shruti Yadav on GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition hover:-translate-y-0.5 hover:border-violet-500 hover:text-violet-600 dark:border-white/15 dark:text-zinc-300 dark:hover:text-violet-400"
            >
              <GithubIcon className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shruti Yadav on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition hover:-translate-y-0.5 hover:border-violet-500 hover:text-violet-600 dark:border-white/15 dark:text-zinc-300 dark:hover:text-violet-400"
            >
              <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Shruti Yadav"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition hover:-translate-y-0.5 hover:border-violet-500 hover:text-violet-600 dark:border-white/15 dark:text-zinc-300 dark:hover:text-violet-400"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Animated stats row (count-up on view) */}
        <motion.dl
          variants={item}
          className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white/60 px-4 py-5 text-center shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <dt className="order-2 mt-1 block text-xs font-medium text-zinc-500 sm:text-sm dark:text-zinc-400">
                {stat.label}
              </dt>
              <dd className="order-1 text-2xl font-extrabold text-zinc-900 sm:text-3xl dark:text-white">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
