import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";
import { getLesson, lessons, requiresAccount } from "@/content/tutorials";
import { youtube } from "@/content/site";
import { isTodo } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { VideoEmbed } from "@/components/tutorials/VideoEmbed";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};
  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: { canonical: `/tutorials/${lesson.slug}` },
  };
}

async function LessonContent({ slug }: { slug: string }) {
  await connection();
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  // Advanced lessons need a signed-in account; everything else is free.
  if (requiresAccount(lesson)) {
    const session = await auth();
    if (!session?.user) redirect(`/sign-up?from=${encodeURIComponent(`/tutorials/${slug}`)}`);
  }

  const idx = lessons.findIndex((l) => l.slug === slug);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];

  return (
    <article>
      <Link href="/tutorials" className="link-line inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All tutorials
      </Link>

      <header className="mt-12">
        <p className="font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">
          Lesson {String(lesson.order).padStart(2, "0")} · {lesson.level} · {lesson.minutes} min
        </p>
        <h1 className="font-display mt-5 text-4xl leading-[1.02] font-medium tracking-[-0.04em] text-ink text-balance sm:text-6xl">{lesson.title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{lesson.summary}</p>
      </header>

      <Reveal className="mt-12">
        <VideoEmbed youtubeId={lesson.youtubeId} title={lesson.title} />
        {!isTodo(youtube.channelUrl) && (
          <Link href={youtube.channelUrl} target="_blank" rel="noopener noreferrer" className="link-line mt-5 inline-flex items-center gap-2 text-sm text-ink">
            Watch more on {youtube.channelName} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </Reveal>

      <Reveal className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">By the end you will</p>
        <ul className="space-y-4">
          {lesson.objectives.map((o) => (
            <li key={o} className="flex gap-4 text-[16px] leading-relaxed text-ink-soft">
              <span className="mt-[11px] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
              {o}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-16 space-y-16">
        {lesson.sections.map((s, i) => (
          <Reveal key={s.heading} className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Notes {i + 1}</p>
              <h2 className="font-display mt-3 text-3xl leading-tight font-medium tracking-tight text-ink">{s.heading}</h2>
            </div>
            <div>
              {s.body.map((p, k) => (
                <p key={k} className="mb-5 text-[16px] leading-[1.75] text-ink-soft text-pretty">
                  {p}
                </p>
              ))}
              {s.steps && (
                <ol className="mt-8 divide-y divide-line border-y border-line">
                  {s.steps.map((step, k) => (
                    <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 text-[15px] leading-relaxed text-ink-soft">
                      <span className="font-mono text-[11px] text-accent-ink">{String(k + 1).padStart(2, "0")}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 border-l-2 border-accent bg-surface p-8 sm:p-10">
        <p className="font-mono text-[10px] tracking-[0.2em] text-accent-ink uppercase">Practical tips</p>
        <ul className="mt-5 space-y-4">
          {lesson.tips.map((t) => (
            <li key={t} className="text-[15px] leading-relaxed text-ink-soft">
              {t}
            </li>
          ))}
        </ul>
      </Reveal>

      <nav className="mt-24 grid border-t border-ink sm:grid-cols-2" aria-label="Lesson navigation">
        {prev ? (
          <Link href={`/tutorials/${prev.slug}`} className="group flex flex-col gap-2 border-b border-line py-8 pr-6 sm:border-r sm:border-b-0">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Previous</span>
            <span className="font-display text-xl font-medium text-ink group-hover:text-accent-ink">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/tutorials/${next.slug}`} className="group flex flex-col items-end gap-2 py-8 pl-6 text-right">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Next</span>
            <span className="inline-flex items-center gap-3 font-display text-xl font-medium text-ink group-hover:text-accent-ink">
              {next.title} <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <section className="bg-paper px-5 pt-36 pb-28 sm:px-10">
      <div className="mx-auto max-w-[1100px]">
        <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>
          <LessonContent slug={slug} />
        </Suspense>
      </div>
    </section>
  );
}
