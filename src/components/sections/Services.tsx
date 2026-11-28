import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/services";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="relative bg-paper py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            label="Services"
            title={["What I deliver", "for contractors,", "consultants & owners."]}
          />
          <Reveal className="max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.16em] text-muted uppercase">
            Freelance packages or embedded support for your team — working across time zones from India.
          </Reveal>
        </div>

        <div className="mt-20 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.05} className="h-full">
              <Link
                href="/#contact"
                data-cursor="hover"
                className="group relative flex h-full min-h-[300px] flex-col border-r border-b border-line p-7 transition-colors duration-700 hover:bg-surface sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="text-ink transition-colors duration-500 group-hover:text-accent-ink">
                    <Icon name={s.icon} className="line-icon h-7 w-7" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display mt-auto pt-12 text-2xl leading-tight font-medium tracking-tight">{s.title}</h3>
                <p className="mt-4 text-[14px] leading-relaxed text-muted">{s.description}</p>
                <p className="mt-6 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-muted uppercase">
                  {s.deliverables.join(" · ")}
                </p>
                <ArrowUpRight className="absolute top-7 right-7 h-4 w-4 text-accent-ink opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:top-9 sm:right-9" aria-hidden="true" />
                {s.core && <span className="absolute right-7 bottom-7 h-1.5 w-1.5 rounded-full bg-accent sm:right-9 sm:bottom-9" title="Core specialism" />}
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" /> Core specialism
        </p>
      </div>
    </section>
  );
}
