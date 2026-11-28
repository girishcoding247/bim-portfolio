export type InquiryType = "freelance" | "employment";

export type ContactPayload = {
  type: InquiryType;
  name: string;
  email: string;
  company?: string;
  service?: string;
  timeline?: string;
  role?: string;
  message: string;
  /** honeypot — must stay empty */
  website?: string;
};

export const freelanceServices = [
  "Piping / Plant 3D modelling",
  "MEP BIM modelling",
  "BIM coordination & clash detection",
  "Scan-to-BIM / as-built",
  "Construction documentation",
  "Revit family creation",
  "BIM model auditing",
  "Other",
];

export const timelines = ["ASAP", "Within 1 month", "1–3 months", "Flexible"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(p: Partial<ContactPayload>): Record<string, string> {
  const e: Record<string, string> = {};
  if (!p.name || p.name.trim().length < 2) e.name = "Please enter your name.";
  if (!p.email || !EMAIL_RE.test(p.email)) e.email = "Please enter a valid email address.";
  if (!p.message || p.message.trim().length < 20) e.message = "Please add a few details (at least 20 characters).";
  if (p.message && p.message.length > 5000) e.message = "Message is too long (max 5000 characters).";
  return e;
}

export function subjectFor(p: ContactPayload) {
  return p.type === "freelance"
    ? `Freelance BIM enquiry — ${p.service || "Project"} — ${p.name}`
    : `Employment opportunity — ${p.role || "BIM role"} — ${p.name}`;
}

export function bodyFor(p: ContactPayload) {
  const rows = [
    ["Inquiry", p.type === "freelance" ? "Freelance project" : "Employment opportunity"],
    ["Name", p.name],
    ["Email", p.email],
    ["Company", p.company],
    p.type === "freelance" ? ["Service", p.service] : ["Role", p.role],
    p.type === "freelance" ? ["Timeline", p.timeline] : null,
  ].filter((r): r is [string, string | undefined] => !!r && !!r[1]);
  return `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${p.message}`;
}
