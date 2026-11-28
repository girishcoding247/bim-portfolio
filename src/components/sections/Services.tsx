import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/services";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="relative bg-white py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Services"
            title="BIM services for contractors, consultancies and owners."
            intro="Available as freelance packages or embedded support for your project team, working across time zones from India."
            tone="light"
          />
          <Reveal className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-graphite-500 uppercase">
            <span className="h-2 w-2 bg-cyan-deep" /> Core specialism
            <span className="ml-3 h-2 w-2 border border-graphite-500/50" /> Also offered
          </Reveal>
        </div>

        <div className="mt-14 grid border-t border-l border-ink-900/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 5) * 0.05} className="h-full">
              <Link
                href={`/#contact`}
                className="group relative flex h-full flex-col border-r border-b border-ink-900/10 p-6 transition-colors duration-300 hover:bg-ink-950 focus-visible:bg-ink-950 focus-visible:outline-none"
                aria-label={`${s.title} — enquire`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center text-cyan-deep transition-colors group-hover:text-cyan-glow">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <span
                    className={s.core ? "h-2 w-2 bg-cyan-deep group-hover:bg-cyan-glow" : "h-2 w-2 border border-graphite-500/50"}
                    title={s.core ? "Core specialism" : "Also offered"}
                  />
                </div>
                <h3 className="font-display mt-6 text-[1.05rem] leading-snug font-semibold transition-colors group-hover:text-white">
                  {s.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-graphite-500 transition-colors group-hover:text-mist-400">
                  {s.description}
                </p>
                <p className="mt-5 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-graphite-500/80 uppercase transition-colors group-hover:text-cyan-glow/80">
                  {s.deliverables.join(" · ")}
                </p>
                <ArrowUpRight className="absolute right-5 bottom-5 h-4 w-4 text-cyan-glow opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
