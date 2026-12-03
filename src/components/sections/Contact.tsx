"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/content/site";
import { LinkedInIcon } from "@/lib/icons";
import { MaskText } from "@/components/ui/MaskText";
import { Reveal } from "@/components/ui/Reveal";
import { Annotation, SketchUnderline } from "@/components/ui/Sketch";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const socials = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", value: "girishguptamep", href: profile.linkedin, external: true },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line bg-paper pt-28 pb-14 sm:pt-40">
      <div className="bp-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted">07</span>
          <span className="h-px w-12 bg-line" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Contact</span>
        </div>

        <MaskText
          as="h2"
          inView
          lines={["Let’s build something", <span key="p" className="relative inline-block text-accent-ink">precise<SketchUnderline delay={0.6} /></span>, "together."]}
          className="font-display mt-10 text-[3rem] leading-[0.98] font-medium tracking-[-0.045em] text-ink sm:text-[5.5rem] lg:text-[7.5rem]"
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="font-display text-2xl leading-snug font-medium tracking-tight text-ink text-balance sm:text-3xl">
                Whether you need BIM support on a live project or you are hiring for your team, tell me what you are building.
              </p>
            </Reveal>

            <ul className="mt-14 divide-y divide-line border-y border-line">
              {socials.map((s) => (
                <li key={s.label}>
                  <motion.a
                    href={s.href}
                    {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    data-cursor="hover"
                    className="group flex items-center justify-between py-6"
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">{s.label}</span>
                    <span className="flex items-center gap-2 text-lg text-ink transition-colors duration-500 group-hover:text-accent-ink">
                      {s.value} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </motion.a>
                </li>
              ))}
              <li className="flex items-center justify-between py-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Location</span>
                <span className="text-lg text-ink">{profile.location}</span>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
              <a href={profile.cvPath} download data-cursor="hover" className="link-line inline-flex items-center gap-2 text-sm font-medium text-ink">
                <Download className="h-4 w-4" aria-hidden="true" /> Download CV
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 text-sm font-medium text-ink">
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-8">
              <Annotation label="Time zone" value={profile.timezone} />
              <Annotation label="Notice period" value={profile.noticePeriod} delay={0.1} />
            </div>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>

        {/* Closing statement */}
        <div className="mt-32 flex flex-col gap-6 border-t border-ink pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display max-w-2xl text-2xl leading-snug font-medium tracking-tight text-ink sm:text-3xl">
            Accurate models. Clear coordination. Delivered on time.
          </p>
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">© {profile.name}</p>
        </div>
      </div>
    </section>
  );
}
