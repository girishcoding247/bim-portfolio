/**
 * ════════════════════════════════════════════════════════════════
 *  PROJECTS
 *  The five projects below come from the "All Delivered Projects" section
 *  of your CV. Text is paraphrased from the CV only — nothing invented.
 *
 *  To finish each project:
 *   1. Add images to /public/images/projects/<slug>/ (e.g. cover.jpg, 01.jpg)
 *   2. Set `cover` and `gallery` paths below. Until then a schematic
 *      illustration (`art`) is shown and clearly captioned as such.
 *   3. Fill in any field containing "TODO".
 *   4. ⚠ Confirm you are allowed to name clients publicly (NDAs). If not,
 *      set `client` to a generic label, e.g. "Global semiconductor manufacturer".
 * ════════════════════════════════════════════════════════════════
 */

export type ProjectArt = "pcw" | "spec" | "clash" | "scan" | "fab";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  sector: string;
  location?: string;
  year?: string;
  role: string;
  summary: string;
  overview: string;
  scope: string[];
  responsibilities: string[];
  deliverables: string[];
  software: string[];
  art: ProjectArt;
  cover?: string;
  gallery?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "semiconductor-pcw-skid",
    title: "Tool Install & PCW Skid Systems",
    client: "Intel",
    category: "Process Utilities · Piping BIM",
    sector: "Semiconductor facility",
    year: undefined, // TODO: add year
    role: "Lead BIM Administrator",
    summary:
      "Database integrity, branch tables and sub-contractor pipeline alignment for complex Process Cooling Water (PCW) skid systems.",
    overview:
      "Tool-install and PCW skid scope for a semiconductor facility. As Lead BIM Administrator I managed the Plant 3D database, custom branch tables and the alignment of sub-contractor pipelines across process cooling water systems, industrial utility lines and high-tolerance process utility pipelines.",
    scope: [
      "Process Cooling Water (PCW) skid networks",
      "Industrial utility lines",
      "High-tolerance process utility pipelines",
      "Main model routing configuration",
    ],
    responsibilities: [
      "Maintained project database integrity as Lead BIM Administrator",
      "Built and managed custom branch tables",
      "Aligned sub-contractor pipelines with the main model",
      "Managed main model routing configurations",
    ],
    deliverables: ["Dynamic MTO lists", "Coordinated piping model", "Branch tables"],
    software: ["AutoCAD Plant 3D"], // TODO: confirm / add (e.g. Navisworks Manage)
    art: "pcw",
  },
  {
    slug: "pharmaceutical-plant-care",
    title: "Plant Care — Spec & Catalog Programme",
    client: "Sanofi",
    category: "Specification Management",
    sector: "Pharmaceutical facility",
    year: undefined, // TODO
    role: "Spec catalog updates & component validation",
    summary:
      "Technical specification catalog updates and component validation for high-purity chemical, fluid and utility pipelines.",
    overview:
      "Pharmaceutical facility scope where I spearheaded technical specification catalog updates and component validation in the Plant 3D Spec Editor, supporting construction layouts for high-purity chemical, fluid and utility pipelines.",
    scope: ["High-purity chemical piping", "Fluid & utility pipelines", "Specification catalog updates"],
    responsibilities: [
      "Led technical specification catalog updates",
      "Validated components in Plant 3D Spec Editor",
      "Supported pipeline construction layouts",
    ],
    deliverables: ["Updated pipe specs & catalogs", "Validated component libraries", "Construction layouts"],
    software: ["AutoCAD Plant 3D", "Plant 3D Spec Editor"],
    art: "spec",
  },
  {
    slug: "engine-cell-clash-coordination",
    title: "GCPP Engine Cell Coordination",
    client: "Dorman Engineering Group",
    category: "Clash Detection & Model Audit",
    sector: "Heavy industrial",
    year: undefined, // TODO
    role: "Clash resolution & model verification",
    summary:
      "Hard and soft clash resolution matrices and model verification, cross-auditing as-built versus new-design layouts for heavy engine cells.",
    overview:
      "Coordination scope for heavy engine cells. I directed hard and soft clash resolution matrices and model verification pipelines in Navisworks, cross-auditing 'as-built' against 'new design' layouts to surface conflicts before installation.",
    scope: ["Engine cell layouts", "As-built vs new-design audit", "Hard & soft clash matrices"],
    responsibilities: [
      "Directed hard and soft clash resolution matrices",
      "Ran model verification pipelines",
      "Cross-audited as-built and new-design layouts",
    ],
    deliverables: ["Clash matrices & reports", "Verified coordination model"],
    software: ["Navisworks Manage"],
    art: "clash",
  },
  {
    slug: "building-services-scan-to-bim",
    title: "Building Services Scan-to-BIM",
    client: "Treysta Building Services · Beacon Carparking",
    category: "Scan-to-BIM · MEP",
    sector: "Building services & car parking",
    year: undefined, // TODO
    role: "Scan-to-BIM modelling",
    summary:
      "Point-cloud to BIM for boiler plants, refrigeration layouts, ventilation networks and HVAC/MEP systems.",
    overview:
      "Point-cloud Scan-to-BIM transformations for core boiler utility plants, refrigeration layouts, commercial ventilation networks, air terminals and mechanical HVAC/MEP networks, modelled in AutoCAD MEP and Revit.",
    scope: [
      "Boiler utility plant rooms",
      "Refrigeration layouts",
      "Commercial ventilation networks & air terminals",
      "Mechanical HVAC/MEP networks",
    ],
    responsibilities: [
      "Processed point-cloud data for modelling",
      "Modelled existing plant and services from scan",
      "Produced as-built MEP models",
    ],
    deliverables: ["As-built MEP models", "Point-cloud based layouts"],
    software: ["Autodesk ReCap", "AutoCAD MEP", "Autodesk Revit"],
    art: "scan",
  },
  {
    slug: "semiconductor-plant-construction",
    title: "Semiconductor Plant Construction",
    client: "Semiconductor programme", // TODO: client name if it can be shared
    category: "Process Piping · Structural BIM",
    sector: "Semiconductor fab",
    location: "Dublin, Ireland & Israel",
    year: undefined, // TODO
    role: "BIM lifecycle execution",
    summary:
      "BIM lifecycle execution for process utility piping, cleanroom coordination, structural steel and spool delivery under accelerated schedules.",
    overview:
      "Semiconductor plant construction across Dublin (Ireland) and Israel locations. I directed BIM lifecycle execution covering intricate process utility piping loops, cleanroom infrastructure coordination, heavy structural steel mapping and spool delivery under accelerated schedules.",
    scope: [
      "Process utility piping loops",
      "Cleanroom infrastructure coordination",
      "Heavy structural steel mapping",
      "Prefabrication spool delivery",
    ],
    responsibilities: [
      "Directed BIM lifecycle execution",
      "Coordinated cleanroom infrastructure",
      "Managed spool delivery to accelerated schedules",
    ],
    deliverables: ["Spool drawings", "Coordinated piping & steel models"],
    software: ["AutoCAD Plant 3D"], // TODO: confirm software used
    art: "fab",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
