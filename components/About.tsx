import { GraduationCap, MapPin, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { PROFILE } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24" aria-label="About">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineer who ships real products"
          subtitle="A final-year B.Tech student who learns by building — and keeps building until it works in production."
        />
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-3xl border border-zinc-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                Hello — I&apos;m Shruti Yadav
              </h3>
              <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">
                I&apos;m a B.Tech student in Electronics &amp; Communication
                Engineering at IIIT Kota (2023–2027), graduating in May 2027
                with a CGPA of 7.85/10. My focus is full-stack software
                engineering — React and Next.js on the frontend, Node.js,
                Express and Flask on the backend — with a growing specialism
                in applied AI/ML: face recognition, retrieval, and
                multi-agent systems.
              </p>
              <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">
                I&apos;ve interned as a frontend developer at TickYourList and
                as a Flask web developer at Edusaint, and I&apos;ve shipped
                seven featured projects — from a drag-and-drop Kanban app to a
                churn prediction platform running a real trained model — plus
                three more in the portfolio below. I&apos;m available to join
                full-time immediately.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Full-Stack Development", "REST APIs", "Applied AI/ML", "Problem Solving"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-violet-500/10 px-3 py-1.5 text-sm font-medium text-violet-700 dark:text-violet-300"
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <div className="flex items-start gap-4 rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <GraduationCap className="mt-0.5 h-6 w-6 shrink-0 text-violet-500" aria-hidden="true" />
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">Education</h4>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    B.Tech, ECE — IIIT Kota, 2023–2027 · CGPA 7.85/10
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-violet-500" aria-hidden="true" />
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">Location</h4>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    India — open to remote, hybrid and on-site roles across India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <Mail className="mt-0.5 h-6 w-6 shrink-0 text-violet-500" aria-hidden="true" />
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">Get in touch</h4>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <a href={`mailto:${PROFILE.email}`} className="break-all text-violet-600 hover:underline dark:text-violet-400">
                      {PROFILE.email}
                    </a>
                  </p>
                  <p className="mt-3 flex gap-3">
                    <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-zinc-500 transition hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400">
                      <GithubIcon className="h-5 w-5" aria-hidden="true" />
                    </a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-zinc-500 transition hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400">
                      <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
