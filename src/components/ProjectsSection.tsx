"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { archiveRepositories, featuredProjects } from "@/data/projects";
import { RevealBlock } from "./MotionPrimitives";

const filterOptions: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI/ML" },
  { id: "web", label: "Web" },
  { id: "backend", label: "Backend" },
  { id: "systems", label: "Systems" },
  { id: "tools", label: "Tools" },
];

const categoryLabels: Record<ProjectCategory, string> = {
  "ai-ml": "AI / ML",
  web: "Web",
  backend: "Backend",
  systems: "Systems",
  tools: "Tools",
  other: "Other",
};

function ProjectPreviewHeader({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <div className="aspect-video overflow-hidden border-b border-border bg-surface">
        <Image
          src={project.coverImage}
          alt={project.coverAlt ?? `${project.name} preview`}
          width={640}
          height={360}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="bg-architectural-grid flex aspect-video flex-col justify-between border-b border-border bg-surface p-4 transition-transform duration-300 group-hover:scale-[1.01]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate">
          {categoryLabels[project.category]}
          {" // "}
          {project.slug.toUpperCase()}
        </span>
        <span
          className={`h-2 w-2 rounded-full ${
            project.visibility === "private" ? "bg-ink" : "bg-accent"
          }`}
          aria-hidden="true"
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xs border border-border bg-surface-elevated px-2.5 py-2 font-mono text-[11px] text-ink">
          {project.techStack[0] ?? "TBD"}
        </div>
        <div className="rounded-xs bg-ink px-2.5 py-2 font-mono text-[11px] text-canvas">
          {project.visibility === "private" ? "Private" : "Public"}
        </div>
        <div className="rounded-xs bg-accent px-2.5 py-2 font-mono text-[11px] font-medium text-surface-elevated">
          {project.needsVerification ? "Verify" : "Verified"}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-slate">
        <span className="truncate pr-2">{project.tagline}</span>
        <span className="shrink-0">CASE STUDY</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>(
    "all"
  );
  const [showArchive, setShowArchive] = useState(false);
  const prefersReduced = useReducedMotion();

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return featuredProjects;
    return featuredProjects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/scene-lakefront-dusk.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/55 backdrop-blur-[1px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
        <RevealBlock>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 rounded-xl border border-surface-elevated/70 bg-surface-elevated/85 p-6 shadow-md backdrop-blur-md">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs uppercase tracking-wider text-slate">
              03 / Selected Work
            </span>
            <h2
              id="projects-heading"
              className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[36px]"
            >
              Featured Projects
            </h2>
            <p className="max-w-xl text-sm text-slate sm:text-base">
              Selected engineering projects and prototypes. Private repositories
              omit source links while keeping public-safe case studies accessible.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                    isSelected
                      ? "text-canvas"
                      : "border border-border bg-surface-elevated text-slate hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : "activeProjectTab"}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-ink"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface-elevated p-8 text-center">
            <p className="text-base text-slate">
              No featured projects match this filter yet.
            </p>
          </div>
        ) : (
          <motion.div
            layout={!prefersReduced}
            className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  layout={!prefersReduced}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, scale: 0.96, transition: { duration: 0.15 } }
                  }
                  transition={{
                    duration: 0.35,
                    delay: prefersReduced ? 0 : index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-surface-elevated/75 bg-surface-elevated/88 shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-border-strong"
                >
                  <ProjectPreviewHeader project={project} />

                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <header className="flex flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {project.name}
                        </h3>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            project.visibility === "private"
                              ? "bg-warning-soft text-warning"
                              : "bg-success-soft text-success"
                          }`}
                        >
                          {project.visibility === "private" ? (
                            <Lock className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <ShieldCheck
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {project.visibility === "private"
                              ? "Private"
                              : "Public"}
                          </span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate">
                        <span>{categoryLabels[project.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {project.needsVerification
                            ? "Needs verification"
                            : project.status}
                        </span>
                      </div>
                    </header>

                    <p className="flex-1 text-sm leading-relaxed text-slate sm:text-base">
                      {project.summary}
                    </p>

                    <footer className="flex items-center justify-between gap-3 border-t border-border pt-4">
                      <span className="font-mono text-xs text-slate">
                        {project.techStack.join(" · ")}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 rounded-xs text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>Case Study</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </footer>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Secondary Repository Archive */}
        <div className="mt-10 overflow-hidden rounded-lg border border-surface-elevated/75 bg-surface-elevated/88 shadow-md backdrop-blur-md">
          <button
            type="button"
            aria-expanded={showArchive}
            aria-controls="repo-archive-list"
            onClick={() => setShowArchive((prev) => !prev)}
            className="flex w-full items-center justify-between gap-4 rounded-lg px-6 py-4 text-left transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-slate">
                SECONDARY INVENTORY
              </span>
              <p className="font-display text-base font-semibold text-ink">
                Other GitHub Repositories ({archiveRepositories.length})
              </p>
            </div>
            {showArchive ? (
              <ChevronUp className="h-5 w-5 text-ink" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 text-ink" aria-hidden="true" />
            )}
          </button>

          <AnimatePresence initial={false}>
            {showArchive && (
              <motion.div
                id="repo-archive-list"
                initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-border"
              >
                <div className="px-6 py-4">
                  <ul className="divide-y divide-border">
                    {archiveRepositories.map((repo) => (
                      <li
                        key={repo.name}
                        className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono font-medium text-ink">
                            {repo.name}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                              repo.visibility === "private"
                                ? "bg-warning-soft text-warning"
                                : "bg-surface text-slate"
                            }`}
                          >
                            {repo.visibility}
                          </span>
                          {repo.language && (
                            <span className="font-mono text-xs text-slate">
                              {repo.language}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate sm:text-sm">
                          <span>{repo.note}</span>
                          {repo.visibility === "public" && repo.githubUrl && (
                            <a
                              href={repo.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-xs font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:opacity-80"
                            >
                              GitHub
                            </a>
                          )}
                          {repo.demoUrl && (
                            <a
                              href={repo.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-xs font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:opacity-80"
                            >
                              Live
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </RevealBlock>
      </div>
    </section>
  );
}
