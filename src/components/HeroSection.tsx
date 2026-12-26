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
      className="relative flex min-h-[640px] items-end overflow-hidden border-b border-border lg:min-h-[720px]"
    >
      {/* Full-bleed illustrated mountain & river portrait background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/portrait-mountains.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_14%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/35 to-ink/20" />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-44 pb-12 lg:pt-56 lg:pb-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Frosted Glassmorphism Hero Card */}
          <div className="lg:col-span-7">
            <HeroStagger delay={0}>
              <div className="flex flex-col gap-6 rounded-xl border border-surface-elevated/75 bg-surface-elevated/80 p-7 shadow-lg backdrop-blur-md sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/90 px-3.5 py-1 font-mono text-xs text-ink">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      {!prefersReduced && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      )}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span>{siteConfig.shortTitle}</span>
                  </span>
                </div>

                <h1
                  id="hero-heading"
                  className="font-display text-[38px] leading-[1.08] font-bold tracking-tight text-ink sm:text-[52px] lg:text-[62px]"
                >
                  {siteConfig.headline}
                </h1>

                <p className="max-w-[58ch] text-base leading-[1.65] text-ink-muted sm:text-lg">
                  {siteConfig.positioning} Focused on backend architecture,
                  data-parsing workflows, and clean full-stack engineering.
                </p>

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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface-elevated/90 px-6 py-3 text-[15px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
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
              </div>
            </HeroStagger>
          </div>

          {/* Right Frosted Glassmorphism Index Card */}
          <HeroStagger delay={0.18} className="lg:col-span-5">
            <div className="flex flex-col gap-4 rounded-xl border border-surface-elevated/75 bg-surface-elevated/82 p-6 shadow-lg backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border/80 pb-3">
                <span className="font-mono text-xs text-ink-muted">
                  SYSTEM_INDEX // 2026
                </span>
                <span className="border-b-2 border-accent pb-0.5 font-mono text-xs font-medium text-ink">
                  GURUGRAM · IN
                </span>
              </div>

              <div className="grid grid-cols-6 gap-2.5">
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-4 flex min-h-[112px] flex-col justify-between rounded-sm bg-accent p-4 text-surface-elevated"
                >
                  <span className="font-mono text-[11px] tracking-wide text-surface-elevated/80">
                    SPECIALIZATION
                  </span>
                  <span className="font-display text-xl font-semibold">
                    AI &amp; ML Systems
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-2 flex min-h-[112px] flex-col justify-between rounded-sm border border-border bg-surface/85 p-4"
                >
                  <span className="font-mono text-[11px] text-slate">TERM</span>
                  <span className="font-mono text-sm font-semibold text-ink">
                    2025–29
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-3 flex min-h-[96px] flex-col justify-between rounded-sm border border-border bg-surface/85 p-4"
                >
                  <span className="font-mono text-[11px] text-slate">
                    INTERNSHIP
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    9AI · AI Intern
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-3 flex min-h-[96px] flex-col justify-between rounded-sm border border-border bg-surface/85 p-4"
                >
                  <span className="font-mono text-[11px] text-slate">
                    FOCUS
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    Full-Stack &amp; Data
                  </span>
                </motion.div>
              </div>

              <div className="flex items-center justify-between border-t border-border/80 pt-3">
                <span className="font-mono text-xs text-ink-muted">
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
      </div>
    </section>
  );
}
