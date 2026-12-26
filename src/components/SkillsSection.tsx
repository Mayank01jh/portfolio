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
      {/* Lake portrait framed on the right so left-side cards never cover the face */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/portrait-lake.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[75%_18%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/25 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1380px] px-6 py-14 lg:py-20">
        <RevealBlock>
          <div className="w-full lg:max-w-[660px]">
            <div className="mb-6 inline-flex flex-col gap-1.5 rounded-xl border border-surface-elevated/60 bg-surface-elevated/68 px-5 py-4 shadow-md backdrop-blur-md">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                04 / Capabilities
              </span>
              <h2
                id="skills-heading"
                className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-ink sm:text-[30px]"
              >
                Technical Skills
              </h2>
              <p className="max-w-[56ch] text-sm text-ink">
                Categorized by resume evidence and observed repository
                languages—without arbitrary proficiency bars.
              </p>
            </div>

            <StaggerGrid className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <StaggerItem key={group.id} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-xl border border-surface-elevated/60 bg-surface-elevated/68 p-5 shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong">
                    <h3 className="border-b border-border/70 pb-2 font-display text-base font-semibold text-ink">
                      {group.title}
                    </h3>
                    <ul className="flex flex-col gap-2.5">
                      {group.items.map((item) => (
                        <li key={item.name} className="flex flex-col gap-1">
                          <span className="text-sm font-medium text-ink">
                            {item.name}
                          </span>
                          <span className="w-fit rounded-xs bg-surface/75 px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                            {item.sourceNote}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
