import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="no-print border-t border-border-strong bg-ink text-canvas">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8">
        <div className="flex flex-col gap-1">
          <span className="font-display text-base font-semibold">
            Mayank Jhajharia
          </span>
          <span className="font-mono text-xs text-canvas/80">
            © 2026 · B.Tech CSE (AI &amp; ML), IILM University, Gurugram
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/#projects"
            className="text-sm font-medium text-canvas/90 transition-colors hover:text-canvas hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
          >
            Projects
          </Link>
          <Link
            href="/#experience"
            className="text-sm font-medium text-canvas/90 transition-colors hover:text-canvas hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
          >
            Experience
          </Link>
          <Link
            href="/#certificates"
            className="text-sm font-medium text-canvas/90 transition-colors hover:text-canvas hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
          >
            Certificates
          </Link>
          <Link
            href="/resume"
            className="text-sm font-medium text-canvas/90 transition-colors hover:text-canvas hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
          >
            Resume
          </Link>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-sm border border-canvas/35 px-3 py-1.5 font-mono text-xs text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
