import { Download, FileText, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { PROFILE } from "@/lib/data";

export default function ResumeSection() {
  return (
    <section id="resume" className="scroll-mt-20 py-20 sm:py-24" aria-label="Resume">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Download my resume"
          subtitle="Two versions — pick the one that fits the role you're hiring for."
        />

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white/70 p-8 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/10 text-violet-600 dark:text-violet-400">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-zinc-900 dark:text-white">
                Full-Stack Resume
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                The original full-stack resume — software engineering roles,
                internships, projects and competitive programming.
              </p>
              <a
                href={PROFILE.resumeFullStack}
                download="Shruti_Yadav_Resume_FullStack.pdf"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white/70 p-8 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-fuchsia-600/10 text-fuchsia-600 dark:text-fuchsia-400">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-zinc-900 dark:text-white">
                AI / ML Resume
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                The AI/ML-focused resume — face recognition, retrieval,
                multi-agent systems and ML projects.
              </p>
              <a
                href={PROFILE.resumeAiMl}
                download="Shruti_Yadav_Resume_AI_ML.pdf"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/25 transition hover:bg-fuchsia-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
