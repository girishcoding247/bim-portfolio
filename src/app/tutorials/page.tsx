import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";
import { CourseIndex } from "@/components/tutorials/CourseIndex";
import { TutorialGate } from "@/components/tutorials/TutorialGate";

export const metadata: Metadata = {
  title: "AutoCAD Plant 3D tutorials",
  description: "Free, practical AutoCAD Plant 3D lessons: project setup, specifications, routing, isometrics and material take-off.",
  alternates: { canonical: "/tutorials" },
};

async function TutorialsContent() {
  await connection();
  const session = await auth();
  if (!session?.user) return <TutorialGate />;
  return <CourseIndex name={session.user.name} />;
}

export default function TutorialsPage() {
  return (
    <section className="bg-paper px-5 pt-36 pb-28 sm:px-10">
      <div className="mx-auto max-w-[1200px]">
        <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>
          <TutorialsContent />
        </Suspense>
      </div>
    </section>
  );
}
