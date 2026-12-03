/**
 * ════════════════════════════════════════════════════════════════
 *  SITE CONTENT — edit this file to update your personal details.
 *  Everything shown on the website is driven from /src/content.
 *  Items marked  TODO  need your input before going live.
 * ════════════════════════════════════════════════════════════════
 */

export const siteConfig = {
  /** Production URL — set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://girishgupta.com) */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://girish-gupta-bim.vercel.app",
  /**
   * Placeholder cards (e.g. "Add Autodesk certification") are always shown in
   * `npm run dev`, and hidden in production unless NEXT_PUBLIC_SHOW_PLACEHOLDERS=true.
   */
  showPlaceholders:
    process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true",
};

export const profile = {
  name: "Girish Kumar Gupta",
  firstName: "Girish",
  initials: "GG",
  designation: ["BIM Engineer", "BIM Specialist", "Digital Construction Professional"],
  specialism: "Piping & Mechanical BIM · AutoCAD Plant 3D & Revit MEP",
  location: "Jaipur, Rajasthan, India",
  timezone: "IST (UTC+5:30)",
  email: "ergirishmep@gmail.com",
  phone: "+91-8107415327",
  /** Set to true to display your phone number publicly in the contact section */
  showPhone: false,
  linkedin: "https://www.linkedin.com/in/girishguptamep",
  /** File lives in /public/cv — replace it with your latest CV (keep the same name or update here) */
  cvPath: "/cv/Girish_Kumar_Gupta_Resume.pdf",
  /**
   * TODO: add a professional photo at /public/images/profile.jpg (portrait, ≥ 900×1100px)
   * then set: photo: "/images/profile.jpg"
   */
  photo: null as string | null,
  availability: "Available for freelance BIM projects & full-time roles",
  noticePeriod: "60 days",
};

export const hero = {
  eyebrow: "Plant 3D · Revit MEP · Piping BIM",
  headline: ["Learn Plant 3D", "from a working", "piping engineer."],
  supporting:
    "I'm Girish, a piping and MEP BIM engineer. I make video tutorials on the Plant 3D and Revit workflows I use on semiconductor, pharmaceutical and industrial projects.",
  intro:
    "Over ~4.5 years I've built spec-driven piping models, coordinated Revit MEP and run 50 mm clash sweeps. The tutorials show how those models are actually built, step by step.",
};

/**
 * YouTube channel. Leave as TODO until the channel exists — the link and
 * subscribe buttons are hidden while this is a placeholder.
 */
export const youtube = {
  channelUrl: "TODO: https://www.youtube.com/@your-channel",
  channelName: "TODO: channel name",
};

/** Real figures taken from your CV. Edit or remove freely. */
export const stats = [
  { value: 4.5, decimals: 1, suffix: "+", label: "Years of industrial BIM delivery" },
  { value: 93, decimals: 0, suffix: "%", label: "Time saved on a CAD update workflow (100 → 7 hrs) via AutoLISP" },
  { value: 10, decimals: 0, suffix: "+", label: "Junior engineers onboarded & coached" },
  { value: 50, decimals: 0, suffix: " mm", label: "Scan-vs-model clash tolerance on QA/QC sweeps" },
];

export const about = {
  title: "Precision-modelled systems, coordinated before they reach site.",
  paragraphs: [
    "I'm a Mechanical Engineer (B.Tech, Rajasthan Technical University) specialising in piping and mechanical BIM. For the last ~4.5 years I've worked on heavy industrial and high-tech facilities — semiconductor fabs, pharmaceutical plants, engine cells and building-services plant rooms — where model accuracy translates directly into fabrication quality and site safety.",
    "Currently I serve as Lead AutoCAD Plant 3D Administrator at Everest Technical Services: owning project environment setup, spec and catalog libraries, database integrity and sub-contractor integration, alongside coordinated Revit MEP models and Navisworks-based QA/QC.",
    "My approach is simple: build the rules into the model. Validated specs, clean worksharing, scripted checks and disciplined clash workflows mean fewer RFIs, accurate MTOs and drawings the site team can trust.",
  ],
  highlights: [
    { label: "Current role", value: "Piping & Mechanical BIM Engineer · Everest Technical Services" },
    { label: "Sectors", value: "Semiconductor · Pharmaceutical · Industrial · Building Services" },
    { label: "Codes", value: "ASME B31.3 · ASME B31.1 · ASHRAE · SMACNA" },
    { label: "Based in", value: "Jaipur, India · working with international teams" },
  ],
};

export const navLinks = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Tutorials", href: "/#tutorials", id: "tutorials" },
  { label: "Expertise", href: "/#skills", id: "skills" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
];
