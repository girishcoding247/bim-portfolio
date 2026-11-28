import { ArrowUpRight, Clock, Download, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/content/site";
import { LinkedInIcon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const channels = [
    { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { Icon: LinkedInIcon, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin, external: true },
    ...(profile.showPhone ? [{ Icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` }] : []),
    { Icon: MapPin, label: "Location", value: profile.location },
    { Icon: Clock, label: "Time zone", value: `${profile.timezone} · Notice period ${profile.noticePeriod}` },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="bp-grid-dark mask-fade-y absolute inset-0" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-electric/[0.08] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            index="08"
            label="Contact"
            title="Let's coordinate your next project."
            intro="Whether you need BIM support on a live project or you're hiring for your team, tell me what you're working on and I'll get back to you."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {channels.map(({ Icon, label, value, href, ...c }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/10 text-cyan-glow">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-mist-400 uppercase">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        {...("external" in c && c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group inline-flex items-center gap-1 truncate text-[15px] text-white transition-colors hover:text-cyan-glow"
                      >
                        {value}
                        {"external" in c && c.external && <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" aria-hidden="true" />}
                      </a>
                    ) : (
                      <p className="text-[15px] text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={profile.cvPath}
              download
              className="mt-8 inline-flex items-center gap-2 text-sm text-mist-200 underline-offset-4 transition-colors hover:text-cyan-glow hover:underline"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download my CV (PDF)
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
