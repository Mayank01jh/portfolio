"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { siteConfig } from "@/data/site";
import { experiences } from "@/data/experience";
import { educationList } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { featuredProjects } from "@/data/projects";
import { certificates } from "@/data/certificates";

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-[900px] px-6 py-12 lg:py-16 print:px-0 print:py-0">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-surface-elevated px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>

          {siteConfig.resumeVerified && siteConfig.resumePdfPath ? (
            <a
              href={siteConfig.resumePdfPath}
              download
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-surface-elevated transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          ) : (
            <span className="rounded-sm bg-warning-soft px-3.5 py-2 font-mono text-xs text-warning">
              PDF file pending owner upload (TODO: add to /public/resume/)
            </span>
          )}
        </div>
      </div>

      <article className="flex flex-col gap-8 rounded-lg border border-border bg-surface-elevated p-8 sm:p-10 print:gap-5 print:border-0 print:bg-white print:p-0">
        <header className="border-b border-border pb-6 print:pb-4">
          <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="mt-1 text-base font-medium text-slate">
            {siteConfig.shortTitle} · {siteConfig.location}
          </p>
          <p className="mt-2 font-mono text-xs text-slate">
            {siteConfig.emailVerified ? siteConfig.email : ""}
            {siteConfig.githubVerified ? ` · ${siteConfig.githubUrl}` : ""}
            {siteConfig.linkedinVerified ? ` · ${siteConfig.linkedinUrl}` : ""}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
            {siteConfig.aboutParagraph}
          </p>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.id} className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {exp.role} — {exp.organization}
                </h3>
                <span className="font-mono text-xs text-slate">
                  {exp.start} · {exp.location}
                </span>
              </div>
              <ul className="list-disc space-y-1 pl-5 text-sm text-slate">
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Education
          </h2>
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-wrap items-baseline justify-between gap-2"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  {edu.degree}
                </h3>
                <p className="text-sm text-slate">{edu.institution}</p>
              </div>
              <span className="font-mono text-xs text-slate">{edu.period}</span>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Skills
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3 className="font-display text-sm font-semibold text-ink">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-slate">
                  {group.items.map((i) => i.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Selected Projects
          </h2>
          <div className="flex flex-col gap-3">
            {featuredProjects.slice(0, 4).map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-ink">
                    {project.name} — {project.tagline}
                  </h3>
                  <span className="font-mono text-xs text-slate">
                    {project.techStack.join(", ")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate">{project.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Certifications &amp; Achievements
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate">
            {certificates.slice(0, 6).map((cert) => (
              <li key={cert.id}>
                <span className="font-medium text-ink">{cert.title}</span> —{" "}
                {cert.issuer} ({cert.date})
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
