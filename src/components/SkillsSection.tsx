"use client";

import React from "react";
import { skillGroups } from "@/data/skills";
import { RevealBlock, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1200px] border-b border-border px-6 py-12 lg:py-16"
    >
      <RevealBlock>
        <div className="mb-8 flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
            04 / Capabilities
          </span>
          <h2
            id="skills-heading"
            className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-ink sm:text-[30px]"
          >
            Technical Skills
          </h2>
          <p className="max-w-[60ch] text-sm text-ink-muted sm:text-[15px]">
            Categorized by resume evidence and observed repository
            languages—without arbitrary proficiency bars.
          </p>
        </div>

        <StaggerGrid className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <StaggerItem key={group.id} className="h-full">
              <div className="flex h-full flex-col gap-3.5 rounded-xl border border-border bg-surface-elevated p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                <h3 className="border-b border-border pb-2 font-display text-base font-semibold text-ink">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-ink">
                        {item.name}
                      </span>
                      <span className="w-fit rounded-xs bg-surface px-2 py-0.5 font-mono text-[10px] text-slate">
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
    </section>
  );
}
