import { profile } from "@/content/site";
import { bodyFor, subjectFor, validate, type ContactPayload } from "@/lib/contact";

/**
 * Contact endpoint.
 * Sends email through Resend (https://resend.com) when RESEND_API_KEY is set in
 * the Vercel project environment. Without it, responds 503 + { fallback: "mailto" }
 * and the form opens the visitor's email client with the message pre-filled.
 *
 * Env vars:
 *   RESEND_API_KEY      — required to send
 *   CONTACT_TO_EMAIL    — inbox to receive messages (defaults to profile.email)
 *   CONTACT_FROM_EMAIL  — verified sender, e.g. "Portfolio <hello@yourdomain.com>"
 *                         (defaults to Resend's onboarding sender for testing)
 */
export async function POST(request: Request) {
  let data: Partial<ContactPayload>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success for bots
  if (data.website) return Response.json({ ok: true });

  const errors = validate(data);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const payload: ContactPayload = {
    type: data.type === "employment" ? "employment" : "freelance",
    name: String(data.name).trim().slice(0, 120),
    email: String(data.email).trim().slice(0, 200),
    company: data.company?.toString().slice(0, 160),
    service: data.service?.toString().slice(0, 120),
    timeline: data.timeline?.toString().slice(0, 60),
    role: data.role?.toString().slice(0, 160),
    message: String(data.message).trim().slice(0, 5000),
  };

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, fallback: "mailto" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL ?? profile.email],
      reply_to: payload.email,
      subject: subjectFor(payload),
      text: bodyFor(payload),
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return Response.json({ ok: false, fallback: "mailto" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
