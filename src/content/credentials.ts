/**
 * EDUCATION & CERTIFICATIONS
 * Items with `placeholder: true` are only shown in development
 * (or when NEXT_PUBLIC_SHOW_PLACEHOLDERS=true). Replace them with real entries
 * and remove `placeholder`, or delete them.
 */
export type Credential = {
  kind: "Education" | "Certification" | "Training" | "Affiliation";
  title: string;
  issuer: string;
  period?: string;
  detail?: string;
  credentialUrl?: string;
  placeholder?: boolean;
};

export const credentials: Credential[] = [
  {
    kind: "Education",
    title: "Bachelor of Technology (B.Tech), Mechanical Engineering",
    issuer: "Rajasthan Technical University, Kota, India",
    period: "2017 — 2021",
  },
  {
    kind: "Training",
    title: "Graduate Diploma in HVAC Designing, Drafting, Estimation & Installation",
    issuer: "TODO: institute name",
    period: "Completed",
  },
  {
    kind: "Certification",
    title: "Specialized Technical Engineering Certification (3 months)",
    issuer: "TODO: issuing body & subject",
  },
  {
    kind: "Affiliation",
    title: "ASHRAE & ISHRAE guidelines",
    issuer: "Professional alignment",
    detail: "Committed to international and European building codes.",
  },
  {
    kind: "Certification",
    title: "Autodesk Certified Professional — Revit / Plant 3D",
    issuer: "Autodesk",
    detail: "Add only if held — include credential ID / URL.",
    placeholder: true,
  },
  {
    kind: "Certification",
    title: "ISO 19650 / BIM Management certification",
    issuer: "e.g. BRE, BSI, buildingSMART",
    detail: "Add only if held.",
    placeholder: true,
  },
];
