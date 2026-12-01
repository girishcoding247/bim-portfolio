"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { createUser } from "@/lib/users";

export type FormState = { error?: string; fields?: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function signUpAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fields = { name, email };
  const callbackUrl = String(formData.get("callbackUrl") ?? "/tutorials");
  const safeCallback = callbackUrl.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/tutorials";

  if (name.length < 2) return { error: "Please enter your name.", fields };
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid email address.", fields };
  if (password.length < 8) return { error: "Password must be at least 8 characters.", fields };

  try {
    const user = await createUser(name, email, password);
    if (!user) return { error: "An account with this email already exists. Try signing in.", fields };
  } catch (err) {
    console.error("sign-up failed", err);
    return { error: "We could not create your account right now. Please try again shortly.", fields };
  }

  try {
    await signIn("credentials", { email, password, redirectTo: safeCallback });
  } catch (err) {
    if (err instanceof AuthError) return { error: "Account created, but sign-in failed. Please sign in.", fields };
    throw err; // redirect
  }
  return {};
}
