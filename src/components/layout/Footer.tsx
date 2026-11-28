import { ArrowUpRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import { navLinks, profile } from "@/content/site";
import { LinkedInIcon } from "@/lib/icons";
import { Year } from "@/components/ui/Year";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist-400">
            {profile.designation.join(" · ")}. {profile.specialism}.
          </p>
          <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-mist-400 uppercase">{profile.location}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-glow uppercase">Index</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className="text-mist-300 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-glow uppercase">Connect</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-mist-300 hover:text-white">
                <Mail className="h-4 w-4" aria-hidden="true" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mist-300 hover:text-white">
                <LinkedInIcon className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={profile.cvPath} download className="inline-flex items-center gap-2 text-mist-300 hover:text-white">
                <Download className="h-4 w-4" aria-hidden="true" /> Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[10px] tracking-[0.16em] text-mist-400 uppercase sm:flex-row sm:justify-between sm:px-8">
          <span>© <Year /> {profile.name}</span>
          <span>Sheet 01 of 01 · Rev A · Issued for collaboration</span>
        </div>
      </div>
    </footer>
  );
}
