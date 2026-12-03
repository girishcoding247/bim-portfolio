import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/tutorials/AuthForm";
import { signUpAction } from "./actions";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a free account to access the AutoCAD Plant 3D tutorials.",
  robots: { index: false, follow: false },
};

async function SignUpContent({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  const next = typeof from === "string" && from.startsWith("/") && !from.startsWith("//") ? from : "/tutorials";
  return (
    <section className="bg-paper px-5 pt-36 pb-28 sm:px-10">
      <div className="mx-auto grid max-w-[1100px] gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">Plant 3D tutorials</p>
          <h1 className="font-display mt-5 text-5xl leading-[1] font-medium tracking-[-0.04em] text-ink sm:text-6xl">Create your free account</h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Advanced lessons need a free account. Beginner and intermediate tutorials are free to watch without one. Your account only stores your name, email and an encrypted password. It is used to sign you in, nothing else.
          </p>
        </div>
        <div className="border-t border-ink pt-10">
          <AuthForm mode="sign-up" action={signUpAction} callbackUrl={next} />
        </div>
      </div>
    </section>
  );
}

export default function SignUpPage(props: { searchParams: Promise<{ from?: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>
      <SignUpContent {...props} />
    </Suspense>
  );
}
