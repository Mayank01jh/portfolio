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
      className="relative flex min-h-[700px] items-end overflow-hidden border-b border-border lg:min-h-[780px]"
    >
      {/* Full-bleed illustrated mountain & river portrait background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/portrait-mountains.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_12%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/15 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-72 pb-10 lg:pt-88 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Frosted Glassmorphism Hero Card */}
          <div className="lg:col-span-7">
            <HeroStagger delay={0}>
              <div className="flex flex-col gap-3.5 rounded-xl border border-surface-elevated/60 bg-surface-elevated/62 p-5 shadow-xl backdrop-blur-md sm:p-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-surface-elevated/70 bg-surface-elevated/75 px-3 py-1 font-mono text-[11px] tracking-wide text-ink">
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
                  className="font-display text-[34px] leading-[1.06] font-bold tracking-tight text-ink sm:text-[44px] lg:text-[52px]"
                >
                  {siteConfig.headline}
                </h1>

                <p className="max-w-[56ch] text-sm leading-relaxed text-ink sm:text-[15px]">
                  {siteConfig.positioning} Focused on backend architecture,
                  data-parsing workflows, and clean full-stack engineering.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/#projects"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-surface-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
                  >
                    <span>Explore Projects</span>
                    <ArrowDown
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/#contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface-elevated/75 px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
                  >
                    <span>Contact</span>
                  </Link>

                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1.5 rounded-xs px-2 py-1.5 font-mono text-xs font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
            <div className="flex flex-col gap-3 rounded-xl border border-surface-elevated/60 bg-surface-elevated/62 p-5 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                <span className="font-mono text-[11px] tracking-wider text-ink-muted">
                  SYSTEM_INDEX // 2026
                </span>
                <span className="border-b-2 border-accent pb-0.5 font-mono text-[11px] font-medium text-ink">
                  GURUGRAM · IN
                </span>
              </div>

              <div className="grid grid-cols-6 gap-2">
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-4 flex min-h-[80px] flex-col justify-between rounded-sm bg-accent/90 p-3.5 text-surface-elevated backdrop-blur-xs"
                >
                  <span className="font-mono text-[10px] tracking-wider text-surface-elevated/85">
                    SPECIALIZATION
                  </span>
                  <span className="font-display text-lg font-semibold leading-tight">
                    AI &amp; ML Systems
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-2 flex min-h-[80px] flex-col justify-between rounded-sm border border-surface-elevated/50 bg-surface/65 p-3.5 backdrop-blur-xs"
                >
                  <span className="font-mono text-[10px] tracking-wider text-ink-muted">
                    TERM
                  </span>
                  <span className="font-mono text-sm font-semibold text-ink">
                    2025–29
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-3 flex min-h-[72px] flex-col justify-between rounded-sm border border-surface-elevated/50 bg-surface/65 p-3.5 backdrop-blur-xs"
                >
                  <span className="font-mono text-[10px] tracking-wider text-ink-muted">
                    INTERNSHIP
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    9AI · AI Intern
                  </span>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="col-span-3 flex min-h-[72px] flex-col justify-between rounded-sm border border-surface-elevated/50 bg-surface/65 p-3.5 backdrop-blur-xs"
                >
                  <span className="font-mono text-[10px] tracking-wider text-ink-muted">
                    FOCUS
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    Full-Stack &amp; Data
                  </span>
                </motion.div>
              </div>

              <div className="flex items-center justify-between border-t border-border/60 pt-2.5">
                <span className="font-mono text-[11px] text-ink-muted">
                  {featuredCount} FEATURED CASE STUDIES
                </span>
                <Link
                  href="/#projects"
                  className="group inline-flex items-center gap-1 rounded-xs font-mono text-[11px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
