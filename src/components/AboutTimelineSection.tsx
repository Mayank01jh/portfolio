"use client";

import React from "react";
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
      className="mx-auto max-w-[1200px] border-b border-border px-6 py-12 lg:py-16"
    >
      <RevealBlock>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Profile */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                01 / Profile
              </span>
              <h2
                id="about-heading"
                className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-ink sm:text-[30px]"
              >
                About
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {siteConfig.aboutParagraph}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {siteConfig.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-xs border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border border-border bg-surface-elevated p-6">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono text-[11px] tracking-wider text-slate">
                  CURRENTLY EXPLORING
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                {siteConfig.currentlyExploring}
              </p>
            </div>
          </div>

          {/* Right Column: Experience & Education Timeline */}
          <div id="experience" className="flex flex-col gap-5 lg:col-span-7">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
                02 / Timeline
              </span>
              <h2 className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-ink sm:text-[28px]">
                Experience &amp; Education
              </h2>
            </div>

            <StaggerGrid className="relative flex flex-col gap-4 pl-6">
              <AnimatedTimelineLine />

              {experiences.map((exp) => (
                <StaggerItem key={exp.id}>
                  <article className="relative flex flex-col gap-2.5 rounded-xl border border-border bg-surface-elevated p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                    <span
                      className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-canvas"
                      aria-hidden="true"
                    />
                    <header className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-ink-muted">
                          {exp.organization} · {exp.location}
                        </p>
                      </div>
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink">
                        {exp.start}
                      </span>
                    </header>
                    <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-ink-muted">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                </StaggerItem>
              ))}

              {educationList.map((edu, index) => (
                <StaggerItem key={edu.id}>
                  <article className="relative flex flex-col gap-1 rounded-xl border border-border bg-surface-elevated p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                    <span
                      className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-canvas ${
                        index === 0 ? "bg-ink" : "bg-slate"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-[11px] text-slate">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted">{edu.institution}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
