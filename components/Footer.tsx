import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { NAV_LINKS, PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/70 py-12 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold text-zinc-900 dark:text-white">
              Shruti<span className="text-violet-500">.dev</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Full Stack Developer · Software Engineer · AI/ML Engineer.
              B.Tech ECE, IIIT Kota — graduating May 2027.
            </p>
            <p className="mt-3 flex items-center justify-center gap-3 md:justify-start">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-zinc-500 transition hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
              >
                <GithubIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-zinc-500 transition hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
              >
                <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Shruti Yadav"
                className="text-zinc-500 transition hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-zinc-600 transition hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:border-violet-500 hover:text-violet-600 dark:border-white/15 dark:text-zinc-200 dark:hover:text-violet-300"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to top
          </a>
        </div>

        <p className="mt-10 border-t border-zinc-200/70 pt-6 text-center text-xs text-zinc-400 dark:border-white/10 dark:text-zinc-500">
          © {new Date().getFullYear()} Shruti Yadav. Built with Next.js, React
          and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
