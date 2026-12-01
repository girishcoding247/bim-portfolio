import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { course, lessons } from "@/content/tutorials";
import { signOutAction } from "@/app/tutorials/actions";

/** Signed-in view: every lesson, with the account actions. */
export function CourseIndex({ name }: { name?: string | null }) {
  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">Signed in{name ? ` as ${name}` : ""}</p>
          <h1 className="font-display mt-5 text-5xl leading-[1] font-medium tracking-[-0.04em] text-ink text-balance sm:text-6xl">{course.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">{course.intro}</p>
        </div>
        <form action={signOutAction}>
          <button type="submit" className="link-line text-sm text-ink">
            Sign out
          </button>
        </form>
      </div>

      <ol className="mt-4 divide-y divide-line">
        {lessons.map((l) => (
          <li key={l.slug}>
            <Link href={`/tutorials/${l.slug}`} data-cursor="hover" className="group grid gap-4 py-10 transition-colors duration-500 hover:bg-surface sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:px-4">
              <span className="font-mono text-[11px] text-muted">{String(l.order).padStart(2, "0")}</span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-accent-ink uppercase">
                  {l.level} · {l.minutes} min
                </p>
                <h2 className="font-display mt-3 text-2xl leading-snug font-medium tracking-tight text-ink group-hover:text-accent-ink sm:text-3xl">{l.title}</h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{l.summary}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-ink transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
