import { skillGroups, software } from "@/content/skills";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="bp-grid-dark mask-radial absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Skills & Software"
          title="A toolset built around plant, piping and coordination."
          intro="Every skill listed here is one I've applied on delivered projects — described by how I use it, not by an arbitrary percentage."
        />

        {/* Software toolbelt */}
        <Reveal className="mt-14">
          <ul className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {software.map((s, i) => (
              <li key={s.name} className="group relative bg-ink-900 p-5 transition-colors duration-300 hover:bg-ink-850">
                <span className="font-mono text-[10px] tracking-[0.2em] text-mist-400">
                  SW-{String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display mt-3 text-[1.05rem] font-semibold text-white">{s.name}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-mist-400">{s.context}</p>
                <span className="absolute top-5 right-5 h-1.5 w-1.5 bg-cyan-glow/40 transition-colors group-hover:bg-cyan-glow" aria-hidden="true" />
              </li>
            ))}
            <li className="hidden bg-ink-900 p-5 lg:block" aria-hidden="true">
              <span className="font-mono text-[10px] tracking-[0.2em] text-mist-400">SW-+</span>
              <p className="mt-3 font-mono text-xs leading-relaxed text-mist-400/80">
                Codes: ASME B31.3 · B31.1
                <br />
                ASHRAE · SMACNA
              </p>
            </li>
          </ul>
        </Reveal>

        {/* Skill groups */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.code} delay={(i % 3) * 0.08}>
              <article className="corner-ticks group h-full border border-white/[0.08] bg-ink-900/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-glow/30 hover:bg-ink-900">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center border border-cyan-glow/30 bg-cyan-glow/[0.06] text-cyan-glow">
                    <Icon name={g.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-mist-400">{g.code}</span>
                </div>
                <h3 className="font-display mt-6 text-lg font-semibold text-white">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{g.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <li key={item} className="border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[12px] text-mist-200 transition-colors group-hover:border-cyan-glow/20">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
