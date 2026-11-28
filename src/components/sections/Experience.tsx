"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { experience } from "@/content/experience";
import { content } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Annotation } from "@/components/ui/Sketch";

/** Vertical timeline: the spine draws down as you scroll (GSAP ScrollTrigger scrub). */
export function Experience() {
  const wrap = useRef<HTMLDivElement>(null);
  const spine = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrap.current || !spine.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: { trigger: wrap.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
        ScrollTrigger.create({
          trigger: node,
          start: "top 62%",
          onEnter: () => node.setAttribute("data-lit", "true"),
          onLeaveBack: () => node.setAttribute("data-lit", "false"),
        });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative border-t border-line bg-paper-2 py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionHeading
          index="06"
          label="Experience"
          title={["From project lead to", "Plant 3D", "administrator."]}
        />

        <div ref={wrap} className="relative mt-24 lg:mt-32">
          {/* spine */}
          <div className="absolute top-0 bottom-0 left-[7px] w-px bg-line lg:left-[calc(33%+7px)]" aria-hidden="true">
            <div ref={spine} className="h-full w-px origin-top bg-ink" />
          </div>

          <ol className="space-y-24">
            {experience.map((job, i) => (
              <li key={job.company + job.period} className="relative grid gap-8 pl-12 lg:grid-cols-[33%_1fr] lg:gap-0 lg:pl-0">
                <span
                  data-node
                  data-lit="false"
                  className="absolute top-2 left-0 grid h-[15px] w-[15px] place-items-center rounded-full border border-ink bg-paper transition-colors duration-700 data-[lit=true]:border-accent data-[lit=true]:bg-accent lg:left-[33%]"
                  aria-hidden="true"
                />

                <Reveal className="lg:pr-16 lg:text-right">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-accent-ink uppercase">{job.period}</p>
                  <p className="font-display mt-3 text-2xl font-medium tracking-tight">{job.company}</p>
                  {content(job.location) && <p className="mt-1 text-sm text-muted">{content(job.location)}</p>}
                  {job.current && (
                    <span className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-ink uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" /> Current role
                    </span>
                  )}
                </Reveal>

                <Reveal delay={0.08} className="lg:pl-16">
                  <h3 className="font-display text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">{job.title}</h3>
                  <p className="mt-5 text-[15px] leading-relaxed text-ink-soft text-pretty">{job.summary}</p>

                  <p className="mt-10 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Responsibilities</p>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-4 py-3.5 text-[14px] leading-relaxed text-ink-soft">
                        <span className="mt-[10px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  {job.highlights.length > 0 && (
                    <>
                      <p className="mt-10 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Technical achievements</p>
                      <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                        {job.highlights.map((h, k) => (
                          <li key={h} className="border-t border-ink pt-4">
                            <Annotation label={`0${k + 1}`} value={h} />
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {job.projects.length > 0 && (
                    <p className="mt-10 text-sm text-muted">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Projects — </span>
                      {job.projects.join(" · ")}
                    </p>
                  )}
                </Reveal>
                <span className="sr-only">
                  Role {i + 1} of {experience.length}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
