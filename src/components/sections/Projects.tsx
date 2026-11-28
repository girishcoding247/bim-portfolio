import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProjectMedia } from "@/components/visuals/ProjectMedia";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="relative bg-ink-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Featured Projects"
          title="Delivered across semiconductor, pharma and industrial plant."
          intro="A selection of programmes I've contributed to. Open any project for scope, responsibilities, deliverables and software."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((p, i) => {
            const featured = i < 2;
            return (
              <Reveal key={p.slug} delay={(i % 3) * 0.08} className={cn(featured ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2 lg:col-span-2")}>
                <TiltCard className="h-full">
                <Link
                  href={`/projects/${p.slug}`}
                  className="group corner-ticks relative block h-full overflow-hidden border border-white/[0.08] bg-ink-900 transition-colors duration-500 hover:border-cyan-glow/40 focus-visible:outline-2 focus-visible:outline-cyan-glow"
                >
                  <div className={cn("relative overflow-hidden", featured ? "aspect-[16/10]" : "aspect-[4/3]")}>
                    <ProjectMedia project={p} className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" sizes={featured ? "(min-width:1024px) 600px, 100vw" : "(min-width:1024px) 400px, 100vw"} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />
                    <span className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.2em] text-mist-200">
                      PRJ-{String(i + 1).padStart(3, "0")}
                    </span>
                  </div>
                  <div className="relative p-6 sm:p-7">
                    <p className="font-mono text-[10.5px] tracking-[0.18em] text-cyan-glow uppercase">{p.category}</p>
                    <h3 className="font-display mt-2.5 text-xl font-semibold text-white sm:text-[1.4rem]">{p.title}</h3>
                    <p className="mt-1 text-sm text-mist-400">
                      {p.client} · {p.sector}
                    </p>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-mist-300">{p.summary}</p>
                    <div className="mt-6 flex items-end justify-between gap-4">
                      <ul className="flex flex-wrap gap-1.5">
                        {p.software.map((s) => (
                          <li key={s} className="border border-white/10 px-2 py-0.5 font-mono text-[10.5px] text-mist-300">
                            {s}
                          </li>
                        ))}
                      </ul>
                      <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/15 text-white transition-all duration-300 group-hover:border-cyan-glow group-hover:bg-cyan-glow group-hover:text-ink-950">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
