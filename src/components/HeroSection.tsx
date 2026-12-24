"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeroStagger } from "./MotionPrimitives";

export function HeroSection({ featuredCount }: { featuredCount: number }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1200px] border-b border-border px-6 pt-12 pb-16 lg:pt-16 lg:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <HeroStagger delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1 font-mono text-xs text-ink">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{siteConfig.shortTitle}</span>
            </span>
          </HeroStagger>

          <HeroStagger delay={0.08}>
            <h1
              id="hero-heading"
              className="font-display text-[40px] leading-[1.08] font-bold tracking-tight text-ink sm:text-[52px] lg:text-[62px]"
            >
              {siteConfig.headline}
            </h1>
          </HeroStagger>

          <HeroStagger delay={0.16}>
            <p className="max-w-[58ch] text-base leading-[1.65] text-slate sm:text-lg">
              {siteConfig.positioning} Focused on backend architecture,
              data-parsing workflows, and clean full-stack engineering.
            </p>
          </HeroStagger>

          <HeroStagger delay={0.24}>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-[15px] font-semibold text-surface-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
              >
                <span>Explore Projects</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface-elevated px-6 py-3 text-[15px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
              >
                <span>Contact</span>
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 rounded-xs px-2 py-2 font-mono text-xs font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </Link>
            </div>
          </HeroStagger>
        </div>

        {/* Right-side Illustrated Portrait + Architectural Index */}
        <HeroStagger delay={0.18} className="lg:col-span-6">
          <div className="bg-architectural-grid flex flex-col gap-4 rounded-lg border border-border bg-surface-elevated p-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-xs text-slate">
                SYSTEM_INDEX // 2026
              </span>
              <span className="border-b-2 border-accent pb-0.5 font-mono text-xs font-medium text-ink">
                GURUGRAM · IN
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="group relative aspect-[3/2] overflow-hidden rounded-sm border border-border bg-surface sm:col-span-7 sm:aspect-auto sm:min-h-[218px]">
                <Image
                  src="/images/portrait-doorway.jpg"
                  alt="Illustrated portrait of Mayank Jhajharia standing beside carved wooden doors"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:col-span-5 sm:grid-cols-1">
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col justify-between rounded-sm bg-accent p-3.5 text-surface-elevated"
                >
                  <span className="font-mono text-[10px] tracking-wide text-surface-elevated/80">
                    SPECIALIZATION
                  </span>
                  <span className="mt-2 font-display text-base font-semibold leading-tight">
                    AI &amp; ML Systems
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col justify-between rounded-sm border border-border bg-surface p-3.5"
                >
                  <span className="font-mono text-[10px] text-slate">TERM</span>
                  <span className="mt-2 font-mono text-sm font-semibold text-ink">
                    2025–29
                  </span>
                </motion.div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -2 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-sm border border-border bg-surface p-3.5"
              >
                <span className="font-mono text-[10px] text-slate">
                  INTERNSHIP
                </span>
                <span className="mt-1 text-sm font-semibold text-ink">
                  9AI · AI Intern
                </span>
              </motion.div>

              <motion.div
                whileHover={prefersReduced ? undefined : { y: -2 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-sm border border-border bg-surface p-3.5"
              >
                <span className="font-mono text-[10px] text-slate">FOCUS</span>
                <span className="mt-1 text-sm font-semibold text-ink">
                  Full-Stack &amp; Data
                </span>
              </motion.div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="font-mono text-xs text-slate">
                {featuredCount} FEATURED CASE STUDIES
              </span>
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-1 rounded-xs font-mono text-xs font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>VIEW ARCHIVE</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </HeroStagger>
      </div>
    </section>
  );
}
