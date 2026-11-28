import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { content } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskText } from "@/components/ui/MaskText";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectMedia } from "@/components/visuals/ProjectMedia";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, url: `/projects/${p.slug}` },
  };
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">{title}</h2>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {items.map((i) => (
          <li key={i} className="flex gap-4 py-4 leading-relaxed text-ink-soft">
            <span className="mt-[11px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  const meta = [
    { k: "Client", v: project.client },
    { k: "Sector", v: project.sector },
    { k: "Location", v: content(project.location) },
    { k: "Year", v: content(project.year) },
    { k: "My role", v: project.role },
  ].filter((m) => m.v);

  return (
    <article className="bg-paper">
      <header className="relative pt-36 pb-16 sm:pt-44">
        <div className="bp-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
          <Link href="/#projects" className="link-line inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All projects
          </Link>
          <p className="mt-12 font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">
            {String(idx + 1).padStart(2, "0")} — {project.category}
          </p>
          <MaskText
            as="h1"
            lines={[project.title]}
            delay={0.1}
            className="font-display mt-5 max-w-5xl text-[2.8rem] leading-[1] font-medium tracking-[-0.04em] text-ink sm:text-7xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{project.summary}</p>
          </Reveal>

          <Reveal delay={0.25}>
            <dl className="mt-14 grid grid-cols-2 border-t border-line md:grid-cols-5">
              {meta.map((m) => (
                <div key={m.k} className="border-b border-line py-5 pr-4">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">{m.k}</dt>
                  <dd className="mt-2 text-sm text-ink">{m.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.3} className="relative mt-14 aspect-[16/8] overflow-hidden bg-surface">
            <ProjectMedia project={project} priority sizes="(min-width: 1280px) 1280px, 100vw" />
          </Reveal>
        </div>
      </header>

      <section className="pb-28 sm:pb-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-24">
          <div className="space-y-16">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Project overview</p>
              <p className="font-display mt-5 text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl">{project.overview}</p>
            </Reveal>
            <div className="grid gap-14 sm:grid-cols-2">
              <Reveal>
                <List title="Project scope" items={project.scope} />
              </Reveal>
              <Reveal delay={0.06}>
                <List title="Role & responsibilities" items={project.responsibilities} />
              </Reveal>
            </div>
          </div>

          <aside className="space-y-12 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Deliverables</h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {project.deliverables.map((d) => (
                  <li key={d} className="py-3.5 text-sm font-medium text-ink">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Software</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.software.map((s) => (
                  <li key={s} className="border border-line px-3 py-1.5 font-mono text-[11px] text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="bg-ink p-8 text-paper">
              <p className="font-display text-2xl font-medium tracking-tight">Need similar work delivered?</p>
              <p className="mt-3 text-sm text-paper/70">Share your scope and I&apos;ll reply with an approach and timeline.</p>
              <Magnetic>
                <Link href="/#contact" className="group mt-7 inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper">
                  Discuss a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Magnetic>
            </Reveal>
          </aside>
        </div>
      </section>

      <Link href={`/projects/${next.slug}`} className="group block border-t border-line bg-paper-2">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-14 sm:px-10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Next project</p>
            <p className="font-display mt-3 text-3xl font-medium tracking-tight text-ink transition-colors duration-500 group-hover:text-accent-ink sm:text-5xl">
              {next.title}
            </p>
          </div>
          <span className="grid h-16 w-16 shrink-0 place-items-center border border-ink transition-all duration-500 group-hover:translate-x-1 group-hover:bg-accent group-hover:border-accent">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
