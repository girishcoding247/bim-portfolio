import { ArrowUpRight, Lock, PlayCircle } from "lucide-react";
import Link from "next/link";
import type { Lesson } from "@/content/tutorials";

import { isTodo } from "@/lib/utils";

/** One tutorial in the library. Advanced lessons show a lock when the visitor is not signed in. */
export function LessonCard({ lesson, locked }: { lesson: Lesson; locked: boolean }) {
  const comingSoon = isTodo(lesson.youtubeId);
  return (
    <Link
      href={`/tutorials/${lesson.slug}`}
      data-cursor="hover"
      className="group flex h-full flex-col bg-paper p-7 transition-colors duration-700 hover:bg-surface"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{String(lesson.order).padStart(2, "0")}</span>
        {locked ? (
          <Lock className="h-4 w-4 text-muted" aria-label="Sign in to watch" />
        ) : (
          <PlayCircle className="h-4 w-4 text-accent-ink" aria-hidden="true" />
        )}
      </div>
      <h3 className="font-display mt-10 text-xl leading-snug font-medium tracking-tight text-ink group-hover:text-accent-ink">{lesson.title}</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-muted">{lesson.summary}</p>
      <div className="mt-auto flex items-center justify-between pt-8 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
        <span>
          {lesson.level} · {lesson.minutes} min
          {comingSoon && " · coming soon"}
        </span>
        <span className="flex items-center gap-1 text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          {locked ? "Sign in" : "Watch"} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
      {locked && <span className="sr-only">Requires a free account</span>}
    </Link>
  );
}
