"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin cyan progress rule along the top edge — reads like a drawing scale bar. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan-deep via-cyan-glow to-white"
    />
  );
}
