import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Lock, ShieldCheck } from "lucide-react";
import { allProjects, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} — Project Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Case Study Header */}
      <header className="grid grid-cols-1 gap-8 border-b border-border pb-10 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-xs uppercase text-ink">
              {project.category}
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink">
              {project.needsVerification ? "Needs verification" : project.status}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs ${
                project.visibility === "private"
                  ? "bg-warning-soft text-warning"
                  : "bg-success-soft text-success"
              }`}
            >
              {project.visibility === "private" ? (
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {project.visibility === "private"
                  ? "Private Repository"
                  : "Public Repository"}
              </span>
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {project.name}
          </h1>

          <p className="max-w-prose text-base leading-relaxed text-slate sm:text-lg">
            {project.summary}
          </p>

          {project.verificationNote && (
            <p className="rounded-sm border border-warning/30 bg-warning-soft px-4 py-2.5 font-mono text-xs text-warning">
              {project.verificationNote}
            </p>
          )}
        </div>

        <aside className="flex flex-col gap-4 rounded-lg border border-border bg-surface-elevated p-6 lg:col-span-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-slate">MY ROLE</span>
            <span className="text-sm font-medium text-ink">
              {project.role ?? "TODO: Confirm personal role"}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-slate">
              OBSERVED STACK
            </span>
            <span className="font-mono text-sm text-ink">
              {project.techStack.join(" · ")}
            </span>
          </div>

          <div className="flex flex-col gap-2 border-t border-border pt-4">
            <span className="font-mono text-xs text-slate">
              SOURCE AVAILABILITY
            </span>
            {project.visibility === "private" ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-slate">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Private repo — source link not exposed</span>
              </span>
            ) : project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                <span>View Public Repository</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="font-mono text-xs text-slate">
                Public repo — TODO: add verified GitHub URL
              </span>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </aside>
      </header>

      {/* Cover Image (only rendered when provided) */}
      {project.coverImage && (
        <figure className="my-10 overflow-hidden rounded-lg border border-border bg-surface-elevated">
          <Image
            src={project.coverImage}
            alt={project.coverAlt ?? `${project.name} interface`}
            width={1200}
            height={640}
            className="max-h-[520px] w-full object-cover"
            priority
          />
          <figcaption className="border-t border-border px-6 py-3 font-mono text-xs text-slate">
            Figure 1.0 — {project.tagline}
          </figcaption>
        </figure>
      )}

      {/* Case Study Body */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-8">
          <section className="flex flex-col gap-2">
            <h2 className="font-display text-2xl font-semibold text-ink">
              1. Problem &amp; Context
            </h2>
            <p className="text-base leading-relaxed text-slate">
              {project.problem ?? "TODO: Add verified problem statement."}
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-display text-2xl font-semibold text-ink">
              2. Solution &amp; Core Workflow
            </h2>
            <p className="text-base leading-relaxed text-slate">
              {project.solution ?? "TODO: Add verified solution overview."}
            </p>
          </section>

          {project.features && project.features.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">
                3. Key Features
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-border bg-surface-elevated p-4 text-sm leading-relaxed text-slate sm:text-base"
                  >
                    {feat}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">
                4. Architecture Overview
              </h2>
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-surface-elevated p-5 text-center md:grid-cols-4">
                {project.architecture.map((node, idx) => {
                  const isLast = idx === project.architecture!.length - 1;
                  return (
                    <div
                      key={node.label}
                      className={`flex flex-col justify-center rounded-sm border p-3.5 ${
                        isLast
                          ? "border-ink bg-ink text-canvas"
                          : "border-border bg-surface text-ink"
                      }`}
                    >
                      <span
                        className={`mb-1 block font-mono text-[11px] ${
                          isLast ? "text-canvas/75" : "text-slate"
                        }`}
                      >
                        {node.label}
                      </span>
                      <span className="text-sm font-semibold">{node.value}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-2 rounded-lg border border-border bg-surface-elevated p-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              Challenges &amp; Decisions
            </h3>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-slate">
              {(project.challenges ?? ["TODO: Document challenges."]).map(
                (item, idx) => (
                  <li key={idx}>{item}</li>
                )
              )}
            </ul>
          </div>

          <div className="flex flex-col gap-2 rounded-lg border border-border bg-surface-elevated p-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              Status &amp; Outcomes
            </h3>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-slate">
              {(project.outcomes ?? ["TODO: Document outcomes."]).map(
                (item, idx) => (
                  <li key={idx}>{item}</li>
                )
              )}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
