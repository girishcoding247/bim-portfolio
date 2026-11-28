"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useRef } from "react";
import { hero, profile } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { LinkedInIcon } from "@/lib/icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} id="home" className="relative isolate overflow-hidden bg-ink-950 pt-16">
      {/* Background: blueprint grid + glow */}
      <div className="bp-grid-dark mask-fade-y absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute top-1/3 right-[-10%] -z-10 h-[620px] w-[620px] rounded-full bg-cyan-glow/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-6 px-5 pt-10 pb-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-0">
        <motion.div style={{ y: textY }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2.5 border border-cyan-glow/25 bg-cyan-glow/[0.04] px-3 py-1.5 font-mono text-[10.5px] tracking-[0.2em] text-cyan-glow uppercase"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-glow opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-glow" />
            </span>
            {profile.availability}
          </motion.p>

          <h1 className="font-display mt-7 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.4rem]">
            {hero.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.14, ease }}
                >
                  {i === 1 ? (
                    <>
                      Through <span className="text-cyan-glow">BIM.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-mist-300 text-pretty"
          >
            {hero.supporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-7 border-l border-cyan-glow/40 pl-4"
          >
            <p className="font-display text-base font-medium text-white">{profile.name}</p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-cyan-glow/90 uppercase">
              {profile.designation.join("  |  ")}
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-mist-400">{hero.intro}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="/#projects" icon={<ArrowRight className="h-4 w-4" />}>
              Explore My Projects
            </Button>
            <Button href="/#contact" variant="outline">
              Hire Me / Let&apos;s Collaborate
            </Button>
            <div className="flex items-center gap-1">
              <Button href={profile.cvPath} download variant="ghost" icon={<Download className="h-4 w-4" />} className="px-3">
                Download CV
              </Button>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="grid h-11 w-11 place-items-center border border-white/15 text-mist-200 transition-colors hover:border-cyan-glow hover:text-cyan-glow"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual — Three.js BIM model (SVG fallback) */}
        <motion.div
          style={{ y: visualY, opacity: visualOpacity }}
          className="relative -mx-5 h-[380px] sm:mx-0 sm:h-[520px] lg:h-[680px]"
        >
          <HeroVisual />
          {/* viewport HUD */}
          <div className="pointer-events-none absolute top-4 right-4 hidden font-mono text-[10px] leading-5 tracking-[0.16em] text-mist-400 uppercase sm:block" aria-hidden="true">
            <p>View · 3D Iso / Orbit</p>
            <p>Disc · STR + MEP</p>
            <p className="text-cyan-glow">Status · Coordinated</p>
          </div>
        </motion.div>
      </div>

      {/* Bottom technical strip */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 font-mono text-[10px] tracking-[0.18em] text-mist-400 uppercase sm:px-8">
          <span className="hidden sm:inline">{profile.location}</span>
          <a href="#about" className="flex items-center gap-2 transition-colors hover:text-cyan-glow">
            Scroll <span className="inline-block animate-bounce">↓</span>
          </a>
          <span>{profile.specialism.split(" · ")[1]}</span>
        </div>
      </div>
    </section>
  );
}
