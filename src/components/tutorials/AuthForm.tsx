"use client";

import Link from "next/link";
import { useActionState } from "react";
import { cn } from "@/lib/utils";
import type { FormState } from "@/app/sign-up/actions";

const field =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted/60 transition-colors duration-500 focus:border-accent focus:outline-none";
const label = "mb-1 block font-mono text-[10px] tracking-[0.2em] text-muted uppercase";

/** Shared sign-up / sign-in form. The action is a server action that returns an error state. */
export function AuthForm({
  mode,
  action,
  callbackUrl,
}: {
  mode: "sign-up" | "sign-in";
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  callbackUrl?: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {});
  const isSignUp = mode === "sign-up";

  return (
    <form action={formAction} noValidate className="grid gap-8">
      {callbackUrl && <input type="hidden" name="callbackUrl" value={callbackUrl} />}
      {isSignUp && (
        <div>
          <label htmlFor="name" className={label}>
            Full name
          </label>
          <input id="name" name="name" autoComplete="name" required defaultValue={state.fields?.name} className={field} />
        </div>
      )}
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.fields?.email} className={field} />
      </div>
      <div>
        <label htmlFor="password" className={label}>
          Password {isSignUp && <span className="normal-case tracking-normal">(at least 8 characters)</span>}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          required
          minLength={isSignUp ? 8 : undefined}
          className={field}
        />
      </div>

      {state.error && (
        <p role="alert" className="border-l-2 border-accent bg-surface px-4 py-3 text-sm text-ink-soft">
          {state.error}
        </p>
      )}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className={cn(
            "bg-ink px-8 py-4 text-sm font-medium text-paper transition-colors duration-500 hover:bg-accent hover:text-ink disabled:opacity-60",
          )}
        >
          {pending ? "Please wait…" : isSignUp ? "Create free account" : "Sign in"}
        </button>
        <Link href={isSignUp ? "/sign-in" : "/sign-up"} className="link-line text-sm text-ink">
          {isSignUp ? "Already have an account? Sign in" : "New here? Create an account"}
        </Link>
      </div>
    </form>
  );
}
