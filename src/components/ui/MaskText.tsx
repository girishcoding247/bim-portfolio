"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Text masking: each line rises out of its own clipped box.
 * `lines` animates on mount (hero) or when scrolled into view (`inView`).
 */
export function MaskText({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  inView = false,
}: {
  lines: (string | React.ReactNode)[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  inView?: boolean;
}) {
  const anim = inView
    ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "-10%" } }
    : { animate: { y: "0%" } };
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={cn("block", lineClassName)}
            initial={{ y: "105%" }}
            {...anim}
            transition={{ duration: 1, delay: delay + i * 0.12, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
