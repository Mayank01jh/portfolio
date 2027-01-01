"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { experiences } from "@/data/experience";
import { educationList } from "@/data/education";
import { featuredProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { certificates } from "@/data/certificates";
import { OrigamiFoxSvg } from "./OrigamiFoxMascot";

interface ChatMessage {
  id: string;
  sender: "fox" | "visitor";
  text: string;
  link?: { label: string; href: string };
}

const quickPrompts = [
  "About Mayank",
  "9AI Internship",
  "Top Projects",
  "Skills",
  "Certificates",
  "Contact & Resume",
];

function buildFoxReply(query: string): Omit<ChatMessage, "id" | "sender"> {
  const q = query.toLowerCase().trim();

  // Check for specific featured project names first
  const matchedProject = featuredProjects.find(
    (p) =>
      q.includes(p.name.toLowerCase()) || q.includes(p.slug.toLowerCase())
  );
  if (matchedProject) {
    return {
      text: `${matchedProject.name} (${matchedProject.visibility}, ${matchedProject.techStack.join(", ")}) — ${matchedProject.summary}`,
      link: {
        label: `View ${matchedProject.name} Case Study`,
        href: `/projects/${matchedProject.slug}`,
      },
    };
  }

  if (/\b(hello|hi|hey|greet|greetings)\b/.test(q)) {
    return {
      text: `Hi! I'm Mayank's origami guide. Ask me about his AI & ML studies at IILM University, his 9AI internship, projects like SNAPCHECK or StockFlow, skills, or how to reach him.`,
    };
  }

  if (q.includes("about") || q.includes("who") || q.includes("mayank")) {
    return {
      text: `${siteConfig.aboutParagraph} Currently exploring: ${siteConfig.currentlyExploring}`,
      link: { label: "Go to About", href: "/#about" },
    };
  }

  if (
    q.includes("9ai") ||
    q.includes("intern") ||
    q.includes("experience") ||
    q.includes("work")
  ) {
    const exp = experiences[0];
    return {
      text: `${exp.role} at ${exp.organization} (${exp.start}, ${exp.location}): ${exp.description.join(" ")}`,
      link: { label: "View Experience", href: "/#experience" },
    };
  }

  if (
    q.includes("edu") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("iilm") ||
    q.includes("school") ||
    q.includes("matrix")
  ) {
    const summary = educationList
      .map((e) => `${e.degree} — ${e.institution} (${e.period})`)
      .join(" | ");
    return {
      text: summary,
      link: { label: "View Timeline", href: "/#experience" },
    };
  }

  if (q.includes("project") || q.includes("repo") || q.includes("build")) {
    const names = featuredProjects
      .slice(0, 6)
      .map((p) => p.name)
      .join(", ");
    return {
      text: `Mayank has ${featuredProjects.length} featured projects including ${names}. Public repos link to GitHub & Vercel demos, while private repos have safe case studies.`,
      link: { label: "Explore Projects", href: "/#projects" },
    };
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    const summary = skillGroups
      .map((g) => `${g.title}: ${g.items.map((i) => i.name).join(", ")}`)
      .join(" · ");
    return {
      text: summary,
      link: { label: "View Skills", href: "/#skills" },
    };
  }

  if (
    q.includes("cert") ||
    q.includes("hack") ||
    q.includes("sih") ||
    q.includes("award")
  ) {
    return {
      text: `Mayank has ${certificates.length} recorded certificates & activities, including Gen AI 101 (NASSCOM), Internal Smart India Hackathon 2026, ACM Impactathon 2026, and Communication Skills (100% score).`,
      link: { label: "View Certificates", href: "/#certificates" },
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("linkedin") ||
    q.includes("github") ||
    q.includes("hire") ||
    q.includes("resume")
  ) {
    return {
      text: `You can reach Mayank at ${siteConfig.email}, on GitHub (Mayank01jh), or LinkedIn. You can also view or print his resume directly.`,
      link: { label: "Open Resume / Contact", href: "/resume" },
    };
  }

  return {
    text: "I can tell you about Mayank's background, 9AI internship, projects (like SNAPCHECK, StockFlow, NIVARAN, tech-24), skills, certificates, or contact details. Try one of the quick buttons below!",
  };
}

export function FoxAssistant() {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "fox",
      text: "Hi! I'm Mayank's origami fox guide. Ask me anything about his projects, 9AI internship, skills, or how to get in touch.",
    },
  ]);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "visitor",
      text: trimmed,
    };
    const reply = buildFoxReply(trimmed);
    const foxMsg: ChatMessage = {
      id: `f-${Date.now() + 1}`,
      sender: "fox",
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, foxMsg]);
    setInput("");
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Portfolio assistant chat"
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.96 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-xl border border-border-strong bg-surface-elevated/95 shadow-2xl backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-accent px-4 py-3 text-surface-elevated">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-surface-elevated/15">
                  <OrigamiFoxSvg width={28} height={26} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold leading-tight">
                    Fox Guide
                  </p>
                  <p className="font-mono text-[10px] text-surface-elevated/80">
                    Mayank&apos;s Portfolio Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  toggleRef.current?.focus();
                }}
                aria-label="Close assistant chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-surface-elevated/90 transition-colors hover:bg-surface-elevated/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-elevated"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              className="flex max-h-[280px] flex-col gap-2.5 overflow-y-auto bg-canvas/70 p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-1.5 ${
                    msg.sender === "visitor" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.sender === "visitor"
                        ? "bg-ink text-surface-elevated"
                        : "border border-border bg-surface-elevated text-ink"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.link && (
                    <Link
                      href={msg.link.href}
                      onClick={() => setIsOpen(false)}
                      className="font-mono text-[11px] font-medium text-accent underline decoration-accent underline-offset-4 hover:text-accent-hover"
                    >
                      {msg.link.label} →
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-border bg-surface px-3 py-2.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuery(prompt)}
                  className="rounded-full border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[10px] font-medium text-ink transition-colors hover:border-border-strong hover:bg-ink hover:text-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
              }}
              className="flex items-center gap-2 border-t border-border bg-surface-elevated p-2.5"
            >
              <label htmlFor="fox-chat-input" className="sr-only">
                Ask a question about Mayank
              </label>
              <input
                ref={inputRef}
                id="fox-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                className="min-h-10 flex-1 rounded-sm border border-border bg-canvas px-3 py-1.5 text-base text-ink placeholder:text-slate focus:border-accent focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent text-surface-elevated transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Greeting Bubble + Floating Fox Trigger */}
      <div className="flex items-center gap-2.5">
        {!isOpen && showGreeting && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated/92 px-3.5 py-2 shadow-md backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => {
                setIsOpen(true);
                setShowGreeting(false);
              }}
              className="text-xs font-medium text-ink hover:text-accent focus-visible:outline-none"
            >
              Hi! Ask me about Mayank
            </button>
            <button
              type="button"
              onClick={() => setShowGreeting(false)}
              aria-label="Dismiss greeting"
              className="text-slate hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close fox assistant" : "Open fox assistant"}
          onClick={() => {
            setIsOpen((prev) => !prev);
            setShowGreeting(false);
          }}
          className="group flex h-14 w-14 items-center justify-center rounded-full border border-border-strong bg-surface-elevated/90 shadow-lg backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <OrigamiFoxSvg width={44} height={40} />
        </button>
      </div>
    </div>
  );
}
