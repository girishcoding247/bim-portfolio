import Image from "next/image";
import { about, profile } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Portrait() {
  return (
    <div className="corner-ticks relative aspect-[4/5] w-full overflow-hidden border border-ink-900/10 bg-ink-900 [--tick-color:var(--color-cyan-deep)]">
      {profile.photo ? (
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes="(min-width: 1024px) 420px, 90vw"
          className="object-cover"
          priority={false}
        />
      ) : (
        // Placeholder until a photo is added in content/site.ts
        <div className="bp-grid-dark absolute inset-0 grid place-items-center">
          <div className="text-center">
            <span className="font-display block text-7xl font-semibold tracking-tight text-white/90">{profile.initials}</span>
            <span className="mt-3 block font-mono text-[10px] tracking-[0.2em] text-mist-400 uppercase">Portrait · to be added</span>
          </div>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink-950/90 to-transparent px-4 pt-10 pb-3 font-mono text-[10px] tracking-[0.16em] text-mist-200 uppercase">
        <span>{profile.name}</span>
        <span className="text-cyan-glow">IST · UTC+5:30</span>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative bg-paper py-24 text-ink-900 sm:py-32">
      <div className="bp-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none lg:self-start">
          <Portrait />
        </Reveal>

        <div>
          <SectionHeading index="01" label="About" title={about.title} tone="light" />
          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-graphite-500">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-pretty">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid border-t border-ink-900/10 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <div key={h.label} className="border-b border-ink-900/10 py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                  <dt className="font-mono text-[10.5px] tracking-[0.18em] text-cyan-deep uppercase">{h.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink-900">{h.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
