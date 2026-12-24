import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-[1200px] flex-col items-start justify-center gap-6 px-6 py-20">
      <span className="inline-block rounded-xs bg-accent px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-surface-elevated">
        404 // PAGE NOT FOUND
      </span>
      <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        This route doesn’t exist.
      </h1>
      <p className="max-w-md text-base leading-relaxed text-slate">
        The project case study or page you requested could not be found. Return
        to the portfolio home or explore the featured projects.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-surface-elevated transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/#projects"
          className="inline-flex items-center rounded-sm border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
