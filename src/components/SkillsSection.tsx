"use client";

import React from "react";
import { skillGroups } from "@/data/skills";
import { RevealBlock, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1200px] border-b border-border px-6 py-16 lg:py-24"
    >
      <RevealBlock>
        <div className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-slate">
            04 / Capabilities
          </span>
          <h2
            id="skills-heading"
            className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[36px]"
          >
            Technical Skills
          </h2>
          <p className="max-w-[65ch] text-sm text-slate sm:text-base">
            Categorized by resume evidence and observed repository languages—without
            arbitrary proficiency bars.
          </p>
        </div>

        <StaggerGrid className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <StaggerItem key={group.id} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-lg border border-border bg-surface-elevated p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                <h3 className="border-b border-border pb-2.5 font-display text-lg font-semibold text-ink">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-2 text-sm text-ink sm:text-base"
                    >
                      <span className="font-medium">{item.name}</span>
                      <span className="shrink-0 rounded-xs bg-surface px-2 py-0.5 font-mono text-[10px] text-slate">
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
