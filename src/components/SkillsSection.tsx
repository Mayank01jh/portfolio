"use client";

import React from "react";
import Image from "next/image";
import { skillGroups } from "@/data/skills";
import { RevealBlock, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/portrait-lake.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-ink/50" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 pt-28 pb-16 lg:pt-36 lg:pb-24">
        <RevealBlock>
          <div className="mb-10 inline-flex flex-col gap-2 rounded-xl border border-surface-elevated/75 bg-surface-elevated/85 px-6 py-5 shadow-md backdrop-blur-md">
            <span className="font-mono text-xs uppercase tracking-wider text-slate">
              04 / Capabilities
            </span>
            <h2
              id="skills-heading"
              className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[36px]"
            >
              Technical Skills
            </h2>
            <p className="max-w-[65ch] text-sm text-ink-muted sm:text-base">
              Categorized by resume evidence and observed repository
              languages—without arbitrary proficiency bars.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <StaggerItem key={group.id} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-xl border border-surface-elevated/75 bg-surface-elevated/86 p-6 shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                  <h3 className="border-b border-border/80 pb-2.5 font-display text-lg font-semibold text-ink">
                    {group.title}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-2 text-sm text-ink sm:text-base"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="shrink-0 rounded-xs bg-surface/90 px-2 py-0.5 font-mono text-[10px] text-slate">
                          {item.sourceNote}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </RevealBlock>
      </div>
    </section>
  );
}
