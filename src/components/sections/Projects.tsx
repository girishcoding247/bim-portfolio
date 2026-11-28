"use client";

import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { projects, type Project } from "@/content/projects";
import { ProjectMedia } from "@/components/visuals/ProjectMedia";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Image reveal: the frame opens from a horizontal wipe the first time it enters view.
 * The observer watches an unclipped wrapper — a clipped element reports no visible
 * area, so it would never trigger its own reveal.
 */
function RevealFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <div ref={ref} className={className}>
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
        animate={{ clipPath: inView ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
        transition={{ duration: 1.3, ease: [0.77, 0, 0.175, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function ProjectRow({ p, index, onHover }: { p: Project; index: number; onHover: (p: Project | null) => void }) {
  const flip = index % 2 === 1;
  return (
    <article className="grid gap-8 border-t border-line py-14 sm:py-20 lg:grid-cols-12 lg:gap-12" onMouseEnter={() => onHover(p)} onMouseLeave={() => onHover(null)}>
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Link href={`/projects/${p.slug}`} data-cursor="hover" className="group relative block">
          <div className="relative aspect-[16/11] overflow-hidden bg-surface">
            <RevealFrame className="absolute inset-0">
              <div className="absolute inset-0 transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]">
                <ProjectMedia project={p} sizes="(min-width:1024px) 60vw, 100vw" />
              </div>
            </RevealFrame>
            <span className="absolute top-4 left-4 bg-paper/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-ink uppercase">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </Link>
      </div>

      <div className={`flex flex-col justify-between lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div>
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">{p.category}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href={`/projects/${p.slug}`} className="group mt-4 block">
              <h3 className="font-display text-3xl leading-[1.05] font-medium tracking-[-0.03em] text-ink sm:text-4xl">
                <span className="link-line">{p.title}</span>
              </h3>
            </Link>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-3 text-sm text-muted">
              {p.client} · {p.sector}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 text-[15px] leading-relaxed text-ink-soft text-pretty">{p.summary}</p>
          </Reveal>
        </div>

        <Reveal delay={0.26} className="mt-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 text-sm">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">My role</dt>
              <dd className="mt-1.5 text-ink">{p.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Software</dt>
              <dd className="mt-1.5 text-ink">{p.software.join(", ")}</dd>
            </div>
          </dl>
          <Link href={`/projects/${p.slug}`} className="link-line mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
            View case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </article>
  );
}

/** Floating preview that follows the pointer while a project row is hovered (desktop). */
function FloatingPreview({ project }: { project: Project | null }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 26 });
  const sy = useSpring(y, { stiffness: 200, damping: 26 });

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 hidden lg:block"
      onPointerMove={(e) => {
        x.set(e.clientX + 24);
        y.set(e.clientY - 120);
      }}
    >
      <AnimatePresence>
        {project && (
          <motion.div
            key={project.slug}
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 w-[260px] overflow-hidden bg-surface shadow-[0_30px_60px_-30px_rgb(23_25_22/0.35)]"
          >
            <div className="relative aspect-[4/3]">
              <ProjectMedia project={project} sizes="260px" />
            </div>
            <p className="border-t border-line px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink uppercase">{project.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Projects() {
  const [hovered, setHovered] = useState<Project | null>(null);
  return (
    <section id="projects" className="relative bg-paper py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionHeading
          index="05"
          label="Featured projects"
          title={["Delivered across", "semiconductor, pharma", "& industrial plant."]}
          intro="Five programmes from my delivered portfolio. Open a case study for scope, responsibilities, deliverables and software."
        />
        <div className="mt-16">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} index={i} onHover={setHovered} />
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
      <FloatingPreview project={hovered} />
    </section>
  );
}
