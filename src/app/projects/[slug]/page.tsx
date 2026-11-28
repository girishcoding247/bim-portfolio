import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { content } from "@/lib/utils";
import { ProjectMedia } from "@/components/visuals/ProjectMedia";
import { Reveal } from "@/components/ui/Reveal";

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
      <h2 className="font-mono text-[11px] tracking-[0.2em] text-cyan-deep uppercase">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 leading-relaxed text-graphite-500">
            <span className="mt-[11px] h-px w-3 shrink-0 bg-cyan-deep" aria-hidden="true" />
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
    <article>
      {/* Header */}
      <header className="relative overflow-hidden bg-ink-950 pt-28 pb-16 sm:pt-36">
        <div className="bp-grid-dark mask-fade-y absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Link href="/#projects" className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-mist-400 uppercase transition-colors hover:text-cyan-glow">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All projects
          </Link>
          <Reveal>
            <p className="mt-10 font-mono text-[11px] tracking-[0.2em] text-cyan-glow uppercase">
              PRJ-{String(idx + 1).padStart(3, "0")} · {project.category}
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-white text-balance sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-300">{project.summary}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 border-t border-white/[0.08] md:grid-cols-5">
              {meta.map((m) => (
                <div key={m.k} className="border-b border-white/[0.08] py-5 pr-4">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-mist-400 uppercase">{m.k}</dt>
                  <dd className="mt-1.5 text-sm text-white">{m.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="corner-ticks relative mt-12 aspect-[16/8] overflow-hidden border border-white/[0.08]">
            <ProjectMedia project={project} priority sizes="(min-width: 1280px) 1216px, 100vw" />
          </Reveal>
        </div>
      </header>

      {/* Body */}
      <section className="bg-paper py-20 text-ink-900 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-14">
            <Reveal>
              <h2 className="font-mono text-[11px] tracking-[0.2em] text-cyan-deep uppercase">Project overview</h2>
              <p className="font-display mt-4 text-2xl leading-snug font-medium text-pretty sm:text-[1.7rem]">{project.overview}</p>
            </Reveal>
            <div className="grid gap-12 sm:grid-cols-2">
              <Reveal>
                <List title="Project scope" items={project.scope} />
              </Reveal>
              <Reveal delay={0.06}>
                <List title="Role & responsibilities" items={project.responsibilities} />
              </Reveal>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g) => (
                  <div key={g.src} className="relative aspect-[4/3] overflow-hidden border border-ink-900/10">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Reveal className="border border-ink-900/10 bg-white p-7">
              <h2 className="font-mono text-[11px] tracking-[0.2em] text-cyan-deep uppercase">Deliverables</h2>
              <ul className="mt-4 divide-y divide-ink-900/10">
                {project.deliverables.map((d) => (
                  <li key={d} className="py-3 text-sm font-medium">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.06} className="border border-ink-900/10 bg-white p-7">
              <h2 className="font-mono text-[11px] tracking-[0.2em] text-cyan-deep uppercase">Software</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.software.map((s) => (
                  <li key={s} className="bg-ink-950 px-3 py-1.5 font-mono text-[11px] text-cyan-glow">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="bg-ink-950 p-7 text-white">
              <p className="font-display text-lg font-semibold">Need similar work delivered?</p>
              <p className="mt-2 text-sm text-mist-400">Share your scope and I&apos;ll respond with an approach and timeline.</p>
              <Link href="/#contact" className="mt-5 inline-flex items-center gap-2 bg-cyan-glow px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-white">
                Discuss a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Next project */}
      <Link href={`/projects/${next.slug}`} className="group block border-t border-white/[0.06] bg-ink-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-12 sm:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-mist-400 uppercase">Next project</p>
            <p className="font-display mt-2 text-2xl font-semibold text-white transition-colors group-hover:text-cyan-glow sm:text-3xl">{next.title}</p>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center border border-white/15 text-white transition-all group-hover:border-cyan-glow group-hover:bg-cyan-glow group-hover:text-ink-950">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
