"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import type { FormState } from "@/app/sign-up/actions";

export async function signInAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const callbackUrl = String(formData.get("callbackUrl") ?? "/tutorials");
  const safeCallback = callbackUrl.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/tutorials";

  try {
    await signIn("credentials", { email, password, redirectTo: safeCallback });
  } catch (err) {
    if (err instanceof AuthError) return { error: "Incorrect email or password.", fields: { email } };
    throw err; // redirect
  }
  return {};
}
