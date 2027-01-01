"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface OrigamiFoxSvgProps {
  width?: number;
  height?: number;
}

export function OrigamiFoxSvg({
  width = 92,
  height = 84,
}: OrigamiFoxSvgProps) {
  const prefersReduced = useReducedMotion();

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
      {/* Tail swaying gently in the wind */}
      <motion.g
        style={{ transformOrigin: "88px 86px" }}
        animate={prefersReduced ? undefined : { rotate: [-4, 5, -4] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <polygon points="84,88 112,56 102,90" fill="#5C141E" />
        <polygon points="104,65 112,56 108,72" fill="#FAF5EC" />
      </motion.g>

      {/* Body triangles (breathing) */}
      <motion.g
        style={{ transformOrigin: "60px 94px" }}
        animate={prefersReduced ? undefined : { scaleY: [1, 1.025, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <polygon points="40,56 84,88 34,94" fill="#7A1C29" />
        <polygon points="40,56 66,58 84,88" fill="#5C141E" />
        <polygon points="34,94 56,94 46,68" fill="#FAF5EC" />
      </motion.g>

      {/* Head + Ears */}
      <g>
        {/* Left ear with subtle wind flutter */}
        <motion.polygon
          points="26,38 30,12 46,32"
          fill="#5C141E"
          style={{ transformOrigin: "34px 35px" }}
          animate={prefersReduced ? undefined : { rotate: [-2, 3, -2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <polygon points="30,34 32,19 42,32" fill="#F3DFE2" />

        {/* Right ear */}
        <motion.polygon
          points="54,32 68,12 72,38"
          fill="#7A1C29"
          style={{ transformOrigin: "62px 35px" }}
          animate={prefersReduced ? undefined : { rotate: [2, -3, 2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <polygon points="58,32 66,19 68,34" fill="#F3DFE2" />

        {/* Face triangles */}
        <polygon points="24,38 50,30 49,64" fill="#7A1C29" />
        <polygon points="74,38 50,30 49,64" fill="#5C141E" />
        <polygon points="24,38 49,64 38,56" fill="#FAF5EC" />
        <polygon points="74,38 49,64 60,56" fill="#F3ECE0" />

        {/* Nose */}
        <polygon points="46,60 52,60 49,65" fill="#1C1716" />

        {/* Blinking dot eyes */}
        <motion.ellipse
          cx="40"
          cy="46"
          rx="2.3"
          ry="2.5"
          fill="#1C1716"
          animate={
            prefersReduced
              ? undefined
              : { scaleY: [1, 1, 0.1, 1, 1] }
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
          rx="2.3"
          ry="2.5"
          fill="#1C1716"
          animate={
            prefersReduced
              ? undefined
              : { scaleY: [1, 1, 0.1, 1, 1] }
          }
          transition={{
            duration: 4,
            times: [0, 0.46, 0.5, 0.54, 1],
            repeat: Infinity,
          }}
        />
      </g>
    </svg>
  );
}

interface OrigamiFoxMascotProps {
  className?: string;
}

export function OrigamiFoxMascot({ className = "" }: OrigamiFoxMascotProps) {
  const prefersReduced = useReducedMotion();
  const [hopCount, setHopCount] = useState(0);
  const [wander, setWander] = useState({ x: 0, facing: 1, tilt: 0 });
  const currentXRef = useRef(0);

  useEffect(() => {
    if (prefersReduced) return;

    let timer: ReturnType<typeof setTimeout>;
    const scheduleNext = () => {
      const delay = 2600 + Math.random() * 2400;
      timer = setTimeout(() => {
        const roll = Math.random();
        if (roll < 0.65) {
          // Trot to a random spot along the card edge without crossing into the center portrait
          const nextX = -Math.round(Math.random() * 190);
          const facing = nextX <= currentXRef.current ? 1 : -1;
          currentXRef.current = nextX;
          setWander({ x: nextX, facing, tilt: 0 });
          // Small hop as it trots
          setHopCount((c) => c + 1);
        } else if (roll < 0.85) {
          // Curious head tilt in place
          setWander((prev) => ({
            ...prev,
            tilt: Math.random() > 0.5 ? -6 : 6,
          }));
        } else {
          // Spontaneous hop in place
          setWander((prev) => ({ ...prev, tilt: 0 }));
          setHopCount((c) => c + 1);
        }
        scheduleNext();
      }, delay);
    };

    scheduleNext();
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <motion.div
      animate={prefersReduced ? undefined : { x: wander.x }}
      transition={{ type: "spring", stiffness: 90, damping: 14 }}
      className={`inline-flex flex-col items-center ${className}`}
    >
      <button
        type="button"
        onClick={() => setHopCount((c) => c + 1)}
        aria-label="Origami fox mascot — click to make it hop"
        className="group relative inline-flex cursor-pointer flex-col items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { scaleX: wander.facing, rotate: wander.tilt }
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
                      y: [0, -18, 0],
                      scaleY: [0.88, 1.08, 0.94, 1],
                      scaleX: [1.1, 0.95, 1.04, 1],
                    }
                  : {
                      y: [0, -3, 0],
                    }
            }
            transition={
              hopCount > 0
                ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative"
          >
            <OrigamiFoxSvg />
          </motion.div>
        </motion.div>

        {/* Soft ground shadow */}
        <span
          aria-hidden="true"
          className="-mt-1.5 h-1.5 w-14 rounded-full bg-ink/25 blur-[2px] transition-transform duration-200 group-hover:scale-90"
        />
      </button>
    </motion.div>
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
