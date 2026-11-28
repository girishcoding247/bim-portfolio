import Link from "next/link";
import { navLinks, profile } from "@/content/site";
import { Year } from "@/components/ui/Year";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-medium tracking-tight text-ink">{profile.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{profile.specialism}.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 text-sm">
          {navLinks.map((l) => (
            <li key={l.id}>
              <Link href={l.href} className="link-line text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-3 text-sm">
          <li>
            <a href={`mailto:${profile.email}`} className="link-line text-ink">
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a href={profile.cvPath} download className="link-line text-ink">
              Download CV
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-5 font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:flex-row sm:justify-between sm:px-10">
          <span>
            © <Year /> {profile.name}
          </span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
