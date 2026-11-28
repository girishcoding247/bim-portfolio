import { reasons } from "@/content/why";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyMe() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="bp-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          label="Why Work With Me"
          title="Reliable models, measurable outcomes."
          intro="No inflated promises — just the qualities clients and teams can verify in the work."
          align="center"
        />
        <div className="mt-16 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.06} className="h-full">
              <div className="group relative h-full bg-ink-900 p-8 transition-colors duration-300 hover:bg-ink-850">
                <span className="text-cyan-glow">
                  <Icon name={r.icon} className="h-7 w-7" />
                </span>
                <h3 className="font-display mt-6 text-lg font-semibold text-white">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{r.body}</p>
                <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-cyan-glow">
                  <span className="h-px w-5 bg-cyan-glow/60" aria-hidden="true" />
                  {r.proof}
                </p>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-cyan-glow transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
