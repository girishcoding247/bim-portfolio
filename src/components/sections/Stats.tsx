"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/site";

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {(reduce ? value : n).toFixed(decimals)}
      <span className="text-cyan-glow">{suffix}</span>
    </span>
  );
}

/** Animated figures — values come straight from the CV (see content/site.ts). */
export function Stats() {
  if (!stats.length) return null;
  return (
    <section aria-label="Key figures" className="relative border-y border-white/[0.06] bg-ink-900">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="relative border-white/[0.06] px-5 py-9 sm:px-8 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0"
          >
            <span className="absolute top-3 left-5 font-mono text-[9px] tracking-[0.2em] text-mist-400/70 sm:left-8">
              FIG.{String(i + 1).padStart(2, "0")}
            </span>
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </dd>
            <dd className="mt-2 max-w-[16rem] text-sm leading-snug text-mist-400" aria-hidden="true">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
