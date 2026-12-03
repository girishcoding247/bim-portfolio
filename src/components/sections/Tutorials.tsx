import { auth } from "@/auth";
import { course, lessons, requiresAccount, type Level } from "@/content/tutorials";
import { youtube } from "@/content/site";
import { isTodo } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LessonCard } from "@/components/tutorials/LessonCard";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { Suspense } from "react";

const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];

async function Library() {
  await connection();
  const session = await auth();
  const signedIn = !!session?.user;
  return (
    <div className="mt-20 space-y-20">
      {levels.map((level) => {
        const items = lessons.filter((l) => l.level === level);
        if (!items.length) return null;
        return (
          <div key={level}>
            <div className="flex items-center justify-between border-b border-ink pb-4">
              <h3 className="font-display text-2xl font-medium tracking-tight text-ink">{level}</h3>
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                {level === "Advanced" && !signedIn ? "Free account required" : "Free to watch"}
              </span>
            </div>
            <ol className="mt-px grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
              {items.map((l, i) => (
                <Reveal key={l.slug} delay={(i % 3) * 0.05} className="h-full">
                  <li className="h-full">
                    <LessonCard lesson={l} locked={requiresAccount(l) && !signedIn} />
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}

/** Tutorial library on the home page. Advanced lessons need a signed-in account. */
export function Tutorials() {
  return (
    <section id="tutorials" className="relative border-t border-line bg-paper py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            label="Tutorials"
            title={["Plant 3D, taught from", "the models I build", "on real projects."]}
            intro={course.intro}
          />
          <Reveal className="flex flex-col items-start gap-5">
            {!isTodo(youtube.channelUrl) && (
              <Link href={youtube.channelUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 text-sm font-medium text-ink">
                Subscribe on YouTube <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link href="/tutorials" className="link-line inline-flex items-center gap-2 text-sm font-medium text-ink">
              Open the full tutorial page <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Suspense fallback={<div className="mt-20 min-h-[30svh]" aria-busy="true" />}>
          <Library />
        </Suspense>
      </div>
    </section>
  );
}
