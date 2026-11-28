import { about, profile, stats } from "@/content/site";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Annotation, Draw, SketchUnderline } from "@/components/ui/Sketch";
import { reasons } from "@/content/why";
import { Icon } from "@/lib/icons";
import Image from "next/image";

/** Hand-drawn technical portrait: a drafting compass and a section line, drawn in on scroll. */
function TechnicalPortrait() {
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full text-ink" role="img" aria-label="Pencil technical drawing of a drafting compass over a building section">
      <rect x="0" y="0" width="400" height="500" fill="#fbfaf6" />
      <g className="text-line">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" x2="400" y1={i * 56} y2={i * 56} stroke="currentColor" strokeWidth="1" />
        ))}
      </g>
      <Draw d="M40 430 L 360 430" strokeWidth={1.2} delay={0.2} />
      <Draw d="M60 430 L 60 180 L 130 120 L 130 430" strokeWidth={1.2} delay={0.5} />
      <Draw d="M130 430 L 130 240 L 230 240 L 230 430" strokeWidth={1.2} delay={0.8} />
      <Draw d="M230 430 L 230 150 L 330 150 L 330 430" strokeWidth={1.2} delay={1.1} />
      <Draw d="M20 340 C 120 300, 280 380, 380 330" strokeWidth={0.9} delay={1.4} className="text-accent" />
      {/* compass */}
      <Draw d="M210 40 L 176 220" strokeWidth={1.4} delay={0.6} />
      <Draw d="M210 40 L 244 220" strokeWidth={1.4} delay={0.7} />
      <Draw d="M210 40 L 210 14" strokeWidth={1.4} delay={0.9} />
      <Draw d="M176 220 L 170 260" strokeWidth={1.2} delay={1.2} />
      <Draw d="M244 220 L 262 252" strokeWidth={1.2} delay={1.3} className="text-accent" />
      <Draw d="M192 150 L 228 150" strokeWidth={0.8} delay={1.5} />
      <circle cx="210" cy="40" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <Draw d="M300 80 C 340 60, 360 100, 330 120" strokeWidth={0.9} delay={1.6} className="text-accent" />
      <text x="28" y="462" fontSize="11" fill="currentColor" className="font-mono" style={{ letterSpacing: "0.18em" }}>
        FIG. 01 — SECTION A–A
      </text>
    </svg>
  );
}

export function About() {
  return (
    <section id="about" className="relative bg-paper py-28 sm:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface">
              {profile.photo ? (
                <Image src={profile.photo} alt={`Portrait of ${profile.name}`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              ) : (
                <TechnicalPortrait />
              )}
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
              {profile.photo ? profile.name : "Technical drawing — portrait placeholder"}
            </p>
          </Reveal>
        </div>

        <div>
          <SectionHeading index="02" label="About" title={["Precision-modelled", "systems, coordinated", "before they reach site."]} />

          <div className="mt-14 space-y-6 text-[1.05rem] leading-[1.75] text-ink-soft">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-pretty">{p}</p>
              </Reveal>
            ))}
          </div>

          {/* Counters */}
          <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-line pt-12 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <p className="font-display text-5xl font-medium tracking-tight text-ink sm:text-6xl">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix.trim()} />
                </p>
                <p className="mt-3 text-[13px] leading-snug text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>

          {/* Highlights */}
          <dl className="mt-16 grid gap-8 border-t border-line pt-12 sm:grid-cols-2">
            {about.highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.05}>
                <Annotation label={h.label} value={h.value} />
              </Reveal>
            ))}
          </dl>

          {/* Principles */}
          <div className="mt-20">
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">How I work</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {reasons.map((r) => (
                <li key={r.title} className="group grid grid-cols-[auto_1fr] gap-6 py-6 transition-colors duration-500 hover:bg-surface sm:grid-cols-[auto_1fr_auto] sm:items-center">
                  <span className="text-ink transition-colors duration-500 group-hover:text-accent-ink">
                    <Icon name={r.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-medium">{r.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{r.body}</p>
                  </div>
                  <p className="hidden font-mono text-[10px] tracking-[0.12em] text-muted uppercase sm:block">{r.proof}</p>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-12 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
            <span className="relative inline-block">
              {profile.availability}
              <SketchUnderline />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
