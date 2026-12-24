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
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column: About, Portraits & Focus */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate">
                01 / Profile
              </span>
              <h2
                id="about-heading"
                className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[36px]"
              >
                About
              </h2>
              <p className="text-base leading-[1.65] text-slate">
                {siteConfig.aboutParagraph}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {siteConfig.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-xs border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs text-ink transition-colors duration-200 hover:border-border-strong"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Editorial Portrait Pair */}
            <div className="grid grid-cols-2 gap-3">
              <div className="group relative aspect-[3/2] overflow-hidden rounded-lg border border-border bg-surface-elevated">
                <Image
                  src="/images/portrait-table.jpg"
                  alt="Illustrated portrait of Mayank Jhajharia seated at a courtyard table"
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="group relative aspect-[3/2] overflow-hidden rounded-lg border border-border bg-surface-elevated">
                <Image
                  src="/images/portrait-courtyard.jpg"
                  alt="Illustrated architectural courtyard with Mayank Jhajharia under a scalloped arch"
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-surface-elevated p-6">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <span className="font-mono text-xs text-slate">
                  CURRENTLY EXPLORING
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm leading-relaxed text-slate sm:text-base">
                {siteConfig.currentlyExploring}
              </p>
            </div>
          </div>

          {/* Right Column: Experience & Education Timeline */}
          <div id="experience" className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-slate">
                02 / Timeline
              </span>
              <h2 className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[36px]">
                Experience &amp; Education
              </h2>
            </div>

            <StaggerGrid className="relative flex flex-col gap-6 pl-6">
              <AnimatedTimelineLine />

              {experiences.map((exp) => (
                <StaggerItem key={exp.id}>
                  <article className="relative flex flex-col gap-4 rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                    <span
                      className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-canvas"
                      aria-hidden="true"
                    />
                    <header className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-slate">
                          {exp.organization} · {exp.location}
                        </p>
                      </div>
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-ink">
                        {exp.start}
                      </span>
                    </header>
                    <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-slate sm:text-base">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                </StaggerItem>
              ))}

              {educationList.map((edu, index) => (
                <StaggerItem key={edu.id}>
                  <article className="relative flex flex-col gap-1.5 rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                    <span
                      className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-canvas ${
                        index === 0 ? "bg-ink" : "bg-slate"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-slate">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-slate sm:text-base">
                      {edu.institution}
                    </p>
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
