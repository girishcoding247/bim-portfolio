import { experience } from "@/content/experience";
import { content } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative bg-paper py-24 text-ink-900 sm:py-32">
      <div className="bp-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Professional Experience"
          title="From project lead to lead Plant 3D administrator."
          tone="light"
        />

        <ol className="relative mt-16 space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-ink-900/15 lg:before:left-[calc(25%+7px)]">
          {experience.map((job, i) => (
            <li key={job.company + job.period} className="relative grid gap-6 pl-10 lg:grid-cols-[25%_1fr] lg:pl-0">
              {/* node */}
              <span
                className="absolute top-1.5 left-0 grid h-[15px] w-[15px] place-items-center border border-cyan-deep bg-paper lg:left-[25%]"
                aria-hidden="true"
              >
                <span className={job.current ? "h-[7px] w-[7px] bg-cyan-deep" : "h-[5px] w-[5px] bg-ink-900/30"} />
              </span>

              <Reveal className="lg:pr-12 lg:text-right">
                <p className="font-mono text-[11px] tracking-[0.16em] text-cyan-deep uppercase">{job.period}</p>
                <p className="font-display mt-2 text-lg font-semibold">{job.company}</p>
                {content(job.location) && <p className="mt-0.5 text-sm text-graphite-500">{content(job.location)}</p>}
                {job.current && (
                  <span className="mt-3 inline-block border border-cyan-deep/40 bg-cyan-deep/[0.06] px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-cyan-deep uppercase">
                    Current
                  </span>
                )}
              </Reveal>

              <Reveal delay={0.08} className="lg:pl-12">
                <article className="border border-ink-900/10 bg-white p-6 shadow-[0_1px_0_rgb(8_17_31/0.04)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgb(8_17_31/0.35)] sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-balance">{job.title}</h3>
                  <p className="mt-2 leading-relaxed text-graphite-500">{job.summary}</p>

                  <h4 className="mt-6 font-mono text-[10.5px] tracking-[0.18em] text-ink-900/60 uppercase">Responsibilities</h4>
                  <ul className="mt-3 space-y-2.5">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-[14.5px] leading-relaxed text-graphite-500">
                        <span className="mt-[9px] h-px w-3 shrink-0 bg-cyan-deep" aria-hidden="true" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  {job.highlights.length > 0 && (
                    <>
                      <h4 className="mt-6 font-mono text-[10.5px] tracking-[0.18em] text-ink-900/60 uppercase">Key contributions</h4>
                      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                        {job.highlights.map((h) => (
                          <li key={h} className="border-l-2 border-cyan-deep bg-paper px-4 py-3 text-sm font-medium text-ink-900">
                            {h}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {job.projects.length > 0 && (
                    <p className="mt-6 text-sm text-graphite-500">
                      <span className="font-mono text-[10.5px] tracking-[0.18em] text-ink-900/60 uppercase">Projects · </span>
                      {job.projects.join(" · ")}
                    </p>
                  )}
                </article>
              </Reveal>
              <span className="sr-only">{i + 1} of {experience.length}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
