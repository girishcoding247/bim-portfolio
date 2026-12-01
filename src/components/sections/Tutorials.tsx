import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { course, lessons } from "@/content/tutorials";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Magnetic } from "@/components/ui/Magnetic";

/** Home teaser for the learner tutorials. Lesson content sits behind sign-up. */
export function Tutorials() {
  return (
    <section id="tutorials" className="relative border-t border-line bg-paper py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            label="Learn"
            title={["Plant 3D tutorials", "for learners who want", "to build real models."]}
            intro={course.intro}
          />
          <Reveal>
            <Magnetic>
              <Link href="/tutorials" className="group inline-flex items-center gap-3 bg-ink px-7 py-4 text-sm font-medium text-paper transition-colors duration-500 hover:bg-accent hover:text-ink">
                Start the course <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        <ol className="mt-20 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {lessons.map((l, i) => (
            <Reveal key={l.slug} delay={i * 0.06} className="h-full">
              <li className="flex h-full flex-col bg-paper p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{String(l.order).padStart(2, "0")}</span>
                  <Lock className="h-3.5 w-3.5 text-muted" aria-label="Sign up to unlock" />
                </div>
                <h3 className="font-display mt-10 text-lg leading-snug font-medium tracking-tight text-ink">{l.title}</h3>
                <p className="mt-auto pt-8 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  {l.level} · {l.minutes} min
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
