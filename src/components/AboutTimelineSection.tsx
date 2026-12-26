"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { experiences } from "@/data/experience";
import { educationList } from "@/data/education";
import {
  AnimatedTimelineLine,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from "./MotionPrimitives";

export function AboutTimelineSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1200px] border-b border-border px-6 py-16 lg:py-24"
    >
      <RevealBlock>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Courtyard Artwork Background + Frosted Profile Glass */}
          <div className="relative overflow-hidden rounded-xl border border-border lg:col-span-5">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
            >
              <Image
                src="/images/portrait-courtyard.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-ink/45" />
            </div>

            <div className="relative flex h-full flex-col justify-between gap-6 p-6 pt-28 sm:pt-36">
              <div className="flex flex-col gap-4 rounded-lg border border-surface-elevated/70 bg-surface-elevated/85 p-6 shadow-md backdrop-blur-md">
                <span className="font-mono text-xs uppercase tracking-wider text-slate">
                  01 / Profile
                </span>
                <h2
                  id="about-heading"
                  className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[34px]"
                >
                  About
                </h2>
                <p className="text-base leading-[1.65] text-ink-muted">
                  {siteConfig.aboutParagraph}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {siteConfig.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-xs border border-border bg-surface/90 px-3 py-1 font-mono text-xs text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 rounded-lg border border-surface-elevated/70 bg-surface-elevated/85 p-6 shadow-md backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-border/80 pb-2.5">
                  <span className="font-mono text-xs text-slate">
                    CURRENTLY EXPLORING
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {siteConfig.currentlyExploring}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Heritage Palace / Doorway Backdrop + Frosted Timeline */}
          <div
            id="experience"
            className="relative overflow-hidden rounded-xl border border-border lg:col-span-7"
          >
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
            >
              <Image
                src="/images/scene-palace-night.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-ink/55" />
            </div>

            <div className="relative flex h-full flex-col gap-6 p-6 sm:p-8">
              <div className="inline-flex w-fit flex-col gap-1 rounded-lg border border-surface-elevated/70 bg-surface-elevated/85 px-5 py-3.5 shadow-sm backdrop-blur-md">
                <span className="font-mono text-xs uppercase tracking-wider text-slate">
                  02 / Timeline
                </span>
                <h2 className="font-display text-[26px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[32px]">
                  Experience &amp; Education
                </h2>
              </div>

              <StaggerGrid className="relative flex flex-col gap-5 pl-6">
                <AnimatedTimelineLine className="bg-surface-elevated/70" />

                {experiences.map((exp) => (
                  <StaggerItem key={exp.id}>
                    <article className="relative flex flex-col gap-3 rounded-lg border border-surface-elevated/70 bg-surface-elevated/88 p-6 shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-surface-elevated">
                      <span
                        className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface-elevated"
                        aria-hidden="true"
                      />
                      <header className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-ink">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-ink-muted">
                            {exp.organization} · {exp.location}
                          </p>
                        </div>
                        <span className="rounded-full border border-border bg-surface/90 px-2.5 py-0.5 font-mono text-xs text-ink">
                          {exp.start}
                        </span>
                      </header>
                      <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {exp.description.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  </StaggerItem>
                ))}

                {educationList.map((edu, index) => (
                  <StaggerItem key={edu.id}>
                    <article className="relative flex flex-col gap-1.5 rounded-lg border border-surface-elevated/70 bg-surface-elevated/88 p-6 shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-surface-elevated">
                      <span
                        className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-surface-elevated ${
                          index === 0 ? "bg-ink" : "bg-slate"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {edu.degree}
                        </h3>
                        <span className="font-mono text-xs text-ink-muted">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-ink-muted sm:text-base">
                        {edu.institution}
                      </p>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
