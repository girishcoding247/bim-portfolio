import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { course, lessons } from "@/content/tutorials";
import { Magnetic } from "@/components/ui/Magnetic";

/** Shown to visitors who are not signed in: the course outline, but none of the lesson content. */
export function TutorialGate() {
  return (
    <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
      <div>
        <h1 className="font-display text-5xl leading-[1] font-medium tracking-[-0.04em] text-ink text-balance sm:text-6xl">{course.title}</h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted text-pretty">{course.intro}</p>

        <ol className="mt-14 divide-y divide-line border-y border-line">
          {lessons.map((l) => (
            <li key={l.slug} className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-5">
              <span className="font-mono text-[11px] text-muted">{String(l.order).padStart(2, "0")}</span>
              <span className="font-display text-lg font-medium text-ink">{l.title}</span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">{l.minutes} min</span>
            </li>
          ))}
        </ol>
      </div>

      <aside className="self-start border border-line bg-surface p-8 sm:p-10 lg:sticky lg:top-28">
        <p className="font-mono text-[10px] tracking-[0.2em] text-accent-ink uppercase">Members only</p>
        <h2 className="font-display mt-4 text-3xl leading-tight font-medium tracking-tight text-ink">Create a free account to start learning.</h2>
        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          It takes less than a minute. Your account keeps your sign-in secure and is not used for marketing.
        </p>
        <div className="mt-9 flex flex-col gap-4">
          <Magnetic>
            <Link href="/sign-up" className="group inline-flex items-center justify-between gap-6 bg-ink px-6 py-4 text-sm font-medium text-paper transition-colors duration-500 hover:bg-accent hover:text-ink">
              Create free account <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Magnetic>
          <Link href="/sign-in" className="link-line self-start text-sm text-ink">
            I already have an account
          </Link>
        </div>
      </aside>
    </div>
  );
}
