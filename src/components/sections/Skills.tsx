import { skillGroups, software } from "@/content/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Annotation, Draw } from "@/components/ui/Sketch";
import { Icon } from "@/lib/icons";

/** Technical sketch: an isometric pipe run with callouts that draw in on scroll. */
function PipeSketch() {
  return (
    <svg viewBox="0 0 520 360" className="h-full w-full text-ink" role="img" aria-label="Technical line sketch of an isometric process pipe run with valve and support callouts">
      <Draw d="M40 250 L 200 250 L 260 190 L 420 190" strokeWidth={2} delay={0.1} />
      <Draw d="M40 280 L 200 280 L 260 220 L 420 220" strokeWidth={1} delay={0.3} className="text-accent" />
      <Draw d="M200 250 L 200 280 M260 190 L 260 220 M420 190 L 420 220" strokeWidth={1} delay={0.5} />
      <Draw d="M300 175 L 300 150 M300 150 L 340 150" strokeWidth={0.9} delay={0.8} />
      <Draw d="M318 176 L 318 130" strokeWidth={0.9} delay={0.9} />
      <Draw d="M336 200 L 336 110" strokeWidth={0.9} delay={1} />
      <circle cx="300" cy="190" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <Draw d="M122 250 L 122 300 M122 300 L 150 300" strokeWidth={0.9} delay={1.2} className="text-accent" />
      <text x="158" y="304" fontSize="10" fill="currentColor" className="font-mono" style={{ letterSpacing: "0.16em" }}>PCW SUPPLY Ø150</text>
      <text x="344" y="146" fontSize="10" fill="currentColor" className="font-mono" style={{ letterSpacing: "0.16em" }}>VALVE V-14</text>
      <text x="40" y="330" fontSize="10" fill="currentColor" className="font-mono" style={{ letterSpacing: "0.16em" }}>FIG. 02 — ISOMETRIC, NTS</text>
    </svg>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-line bg-paper-2 py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <SectionHeading
            index="03"
            label="Expertise"
            title={["Software and", "skills, used on", "live projects."]}
            intro="Every item here is something I have applied on delivered work — described by how I use it, not by a percentage bar."
          />
          <Reveal className="aspect-[520/360] w-full bg-paper p-6 sm:p-10">
            <PipeSketch />
          </Reveal>
        </div>

        {/* Software */}
        <ul className="mt-24 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {software.map((s, i) => (
            <Reveal key={s.name} delay={(i % 4) * 0.05} className="h-full">
              <li className="group relative h-full bg-paper p-7 transition-colors duration-700 hover:bg-ink hover:text-paper">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted transition-colors group-hover:text-accent">
                  SW—{String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display mt-10 text-xl font-medium tracking-tight">{s.name}</p>
                <p className="mt-2 text-[13px] leading-snug text-muted transition-colors group-hover:text-paper/70">{s.context}</p>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-700 group-hover:w-full" aria-hidden="true" />
              </li>
            </Reveal>
          ))}
        </ul>

        {/* Skill groups */}
        <div className="mt-px grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.code} delay={(i % 3) * 0.06} className="h-full">
              <TiltCard className="group relative h-full bg-paper p-8 transition-colors duration-700 hover:bg-surface sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="text-accent-ink">
                    <Icon name={g.icon} className="line-icon h-6 w-6" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{g.code}</span>
                </div>
                <h3 className="font-display mt-10 text-xl font-medium tracking-tight">{g.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{g.summary}</p>
                <ul className="mt-7 space-y-2.5 border-t border-line pt-6">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] text-ink-soft">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-10">
          <Annotation label="Codes" value="ASME B31.3 · ASME B31.1 · ASHRAE · SMACNA" />
          <Annotation label="Design automation" value="AutoLISP · Python" delay={0.1} />
        </div>
      </div>
    </section>
  );
}
