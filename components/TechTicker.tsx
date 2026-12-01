"use client";

import { TECH_TICKER } from "@/lib/data";

export default function TechTicker() {
  const items = [...TECH_TICKER, ...TECH_TICKER];
  return (
    <section
      aria-label="Technologies"
      className="relative overflow-hidden border-y border-zinc-200/80 bg-white/50 py-4 dark:border-white/10 dark:bg-white/5"
    >
      <div className="animate-marquee flex w-max items-center gap-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] hover:[animation-play-state:paused]">
        {items.map((tech, i) => (
          <span
            key={i}
            aria-hidden={i >= TECH_TICKER.length}
            className="flex items-center gap-8 text-sm font-semibold tracking-wide whitespace-nowrap text-zinc-500 dark:text-zinc-400"
          >
            {tech}
            <span aria-hidden="true" className="text-violet-500">
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
