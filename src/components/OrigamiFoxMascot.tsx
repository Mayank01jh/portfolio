"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type FoxMood = "idle" | "happy" | "curious" | "excited" | "sleeping";

interface OrigamiFoxSvgProps {
  width?: number;
  height?: number;
  mood?: FoxMood;
}

export function OrigamiFoxSvg({
  width = 92,
  height = 84,
  mood = "idle",
}: OrigamiFoxSvgProps) {
  const prefersReduced = useReducedMotion();
  const isSleeping = mood === "sleeping";
  const isHappy = mood === "happy";
  const isExcited = mood === "excited";

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="drop-shadow-md"
    >
      {/* Tail swaying gently in the wind (slower when sleeping) */}
      <motion.g
        style={{ transformOrigin: "88px 86px" }}
        animate={
          prefersReduced
            ? undefined
            : isSleeping
              ? { rotate: [-2, 1, -2] }
              : { rotate: [-5, 6, -5] }
        }
        transition={{
          duration: isSleeping ? 4.5 : isExcited ? 1.4 : 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <polygon points="84,88 112,56 102,90" fill="#5C141E" />
        <polygon points="104,65 112,56 108,72" fill="#FAF5EC" />
      </motion.g>

      {/* Body triangles (breathing) */}
      <motion.g
        style={{ transformOrigin: "60px 94px" }}
        animate={
          prefersReduced
            ? undefined
            : { scaleY: isSleeping ? [0.94, 0.98, 0.94] : [1, 1.028, 1] }
        }
        transition={{
          duration: isSleeping ? 3.8 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <polygon points="40,56 84,88 34,94" fill="#7A1C29" />
        <polygon points="40,56 66,58 84,88" fill="#5C141E" />
        <polygon points="34,94 56,94 46,68" fill="#FAF5EC" />
      </motion.g>

      {/* Head + Ears (dips slightly when sleeping) */}
      <motion.g
        animate={prefersReduced ? undefined : { y: isSleeping ? 6 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Left ear */}
        <motion.polygon
          points="26,38 30,12 46,32"
          fill="#5C141E"
          style={{ transformOrigin: "34px 35px" }}
          animate={
            prefersReduced
              ? undefined
              : { rotate: isSleeping ? -6 : [-2, 3, -2] }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <polygon points="30,34 32,19 42,32" fill="#F3DFE2" />

        {/* Right ear */}
        <motion.polygon
          points="54,32 68,12 72,38"
          fill="#7A1C29"
          style={{ transformOrigin: "62px 35px" }}
          animate={
            prefersReduced
              ? undefined
              : { rotate: isSleeping ? 6 : [2, -3, 2] }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <polygon points="58,32 66,19 68,34" fill="#F3DFE2" />

        {/* Face triangles */}
        <polygon points="24,38 50,30 49,64" fill="#7A1C29" />
        <polygon points="74,38 50,30 49,64" fill="#5C141E" />
        <polygon points="24,38 49,64 38,56" fill="#FAF5EC" />
        <polygon points="74,38 49,64 60,56" fill="#F3ECE0" />

        {/* Blush cheeks when happy */}
        {isHappy && (
          <>
            <circle cx="34" cy="51" r="2.6" fill="#F3DFE2" opacity="0.85" />
            <circle cx="64" cy="51" r="2.6" fill="#F3DFE2" opacity="0.85" />
          </>
        )}

        {/* Nose */}
        <polygon points="46,60 52,60 49,65" fill="#1C1716" />

        {/* Eyes by mood */}
        {isSleeping ? (
          <>
            <path
              d="M36 46 Q40 49.5 44 46"
              stroke="#1C1716"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M54 46 Q58 49.5 62 46"
              stroke="#1C1716"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : isHappy ? (
          <>
            <path
              d="M36 47 Q40 42.5 44 47"
              stroke="#1C1716"
              strokeWidth="2.3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M54 47 Q58 42.5 62 47"
              stroke="#1C1716"
              strokeWidth="2.3"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          <>
            <motion.ellipse
              cx="40"
              cy="46"
              rx={isExcited ? 2.8 : 2.3}
              ry={isExcited ? 3.1 : 2.5}
              fill="#1C1716"
              animate={
                prefersReduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }
              }
              transition={{
                duration: 4,
                times: [0, 0.46, 0.5, 0.54, 1],
                repeat: Infinity,
              }}
            />
            <motion.ellipse
              cx="58"
              cy="46"
              rx={mood === "curious" ? 2.8 : isExcited ? 2.8 : 2.3}
              ry={mood === "curious" ? 3.1 : isExcited ? 3.1 : 2.5}
              fill="#1C1716"
              animate={
                prefersReduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }
              }
              transition={{
                duration: 4,
                times: [0, 0.46, 0.5, 0.54, 1],
                repeat: Infinity,
              }}
            />
          </>
        )}
      </motion.g>
    </svg>
  );
}

interface OrigamiFoxMascotProps {
  className?: string;
}

export function OrigamiFoxMascot({ className = "" }: OrigamiFoxMascotProps) {
  const prefersReduced = useReducedMotion();
  const [hopCount, setHopCount] = useState(0);
  const [mood, setMood] = useState<FoxMood>("idle");
  const [pos, setPos] = useState({ x: 40, y: 120, facing: 1, tilt: 0 });
  const [mounted, setMounted] = useState(false);
  const posRef = useRef({ x: 40, y: 120 });
  const lastMouseTimeRef = useRef(0);

  // Initialize starting position on client
  useEffect(() => {
    const startX = Math.max(24, window.innerWidth - 220);
    const startY = Math.max(88, Math.round(window.innerHeight * 0.42));
    posRef.current = { x: startX, y: startY };
    setPos({ x: startX, y: startY, facing: 1, tilt: 0 });
    setMounted(true);
  }, []);

  // Follow cursor anywhere across the viewport when moving
  useEffect(() => {
    if (prefersReduced || !mounted) return;

    let rafId: number | null = null;
    const onMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastMouseTimeRef.current < 90) return;
      lastMouseTimeRef.current = now;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const maxX = Math.max(24, window.innerWidth - 156);
        const maxY = Math.max(88, window.innerHeight - 150);
        // Trail slightly behind the cursor so it doesn't sit directly under clicks
        const targetX = Math.max(24, Math.min(maxX, Math.round(e.clientX - 66)));
        const targetY = Math.max(80, Math.min(maxY, Math.round(e.clientY - 56)));
        const dx = targetX - posRef.current.x;
        const dy = targetY - posRef.current.y;

        if (Math.hypot(dx, dy) > 22) {
          const facing = dx < 0 ? 1 : -1;
          posRef.current = { x: targetX, y: targetY };
          setMood("excited");
          setPos({ x: targetX, y: targetY, facing, tilt: 0 });
        }
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, mounted]);

  // Autonomous full-viewport roaming, facial expressions, and sleeping when idle
  useEffect(() => {
    if (prefersReduced || !mounted) return;

    const interval = setInterval(() => {
      const idleMs = Date.now() - lastMouseTimeRef.current;
      if (idleMs < 2400) return;

      if (idleMs > 9000 && Math.random() < 0.55) {
        setMood("sleeping");
        setPos((prev) => ({ ...prev, tilt: 0 }));
        return;
      }

      const roll = Math.random();
      if (roll < 0.55) {
        const maxX = Math.max(24, window.innerWidth - 156);
        const maxY = Math.max(88, window.innerHeight - 150);
        const nextX = Math.round(24 + Math.random() * (maxX - 24));
        const nextY = Math.round(80 + Math.random() * (maxY - 80));
        const facing = nextX <= posRef.current.x ? 1 : -1;
        posRef.current = { x: nextX, y: nextY };
        setMood("idle");
        setPos({ x: nextX, y: nextY, facing, tilt: 0 });
        setHopCount((c) => c + 1);
      } else if (roll < 0.8) {
        setMood(Math.random() > 0.5 ? "curious" : "happy");
        setPos((prev) => ({
          ...prev,
          tilt: Math.random() > 0.5 ? -7 : 7,
        }));
      } else {
        setMood("excited");
        setPos((prev) => ({ ...prev, tilt: 0 }));
        setHopCount((c) => c + 1);
      }
    }, 3400);

    return () => clearInterval(interval);
  }, [prefersReduced, mounted]);

  const handleClick = () => {
    lastMouseTimeRef.current = Date.now();
    setMood("happy");
    setHopCount((c) => c + 1);
  };

  if (!mounted) return null;

  return (
    <div
      className={`no-print pointer-events-none fixed inset-0 z-30 overflow-hidden ${className}`}
    >
      <motion.div
        animate={prefersReduced ? { x: pos.x, y: pos.y } : { x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 75, damping: 15 }}
        className="pointer-events-auto absolute top-0 left-0 inline-flex flex-col items-center"
      >
        {/* Floating Zzz when sleeping */}
        <AnimatePresence>
          {mood === "sleeping" && !prefersReduced && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: [0.3, 1, 0.3], y: [-2, -14, -2] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="pointer-events-none -mb-2 font-mono text-sm font-semibold text-surface-elevated drop-shadow"
            >
              z Z z
            </motion.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={handleClick}
          aria-label="Origami fox companion — click to wake or hop"
          className="group relative inline-flex cursor-pointer flex-col items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { scaleX: pos.facing, rotate: pos.tilt }
            }
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              key={hopCount}
              initial={
                hopCount > 0 && !prefersReduced
                  ? { y: 0, scaleY: 0.88, scaleX: 1.1 }
                  : false
              }
              animate={
                prefersReduced
                  ? undefined
                  : hopCount > 0
                    ? {
                        y: [0, -22, 0],
                        scaleY: [0.88, 1.08, 0.94, 1],
                        scaleX: [1.1, 0.95, 1.04, 1],
                      }
                    : {
                        y: [0, -4, 0],
                      }
              }
              transition={
                hopCount > 0
                  ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative"
            >
              <OrigamiFoxSvg width={132} height={120} mood={mood} />
            </motion.div>
          </motion.div>

          {/* Soft ground shadow */}
          <span
            aria-hidden="true"
            className="-mt-2 h-2 w-20 rounded-full bg-ink/25 blur-[2px] transition-transform duration-200 group-hover:scale-90"
          />
        </button>
      </motion.div>
    </div>
  );
}

const windParticles = [
  { id: 1, top: "14%", left: "10%", size: 10, duration: 9, delay: 0, color: "#FAF5EC" },
  { id: 2, top: "28%", left: "22%", size: 8, duration: 11, delay: 1.4, color: "#5C141E" },
  { id: 3, top: "18%", left: "78%", size: 11, duration: 10, delay: 0.7, color: "#FAF5EC" },
  { id: 4, top: "38%", left: "86%", size: 7, duration: 12, delay: 2.1, color: "#F3DFE2" },
  { id: 5, top: "52%", left: "14%", size: 9, duration: 13, delay: 1.1, color: "#F3DFE2" },
  { id: 6, top: "24%", left: "64%", size: 8, duration: 9.5, delay: 2.8, color: "#FAF5EC" },
];

export function WindConfetti() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {windParticles.map((p) => (
        <motion.svg
          key={p.id}
          width={p.size}
          height={p.size}
          viewBox="0 0 12 12"
          style={{ top: p.top, left: p.left }}
          className="absolute opacity-60"
          animate={{
            x: [0, 38, 12, 52, 0],
            y: [0, 14, -6, 18, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <polygon points="6,0 12,10 0,8" fill={p.color} />
        </motion.svg>
      ))}
    </div>
  );
}
