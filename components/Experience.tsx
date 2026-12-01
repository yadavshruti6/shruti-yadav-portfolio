import { Briefcase, CalendarDays } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-24" aria-label="Experience">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships"
          subtitle="Two internships, two sides of the stack — frontend product work and backend API work."
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-400 sm:left-1/2"
          />
          <ol className="space-y-10">
            {EXPERIENCE.map((job, i) => (
              <li key={job.company} className="relative sm:grid sm:grid-cols-2 sm:gap-12">
                <Reveal
                  delay={i * 0.1}
                  className={`pl-14 sm:pl-0 ${
                    i % 2 === 0 ? "sm:col-start-1 sm:text-right" : "sm:col-start-2"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-violet-600 text-white shadow-lg sm:left-1/2 dark:border-zinc-950"
                  >
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <article className="rounded-3xl border border-zinc-200/80 bg-white/70 p-6 text-left shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg sm:p-7 dark:border-white/10 dark:bg-white/5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {job.period}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-zinc-900 dark:text-white">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-violet-600 dark:text-violet-400">
                      {job.company}
                    </p>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
