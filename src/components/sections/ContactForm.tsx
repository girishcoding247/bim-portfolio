"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, CircleCheck, Handshake, LoaderCircle, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/site";
import { bodyFor, freelanceServices, subjectFor, timelines, validate, type ContactPayload, type InquiryType } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field =
  "w-full border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-mist-400/60 transition-colors focus:border-cyan-glow focus:outline-none";
const labelCls = "mb-2 block font-mono text-[10.5px] tracking-[0.16em] text-mist-400 uppercase";

export function ContactForm() {
  const [type, setType] = useState<InquiryType>("freelance");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = { type, ...Object.fromEntries(fd.entries()) } as ContactPayload;
    const v = validate(payload);
    setErrors(v);
    if (Object.keys(v).length) return;

    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subjectFor(payload))}&body=${encodeURIComponent(bodyFor(payload))}`;
    setMailto(href);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        (e.target as HTMLFormElement).reset();
      } else if (json.fallback === "mailto") {
        setStatus("mailto");
        window.location.href = href;
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus("error");
      }
    } catch {
      setStatus("mailto");
      window.location.href = href;
    }
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-xs text-clash">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div className="corner-ticks border border-white/[0.08] bg-ink-900/80 p-6 backdrop-blur-sm sm:p-8">
      {/* Inquiry type */}
      <div role="radiogroup" aria-label="Inquiry type" className="grid grid-cols-2 gap-2">
        {(
          [
            { v: "freelance", label: "Freelance project", Icon: Handshake },
            { v: "employment", label: "Employment opportunity", Icon: Briefcase },
          ] as const
        ).map(({ v, label, Icon }) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={type === v}
            onClick={() => setType(v)}
            className={cn(
              "flex items-center justify-center gap-2 border px-3 py-3 text-[13px] font-medium transition-all sm:justify-start sm:px-4",
              type === v
                ? "border-cyan-glow bg-cyan-glow/[0.08] text-white"
                : "border-white/10 text-mist-400 hover:border-white/25 hover:text-white",
            )}
          >
            <Icon className={cn("h-4 w-4 shrink-0", type === v && "text-cyan-glow")} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Name *
          </label>
          <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email *
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {err("email")}
        </div>
        <div className={type === "employment" ? "sm:col-span-1" : "sm:col-span-2"}>
          <label htmlFor="company" className={labelCls}>
            Company / Organisation
          </label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>

        {type === "freelance" ? (
          <>
            <div>
              <label htmlFor="service" className={labelCls}>
                Service needed
              </label>
              <select id="service" name="service" className={field} defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {freelanceServices.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="timeline" className={labelCls}>
                Timeline
              </label>
              <select id="timeline" name="timeline" className={field} defaultValue="">
                <option value="" disabled>
                  Select timeline
                </option>
                {timelines.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <div>
            <label htmlFor="role" className={labelCls}>
              Role / Position
            </label>
            <input id="role" name="role" placeholder="e.g. Senior BIM Engineer — Piping" className={field} />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelCls}>
            {type === "freelance" ? "Project details *" : "Opportunity details *"}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={cn(field, "resize-y")}
            placeholder={
              type === "freelance"
                ? "Scope, disciplines, LOD, software, deliverables and deadline…"
                : "Role, location / remote, team and start date…"
            }
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {err("message")}
        </div>

        {/* honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 bg-cyan-glow px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-white disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
              </>
            ) : (
              <>
                Send message <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
          <p className="text-xs text-mist-400">Typically replies within 24–48 hours.</p>
        </div>
      </form>

      <div aria-live="polite">
        <AnimatePresence>
          {status !== "idle" && status !== "sending" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                "mt-6 flex items-start gap-3 border px-4 py-3 text-sm",
                status === "error" ? "border-clash/40 text-clash" : "border-cyan-glow/30 text-mist-200",
              )}
            >
              {status === "sent" && (
                <>
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" /> Thank you — your message has been sent.
                </>
              )}
              {status === "mailto" && (
                <>
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" />
                  <span>
                    Your email app should open with the message pre-filled. If it didn&apos;t,{" "}
                    <a href={mailto} className="text-cyan-glow underline underline-offset-4">
                      click here
                    </a>{" "}
                    or write to <a href={`mailto:${profile.email}`} className="text-white underline underline-offset-4">{profile.email}</a>.
                  </span>
                </>
              )}
              {status === "error" && <>Something went wrong. Please check the form or email {profile.email} directly.</>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
