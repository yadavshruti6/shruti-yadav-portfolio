import { ArrowUpRight, Code2 } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { CODING_PROFILES } from "@/lib/data";

export default function CodingProfiles() {
  return (
    <section id="coding" className="scroll-mt-20 py-20 sm:py-24" aria-label="Coding profiles">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Competitive programming"
          subtitle="Verified numbers only — click any card to see the live profile."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CODING_PROFILES.map((profile, i) => (
            <Reveal key={profile.platform} delay={i * 0.08} className="h-full">
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Shruti Yadav's ${profile.platform} profile (opens in a new tab)`}
                className="group flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1.5 hover:border-violet-400 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-500/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600/10 text-violet-600 dark:text-violet-400">
                    <Code2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-zinc-400 transition group-hover:text-violet-500"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
                  {profile.platform}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-400">
                  {profile.headline}
                </p>
                {profile.stats.length > 0 ? (
                  <dl className="mt-4 space-y-2 border-t border-zinc-200/70 pt-4 dark:border-white/10">
                    {profile.stats.map((stat) => (
                      <div key={stat.label + stat.value} className="flex items-center justify-between text-sm">
                        <dt className="text-zinc-500 dark:text-zinc-400">{stat.label}</dt>
                        <dd className="font-semibold text-zinc-800 dark:text-zinc-100">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {profile.note ? (
                  <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {profile.note}
                  </p>
                ) : null}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
