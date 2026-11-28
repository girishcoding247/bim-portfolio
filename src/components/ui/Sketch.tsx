"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Pencil texture: displaces strokes slightly so lines look hand-drawn. Reference with filter="url(#pencil)". */
export function PencilFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/** Hand-drawn stroke that draws itself in when scrolled into view. */
export function Draw({
  d,
  delay = 0,
  duration = 1.4,
  strokeWidth = 1.2,
  className,
  vectorEffect,
}: {
  d: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  className?: string;
  vectorEffect?: "non-scaling-stroke";
}) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      vectorEffect={vectorEffect}
      filter="url(#pencil)"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ pathLength: { duration, delay, ease }, opacity: { duration: 0.3, delay } }}
    />
  );
}

/** Rough underline beneath a word. */
export function SketchUnderline({ className, color = "text-accent", delay = 0.4 }: { className?: string; color?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 320 14" preserveAspectRatio="none" className={`pointer-events-none absolute -bottom-2 left-0 h-[0.32em] w-full overflow-visible ${color} ${className ?? ""}`} aria-hidden="true">
      <Draw d="M3 9 C 58 3, 112 12, 176 6 S 268 10, 317 4" strokeWidth={3.2} delay={delay} duration={1.1} />
    </svg>
  );
}

/** Loose hand-drawn ellipse around a word. */
export function SketchCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" preserveAspectRatio="none" className={`pointer-events-none absolute -inset-x-[12%] -inset-y-[22%] h-[144%] w-[124%] overflow-visible text-accent ${className ?? ""}`} aria-hidden="true">
      <Draw d="M168 14 C 214 26, 218 74, 150 90 C 84 104, 8 92, 6 52 C 4 16, 80 2, 128 6 C 176 10, 196 30, 166 44" strokeWidth={2.2} delay={0.7} duration={1.8} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Hand-drawn curved arrow with a loose head. */
export function SketchArrow({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 70" className={`overflow-visible text-ink ${className ?? ""}`} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <Draw d="M4 58 C 30 6, 80 4, 106 30" strokeWidth={1.4} delay={0.2} duration={1.2} />
      <Draw d="M96 22 L 107 31 L 92 37" strokeWidth={1.4} delay={1.2} duration={0.5} />
    </svg>
  );
}

/** Engineering annotation: label with a fine leader line and a dot. */
export function Annotation({
  label,
  value,
  className,
  delay = 0,
}: {
  label: string;
  value?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease }}
      className={`flex items-start gap-3 ${className ?? ""}`}
    >
      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      <span className="font-mono text-[10px] leading-snug tracking-[0.18em] text-muted uppercase">
        {label}
        {value && <span className="mt-0.5 block text-ink normal-case tracking-normal">{value}</span>}
      </span>
    </motion.div>
  );
}
