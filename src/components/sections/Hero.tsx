"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { hero, profile } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MaskText } from "@/components/ui/MaskText";
import { Annotation, SketchArrow, SketchUnderline } from "@/components/ui/Sketch";
import { HeroVisual } from "@/components/visuals/HeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section ref={ref} id="home" className="relative min-h-[100svh] overflow-hidden bg-paper pt-24 pb-10 sm:pb-14">
      <div className="bp-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[calc(100svh-8rem)] max-w-[1400px] grid-rows-[auto_1fr_auto] gap-8 px-5 sm:px-10">
        {/* Technical label row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center justify-between gap-6 border-b border-line pb-4 font-mono text-[10px] tracking-[0.2em] text-muted uppercase"
        >
          <span className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for projects
          </span>
          <span className="hidden sm:block">Sheet 01 / 07 — Home</span>
          <span className="hidden md:block">{profile.location}</span>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10">
            <MaskText
              as="h1"
              delay={0.25}
              lines={["Engineering", "the future,", <span key="bim" className="relative inline-block">through <span className="text-accent">BIM.</span><SketchUnderline delay={1.4} /></span>]}
              className="font-display text-[3.2rem] leading-[0.95] font-medium tracking-[-0.045em] text-ink sm:text-[5.4rem] lg:text-[6.2rem] xl:text-[7rem]"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1, ease }}
              className="mt-9 max-w-md text-[1.05rem] leading-relaxed text-muted text-pretty sm:text-lg"
            >
              {hero.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.15, ease }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href="/#tutorials" icon={<ArrowUpRight className="h-4 w-4" />}>
                Watch the tutorials
              </Button>
              <Button href="/#contact" variant="outline">
                Contact me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6"
            >
              <Annotation label="Role" value={profile.designation[0]} />
              <Annotation label="Specialism" value="Piping · MEP · Coordination" delay={0.1} />
            </motion.div>
          </motion.div>

          {/* 3D visual */}
          <motion.div style={{ y: visualY }} className="relative h-[52svh] min-h-[360px] lg:h-[72svh]">
            <HeroVisual />
            <div className="pointer-events-none absolute right-0 bottom-6 hidden items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-muted uppercase lg:flex">
              <SketchArrow className="h-10 w-16" flip />
              <span>Move to explore</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom rule */}
        <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
          <span>{profile.designation.slice(0, 2).join(" — ")}</span>
          <a href="#about" className="link-line flex items-center gap-2 text-ink">
            Scroll
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
