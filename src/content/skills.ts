/**
 * SKILLS — every item here is taken from your CV.
 * Add only skills you can demonstrate. `context` explains how you use the tool
 * (evidence-based) instead of an arbitrary percentage bar.
 */

export type IconName =
  | "pipe"
  | "layers"
  | "scan"
  | "droplets"
  | "code"
  | "book"
  | "building"
  | "columns"
  | "fan"
  | "network"
  | "crosshair"
  | "files"
  | "shapes"
  | "ruler"
  | "shield"
  | "target"
  | "search"
  | "workflow"
  | "globe"
  | "clock"
  | "users";

export const software = [
  { name: "AutoCAD Plant 3D", context: "Lead administrator · spec & catalog authoring" },
  { name: "Autodesk Revit (MEP)", context: "Coordinated models · worksharing setup" },
  { name: "Navisworks Manage", context: "Hard/soft clash & scan-vs-model QA/QC" },
  { name: "Autodesk ReCap", context: "Point-cloud processing for Scan-to-BIM" },
  { name: "AutoCAD MEP", context: "Building-services & HVAC networks" },
  { name: "AutoLISP", context: "Custom automation scripts" },
  { name: "Python", context: "Plant database queries" },
];

export const skillGroups: {
  code: string;
  title: string;
  icon: IconName;
  summary: string;
  items: string[];
}[] = [
  {
    code: "SK-01",
    title: "Plant 3D Administration & Piping",
    icon: "pipe",
    summary: "Project environments built so the model enforces the specification.",
    items: [
      "Project environment setup",
      "Spec & catalog building (Spec Editor)",
      "Branch tables",
      "Utility routing",
      "Isometric & orthographic extraction",
      "MTO / BOM reports",
    ],
  },
  {
    code: "SK-02",
    title: "BIM & Model Coordination",
    icon: "layers",
    summary: "Multi-discipline Revit MEP models that link, monitor and coordinate cleanly.",
    items: [
      "Revit MEP coordinated setup",
      "Model linking & copy/monitor",
      "Worksharing & workset management",
      "View templates & browser organisation",
      "Navisworks Manage clash detection",
      "Hard & soft clash resolution",
    ],
  },
  {
    code: "SK-03",
    title: "Reality Capture & As-Built",
    icon: "scan",
    summary: "Turning point clouds into reliable as-built models of live plant.",
    items: [
      "Scan-to-BIM transformation",
      "Autodesk ReCap point clouds",
      "As-built vs new-design auditing",
      "Scan-vs-model QA/QC (50 mm tolerance)",
    ],
  },
  {
    code: "SK-04",
    title: "Industrial Water & Utilities",
    icon: "droplets",
    summary: "High-tolerance utility systems for process and high-tech facilities.",
    items: [
      "Process Cooling Water (PCW) loops & skids",
      "Industrial water infrastructure",
      "Fluid distribution layouts",
      "Pipe support placement & classification",
      "P&ID validation",
      "Prefabrication spools & GA drawings",
    ],
  },
  {
    code: "SK-05",
    title: "Design Automation",
    icon: "code",
    summary: "Scripting repetitive work out of the schedule — and the errors with it.",
    items: [
      "AutoLISP custom scripting",
      "Batch CAD updates (100 → 7 hrs)",
      "Python database queries",
      "Automated drawing & MTO extraction",
    ],
  },
  {
    code: "SK-06",
    title: "Codes & Standards",
    icon: "book",
    summary: "Deliverables aligned to the codes the client builds to.",
    items: ["ASME B31.3 (Process Piping)", "ASME B31.1 (Power Piping)", "ASHRAE", "SMACNA", "ISHRAE guidelines"],
  },
];
