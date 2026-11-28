import { credentials, type Credential } from "@/content/credentials";
import { siteConfig } from "@/content/site";
import { content } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/** Education, certifications and training as a ruled index. */
export function Credentials() {
  const items = credentials.filter((c: Credential) => !c.placeholder || siteConfig.showPlaceholders);
  return (
    <div className="mt-32 border-t border-ink pt-12">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Education &amp; certifications</p>
      </Reveal>
      <ul className="mt-8 divide-y divide-line">
        {items.map((c, i) => {
          const issuer = content(c.issuer);
          return (
            <Reveal key={c.title} delay={i * 0.05}>
              <li className="group grid gap-3 py-6 transition-colors duration-500 hover:bg-surface sm:grid-cols-[120px_1fr_auto] sm:items-baseline sm:gap-8">
                <span className="font-mono text-[10px] tracking-[0.18em] text-accent-ink uppercase">{c.kind}</span>
                <div>
                  <p className="font-display text-lg font-medium leading-snug">{c.title}</p>
                  {issuer && <p className="mt-1 text-sm text-muted">{issuer}</p>}
                  {c.detail && <p className="mt-2 text-sm text-muted">{c.detail}</p>}
                </div>
                {c.period && <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase sm:text-right">{c.period}</span>}
              </li>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
