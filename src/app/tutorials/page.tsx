import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { auth } from "@/auth";
import { course, lessons, requiresAccount } from "@/content/tutorials";
import { profile, youtube } from "@/content/site";
import { isTodo } from "@/lib/utils";
import { LessonCard } from "@/components/tutorials/LessonCard";
import { signOutAction } from "./actions";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Plant 3D video tutorials",
  description: "Free AutoCAD Plant 3D video tutorials from a working piping BIM engineer. Advanced lessons need a free account.",
  alternates: { canonical: "/tutorials" },
};

async function Library() {
  await connection();
  const session = await auth();
  const signedIn = !!session?.user;
  return (
    <>
      <div className="flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">
            {signedIn ? `Signed in as ${session?.user?.name ?? "learner"}` : "Free to watch"}
          </p>
          <h1 className="font-display mt-5 text-5xl leading-[1] font-medium tracking-[-0.04em] text-ink text-balance sm:text-6xl">{course.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{course.intro}</p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          {!isTodo(youtube.channelUrl) && (
            <Link href={youtube.channelUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 text-sm text-ink">
              {youtube.channelName} on YouTube <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          {signedIn ? (
            <form action={signOutAction}>
              <button type="submit" className="link-line text-sm text-ink">
                Sign out
              </button>
            </form>
          ) : (
            <Link href="/sign-up" className="link-line text-sm text-ink">
              Create a free account to unlock advanced lessons
            </Link>
          )}
        </div>
      </div>

      {(["Beginner", "Intermediate", "Advanced"] as const).map((level) => {
        const items = lessons.filter((l) => l.level === level);
        if (!items.length) return null;
        return (
          <section key={level} className="mt-16">
            <div className="flex items-center justify-between border-b border-ink pb-4">
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink">{level}</h2>
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                {requiresAccount(items[0]) && !signedIn ? "Free account required" : "Free to watch"}
              </span>
            </div>
            <ol className="mt-px grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
              {items.map((l) => (
                <li key={l.slug} className="h-full">
                  <LessonCard lesson={l} locked={requiresAccount(l) && !signedIn} />
                </li>
              ))}
            </ol>
          </section>
        );
      })}
      <p className="mt-16 text-sm text-muted">
        Questions about a lesson? <Link href="/#contact" className="link-line text-ink">Get in touch</Link> — {profile.location}.
      </p>
    </>
  );
}

export default function TutorialsPage() {
  return (
    <section className="bg-paper px-5 pt-36 pb-28 sm:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>
          <Library />
        </Suspense>
      </div>
    </section>
  );
}
