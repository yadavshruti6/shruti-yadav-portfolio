"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { PROFILE } from "@/lib/data";

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (message.trim().length < 10)
      next.message = "Please write a message of at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio contact from ${name.trim()}`,
    );
    const body = encodeURIComponent(
      `Hi Shruti,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-zinc-300 bg-white/80 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:border-white/15 dark:bg-white/5 dark:text-white";

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24" aria-label="Contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="I'm available for full-time roles right now — immediate joining. Send a message and I'll get back to you."
        />

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur sm:p-8 dark:border-white/10 dark:bg-white/5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass}
                  />
                  {errors.name ? (
                    <p id="name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                    Your email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass}
                  />
                  {errors.email ? (
                    <p id="email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Engineer opportunity"
                  className={inputClass}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Shruti, we'd love to talk about a role…"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass} resize-y`}
                />
                {errors.message ? (
                  <p id="message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" /> Send via Email
              </button>

              <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                This form opens your own email app with the message pre-filled
                to {PROFILE.email} — it does not send email directly from this
                site.
              </p>

              {sent ? (
                <p role="status" className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Your email app should have opened with the message ready to
                  send. If it didn&apos;t, use the direct email link instead.
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-3xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
                <h3 className="font-bold text-zinc-900 dark:text-white">Direct links</h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-violet-600 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-violet-300"
                    >
                      <Mail className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
                      <span className="break-all">{PROFILE.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-violet-600 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-violet-300"
                    >
                      <LinkedinIcon className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-violet-600 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-violet-300"
                    >
                      <GithubIcon className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
                      GitHub
                    </a>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-violet-500 hover:text-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/15 dark:text-zinc-200 dark:hover:text-violet-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" /> Email copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" /> Copy email address
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-600/15 via-fuchsia-500/10 to-cyan-400/15 p-6 backdrop-blur dark:border-violet-500/30">
                <h3 className="font-bold text-zinc-900 dark:text-white">
                  Hiring for a full-time role?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  I&apos;m a 2027 graduate, available to join immediately.
                  Full-stack, backend and AI/ML roles — remote, hybrid or
                  on-site across India.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
