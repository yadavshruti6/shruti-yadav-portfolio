"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  LayoutDashboard,
  Server,
  Wrench,
} from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { SKILL_CATEGORIES } from "@/lib/data";

const ICONS: Record<string, typeof Code2> = {
  Code2,
  LayoutDashboard,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

export default function Skills() {
  const [active, setActive] = useState(0);
  const category = SKILL_CATEGORIES[active];
  const Icon = ICONS[category.icon] ?? Code2;

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-24" aria-label="Skills">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          subtitle="Pick a category to explore the stack — every skill listed is one I have actually used in a project or internship."
        />

        <Reveal>
          <div
            className="mb-8 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Skill categories"
          >
            {SKILL_CATEGORIES.map((cat, i) => {
              const TabIcon = ICONS[cat.icon] ?? Code2;
              const selected = i === active;
              return (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(i)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                    selected
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
                      : "border border-zinc-200 bg-white/70 text-zinc-700 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-violet-300"
                  }`}
                >
                  <TabIcon className="h-4 w-4" aria-hidden="true" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal>
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-3xl rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur sm:p-8 dark:border-white/10 dark:bg-white/5"
            role="tabpanel"
            aria-label={`${category.name} skills`}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600/10 text-violet-600 dark:text-violet-400">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                {category.name}
              </h3>
            </div>
            <ul className="space-y-5">
              {category.skills.map((skill, i) => (
                <li key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-zinc-800 dark:text-zinc-100">
                      {skill.name}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">{skill.level}%</span>
                  </div>
                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10"
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency ${skill.level} percent`}
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.06, ease: "easeOut" }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
