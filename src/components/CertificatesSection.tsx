"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Download, X } from "lucide-react";
import type { Certificate, CertificateType } from "@/types/portfolio";
import { certificates } from "@/data/certificates";
import { RevealBlock, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const typeLabels: Record<CertificateType, string> = {
  course: "Course Completion",
  internship: "Internship",
  participation: "Hackathon / Event",
  achievement: "Achievement",
};

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selectedCert) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const handleClose = () => {
    setSelectedCert(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/scene-ghats-night.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/55" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
        <RevealBlock>
          <div className="mb-10 inline-flex flex-col gap-2 rounded-xl border border-surface-elevated/75 bg-surface-elevated/88 px-6 py-5 shadow-md backdrop-blur-md">
          <span className="font-mono text-xs uppercase tracking-wider text-slate">
            05 / Credentials
          </span>
          <h2
            id="certificates-heading"
            className="font-display text-[28px] leading-[1.2] font-semibold tracking-tight text-ink lg:text-[36px]"
          >
            Certificates &amp; Activities
          </h2>
          <p className="max-w-[65ch] text-sm text-slate sm:text-base">
            Verified courses, internships, hackathons, and academic activities.
            Select any card to inspect full credential details.
          </p>
        </div>

        <StaggerGrid
          staggerDelay={0.05}
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map((cert) => (
            <StaggerItem key={cert.id} className="h-full">
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedCert(cert);
                }}
                className="group flex h-full w-full flex-col justify-between gap-4 rounded-xl border border-surface-elevated/75 bg-surface-elevated/88 p-5 text-left shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-xs border border-border bg-surface px-2 py-0.5 font-mono text-[10px] uppercase text-ink">
                      {typeLabels[cert.type]}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-xs bg-accent text-surface-elevated transition-transform duration-200 group-hover:scale-105">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display text-base font-semibold leading-snug text-ink">
                    {cert.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-1 border-t border-border pt-3">
                  <p className="font-mono text-xs text-ink">{cert.issuer}</p>
                  <span className="font-mono text-[11px] text-slate">
                    {cert.date}
                  </span>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </RevealBlock>
      </div>

      {/* Accessible Certificate Details Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            aria-describedby="cert-modal-desc"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg overflow-hidden rounded-lg border border-border-strong bg-surface-elevated text-ink shadow-xl"
            >
              <header className="flex items-start justify-between gap-4 border-b border-border p-5">
                <div>
                  <span className="inline-block rounded-xs bg-accent px-2 py-0.5 font-mono text-xs font-medium uppercase text-surface-elevated">
                    {typeLabels[selectedCert.type]}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="mt-2 font-display text-xl font-semibold text-ink"
                  >
                    {selectedCert.title}
                  </h3>
                  <p
                    id="cert-modal-desc"
                    className="mt-1 font-mono text-xs text-slate"
                  >
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close certificate details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border text-ink transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </header>

              <div className="flex flex-col gap-3 bg-surface p-5">
                {selectedCert.description && (
                  <p className="text-sm leading-relaxed text-ink">
                    {selectedCert.description}
                  </p>
                )}
                <div className="rounded-sm border border-border bg-surface-elevated p-4 font-mono text-xs text-slate">
                  <div>Issuer: {selectedCert.issuer}</div>
                  <div className="mt-1">Date: {selectedCert.date}</div>
                </div>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-5">
                <div>
                  {selectedCert.pdfUrl && (
                    <a
                      href={selectedCert.pdfUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-3.5 py-2 text-sm font-semibold text-surface-elevated transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-sm border border-border px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Close
                </button>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
