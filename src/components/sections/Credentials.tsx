import { Award, BadgeCheck, GraduationCap, Handshake, ArrowUpRight } from "lucide-react";
import { credentials, type Credential } from "@/content/credentials";
import { siteConfig } from "@/content/site";
import { cn, content } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<Credential["kind"], typeof Award> = {
  Education: GraduationCap,
  Certification: BadgeCheck,
  Training: Award,
  Affiliation: Handshake,
};

export function Credentials() {
  const items = credentials.filter((c) => !c.placeholder || siteConfig.showPlaceholders);
  return (
    <section id="credentials" className="relative bg-white py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="06" label="Certifications & Education" title="Qualifications behind the models." tone="light" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => {
            const I = icons[c.kind];
            const issuer = content(c.issuer);
            return (
              <Reveal key={c.title} delay={(i % 3) * 0.06} className="h-full">
                <article
                  className={cn(
                    "group flex h-full flex-col border p-6 transition-all duration-300",
                    c.placeholder
                      ? "border-dashed border-cyan-deep/50 bg-cyan-deep/[0.03]"
                      : "border-ink-900/10 hover:-translate-y-0.5 hover:border-cyan-deep/40 hover:shadow-[0_20px_50px_-30px_rgb(8_17_31/0.4)]",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center bg-ink-950 text-cyan-glow">
                      <I className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-graphite-500 uppercase">
                      {c.placeholder ? "Placeholder" : c.kind}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-[1.05rem] leading-snug font-semibold text-balance">{c.title}</h3>
                  {issuer && <p className={cn("mt-1.5 text-sm", issuer.startsWith("TODO") ? "text-cyan-deep" : "text-graphite-500")}>{issuer}</p>}
                  {c.detail && <p className="mt-3 text-sm leading-relaxed text-graphite-500">{c.detail}</p>}
                  <div className="mt-auto flex items-center justify-between pt-5">
                    {c.period && <span className="font-mono text-[11px] tracking-[0.14em] text-cyan-deep uppercase">{c.period}</span>}
                    {c.credentialUrl && (
                      <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-ink-900 underline-offset-4 hover:underline">
                        Verify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
