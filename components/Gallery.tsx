"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ExternalLink, X } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { MORE_PROJECTS, PROJECTS } from "@/lib/data";

type GalleryItem = {
  src: string;
  title: string;
  caption: string;
  live?: string;
};

// Real screenshots only — every item comes from a project that has one.
// Order: featured projects first (in PROJECTS order), then more projects.
const ITEMS: GalleryItem[] = [
  ...PROJECTS.filter((p) => p.screenshot).map((p) => ({
    src: p.screenshot as string,
    title: p.title,
    caption: p.tagline,
    live: p.live,
  })),
  ...MORE_PROJECTS.filter((p) => p.screenshot).map((p) => ({
    src: p.screenshot as string,
    title: p.title,
    caption: p.description,
    live: p.live,
  })),
];

// Bento spans on the lg 6-column grid, matched to ITEMS order:
// Trelloban (wide) + NexusHire, RAG + Multi-Agent (wide), ChurnGuard + BoloFasal.
const SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setSelected((cur) => {
      if (cur === null) return cur;
      return (cur + dir + ITEMS.length) % ITEMS.length;
    });
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, close, step]);

  const current = selected !== null ? ITEMS[selected] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-20 sm:py-24"
      aria-label="Project gallery"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="A look inside the work"
          subtitle="Real screenshots from the live apps — no mockups, no stock photos. Click any image to see it full-size."
        />

        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {ITEMS.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelected(i)}
                aria-label={`View a larger screenshot of ${item.title}`}
                className={`group relative block overflow-hidden rounded-3xl border border-zinc-200/80 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 sm:col-span-1 dark:border-white/10 ${
                  SPANS[i] ?? "lg:col-span-3"
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                  <Image
                    src={item.src}
                    alt={`Screenshot of ${item.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/40 to-transparent px-5 pt-10 pb-4">
                  <p className="text-base font-bold text-white">{item.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-sm text-zinc-200">
                    {item.caption}
                  </p>
                </div>
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && selected !== null ? (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Screenshot of ${current.title}`}
            onClick={close}
          >
            <motion.figure
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={`Screenshot of ${current.title}`}
                width={1280}
                height={800}
                className="h-auto w-full rounded-2xl bg-zinc-900 shadow-2xl"
              />
              <figcaption className="mt-4 flex items-start justify-between gap-4 text-left">
                <div>
                  <p className="text-lg font-bold text-white">{current.title}</p>
                  <p className="mt-1 text-sm text-zinc-300">{current.caption}</p>
                </div>
                {current.live ? (
                  <a
                    href={current.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" /> Open
                    live
                  </a>
                ) : null}
              </figcaption>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg transition hover:bg-zinc-200"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className="absolute top-1/2 -left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg transition hover:bg-zinc-200"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className="absolute top-1/2 -right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg transition hover:bg-zinc-200"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
