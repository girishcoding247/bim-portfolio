"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/site";
import { bodyFor, freelanceServices, subjectFor, timelines, validate, type ContactPayload, type InquiryType } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field =
  "peer w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted/60 transition-colors duration-500 focus:border-accent focus:outline-none focus:ring-0 focus-visible:outline-none";
const label = "mb-1 block font-mono text-[10px] tracking-[0.2em] text-muted uppercase";

export function ContactForm() {
  const [type, setType] = useState<InquiryType>("freelance");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = { type, ...Object.fromEntries(fd.entries()) } as ContactPayload;
    const v = validate(payload);
    setErrors(v);
    if (Object.keys(v).length) return;

    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subjectFor(payload))}&body=${encodeURIComponent(bodyFor(payload))}`;
    setMailto(href);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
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
      <p className="mt-2 text-xs text-accent-ink" role="alert">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div>
      {/* Inquiry type switch */}
      <div role="radiogroup" aria-label="Inquiry type" className="flex flex-wrap gap-2">
        {(
          [
            { v: "freelance", label: "Freelance project" },
            { v: "employment", label: "Employment opportunity" },
          ] as const
        ).map(({ v, label: l }) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={type === v}
            onClick={() => setType(v)}
            className={cn(
              "border px-4 py-2.5 text-[13px] transition-all duration-500",
              type === v ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-ink hover:text-ink",
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name *
          </label>
          <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email *
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="company" className={label}>
            Company / organisation
          </label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>

        {type === "freelance" ? (
          <>
            <div>
              <label htmlFor="service" className={label}>
                Service needed
              </label>
              <select id="service" name="service" className={cn(field, "appearance-none")} defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {freelanceServices.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="timeline" className={label}>
                Timeline
              </label>
              <select id="timeline" name="timeline" className={cn(field, "appearance-none")} defaultValue="">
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
          <div className="sm:col-span-2">
            <label htmlFor="role" className={label}>
              Role / position
            </label>
            <input id="role" name="role" placeholder="e.g. Senior BIM Engineer — Piping" className={field} />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            {type === "freelance" ? "Project details *" : "Opportunity details *"}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={cn(field, "resize-none")}
            placeholder={type === "freelance" ? "Scope, disciplines, LOD, software and deadline…" : "Role, location or remote, team and start date…"}
            aria-invalid={!!errors.message}
          />
          {err("message")}
        </div>

        {/* honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <Magnetic>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex items-center gap-3 bg-ink px-8 py-4 text-sm font-medium text-paper transition-colors duration-500 hover:bg-accent hover:text-ink disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                </>
              ) : (
                <>
                  Send message <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </button>
          </Magnetic>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Replies within 24–48 hours</p>
        </div>
      </form>

      <div aria-live="polite">
        <AnimatePresence>
          {status !== "idle" && status !== "sending" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 border-l-2 border-accent bg-surface px-5 py-4 text-sm text-ink-soft">
              {status === "sent" && "Thank you — your message has been sent."}
              {status === "mailto" && (
                <>
                  Your email app should open with the message ready. If not,{" "}
                  <a href={mailto} className="link-line text-ink">
                    click here
                  </a>{" "}
                  or write to {profile.email}.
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
