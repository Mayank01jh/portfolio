"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Briefcase, Code2, Mail, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RevealBlock } from "./MotionPrimitives";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [statusMessage, setStatusMessage] = useState<string>(
    "No backend form service is configured. Submitting opens your default mail client."
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    // Honeypot anti-spam check
    if (honeypot.trim().length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMessage("Please include a brief message (at least 10 characters).");
      return;
    }

    if (!siteConfig.emailVerified) {
      setStatusMessage(
        "Placeholder email active (TODO: verify owner email in src/data/site.ts). Draft prepared below."
      );
    } else {
      setStatusMessage("Opening your default mail client with your drafted message.");
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/portrait-table.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/45 via-transparent to-ink/45" />
      </div>

      {/* Left + Right side columns leaving the center portrait completely clear */}
      <div className="relative mx-auto max-w-[1380px] px-6 py-14 lg:py-20">
        <RevealBlock>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex w-full flex-col gap-4 lg:max-w-[380px]">
              <div className="flex flex-col gap-2 rounded-xl border border-surface-elevated/60 bg-surface-elevated/68 p-5 shadow-md backdrop-blur-md">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  06 / Get in Touch
                </span>
                <h2
                  id="contact-heading"
                  className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-ink sm:text-[30px]"
                >
                  Contact
                </h2>
                <p className="text-sm leading-relaxed text-ink">
                  Open to software engineering and AI/ML internship conversations,
                  technical collaboration, and project feedback.
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-surface-elevated/60 bg-surface-elevated/68 p-5 shadow-md backdrop-blur-md">
              {siteConfig.emailVerified ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-ink hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 text-sm text-slate">
                  <Mail className="h-4 w-4 text-slate" aria-hidden="true" />
                  <span>Email: TODO — verify in site config</span>
                </div>
              )}

              {siteConfig.githubVerified ? (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-ink hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
                >
                  <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>GitHub Profile</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 text-sm text-slate">
                  <Code2 className="h-4 w-4 text-slate" aria-hidden="true" />
                  <span>GitHub: TODO — verify profile URL</span>
                </div>
              )}

              {siteConfig.linkedinVerified ? (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-ink hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
                >
                  <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 text-sm text-slate">
                  <Briefcase className="h-4 w-4 text-slate" aria-hidden="true" />
                  <span>LinkedIn: TODO — verify profile URL</span>
                </div>
              )}

              <div className="mt-1 inline-flex items-center gap-2 border-t border-border pt-3 font-mono text-xs text-slate">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex w-full flex-col gap-4 rounded-xl border border-surface-elevated/60 bg-surface-elevated/68 p-5 shadow-lg backdrop-blur-md sm:p-6 lg:max-w-[440px]"
          >
            {/* Honeypot field hidden from screen readers and visual users */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-ink">Full name</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(errorMessage && name.trim().length < 2)}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="min-h-11 w-full rounded-sm border border-border bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-slate focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-ink">
                  Email address
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  aria-invalid={Boolean(
                    errorMessage && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                  )}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-h-11 w-full rounded-sm border border-border bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-slate focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-ink">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, project context, or a question..."
                className="w-full rounded-sm border border-border bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-slate focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
              />
            </label>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-sm border border-warning/30 bg-warning-soft px-3.5 py-2 text-sm text-warning"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p aria-live="polite" className="font-mono text-xs text-slate">
                {statusMessage}
              </p>
              <button
                type="submit"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm bg-accent px-6 py-3 text-[15px] font-semibold text-surface-elevated transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
              >
                <span>Draft Email</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            </form>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
