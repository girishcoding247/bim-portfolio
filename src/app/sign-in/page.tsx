import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/tutorials/AuthForm";
import { signInAction } from "./actions";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to access the AutoCAD Plant 3D tutorials.",
  robots: { index: false, follow: false },
};

async function SignInContent({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;
  const next = typeof callbackUrl === "string" && callbackUrl.startsWith("/") ? callbackUrl : "/tutorials";
  return (
    <section className="bg-paper px-5 pt-36 pb-28 sm:px-10">
      <div className="mx-auto grid max-w-[1100px] gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent-ink uppercase">Plant 3D tutorials</p>
          <h1 className="font-display mt-5 text-5xl leading-[1] font-medium tracking-[-0.04em] text-ink sm:text-6xl">Welcome back</h1>
        </div>
        <div className="border-t border-ink pt-10">
          <AuthForm mode="sign-in" action={signInAction} callbackUrl={next} />
        </div>
      </div>
    </section>
  );
}

export default function SignInPage(props: { searchParams: Promise<{ callbackUrl?: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[60svh]" aria-busy="true" />}>
      <SignInContent {...props} />
    </Suspense>
  );
}
