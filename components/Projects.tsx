"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  ImageOff,
  Wrench,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { PROJECTS, MORE_PROJECTS, type ProjectCategory } from "@/lib/data";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "AI-ML",
];

function StatusBadge({ project }: { project: (typeof PROJECTS)[number] }) {
  if (project.status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        Live
      </span>
    );
  }
  if (project.status === "in-progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
        <Wrench className="h-3 w-3" aria-hidden="true" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-500/15 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
      Not deployed by design
    </span>
  );
}

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const hasScreenshot = Boolean(project.screenshot);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/70 shadow-sm backdrop-blur transition hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
      {/* Visual: real screenshot only — otherwise an honest link card, never a fake image */}
      {hasScreenshot ? (
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={project.screenshot as string}
            alt={`Screenshot of the ${project.title} project`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-cyan-400/15 px-6 text-center dark:from-violet-600/20 dark:via-fuchsia-600/10 dark:to-cyan-500/10">
          <ImageOff className="h-7 w-7 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {project.status === "not-deployed"
              ? "No screenshot — this project is not deployed by design."
              : project.status === "in-progress"
                ? "No screenshot yet — this project is still in progress."
                : "No screenshot available for this project."}
          </p>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-400">
              {project.tagline}
            </p>
          </div>
          <StatusBadge project={project} />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {project.description}
        </p>

        {project.statusNote ? (
          <p className="mt-3 rounded-xl bg-amber-500/10 px-3 py-2 text-xs leading-relaxed font-medium text-amber-700 dark:text-amber-300">
            {project.statusNote}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.ul
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 list-disc space-y-1.5 overflow-hidden pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
            >
              {project.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 rounded-full border border-zinc-300 px-3.5 py-2 text-sm font-semibold text-zinc-700 transition hover:border-violet-500 hover:text-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:text-zinc-200 dark:hover:text-violet-300"
          >
            {expanded ? "Show less" : "Details"}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          ) : null}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live demo of ${project.title}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24" aria-label="Projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="Seven featured projects, plus three more below — from full-stack products to applied AI/ML, each one labelled honestly about what it is and whether it's live."
        />

        <Reveal>
          <div
            className="mb-10 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                  filter === f
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
                    : "border border-zinc-200 bg-white/70 text-zinc-700 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-violet-300"
                }`}
              >
                {f === "AI-ML" ? "AI / ML" : f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 ? (
          <p className="mt-8 text-center text-zinc-500 dark:text-zinc-400">
            No projects in this category yet.
          </p>
        ) : null}

        {/* More projects — smaller verified repos, compact cards */}
        <div className="mt-16">
          <Reveal className="mb-8 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
              More projects
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Three more verified repos from the same codebase — smaller in
              scope, same standard of honesty.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {MORE_PROJECTS.map((project, i) => (
              <Reveal key={project.title} delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/70 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
                  {project.screenshot ? (
                    <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                      <Image
                        src={project.screenshot}
                        alt={`Screenshot of the ${project.title} project`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-6">
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {project.title}
                  </h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <GithubIcon className="h-4 w-4" aria-hidden="true" /> GitHub
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open the live demo of ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live Demo
                      </a>
                    ) : null}
                  </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
