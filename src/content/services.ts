import type { IconName } from "./skills";

/**
 * SERVICES — edit titles/descriptions freely.
 * `core: true` marks services backed directly by your delivered project experience.
 */
export const services: {
  title: string;
  icon: IconName;
  description: string;
  deliverables: string[];
  core?: boolean;
}[] = [
  {
    title: "Piping & Plant 3D Modelling",
    icon: "pipe",
    core: true,
    description:
      "Spec-driven process and utility piping in AutoCAD Plant 3D, including custom specs, catalogs and project environment setup.",
    deliverables: ["Spec & catalog libraries", "Isometrics", "MTO / BOM"],
  },
  {
    title: "MEP BIM Modelling",
    icon: "fan",
    core: true,
    description:
      "Coordinated Revit MEP models for HVAC, piping and building services, set up for clean worksharing across disciplines.",
    deliverables: ["Revit MEP models", "View templates", "Worksets"],
  },
  {
    title: "BIM Coordination",
    icon: "network",
    core: true,
    description:
      "Federated multi-discipline models with linking, copy/monitor and coordination workflows that keep every trade aligned.",
    deliverables: ["Federated models", "Coordination reports"],
  },
  {
    title: "Clash Detection & Resolution",
    icon: "crosshair",
    core: true,
    description:
      "Hard and soft clash matrices in Navisworks Manage, tracked through to resolution — down to 50 mm scan-vs-model tolerance.",
    deliverables: ["Clash matrices", "Issue tracking", "Resolution log"],
  },
  {
    title: "As-Built & Scan-to-BIM",
    icon: "scan",
    core: true,
    description:
      "Point-cloud processing in Autodesk ReCap and accurate as-built modelling of plant rooms, ventilation and utility networks.",
    deliverables: ["Point-cloud models", "As-built audits"],
  },
  {
    title: "Construction Documentation",
    icon: "files",
    description:
      "Construction-ready orthographic drawings, GA layouts, spool drawings and line sheets extracted directly from the model.",
    deliverables: ["GA drawings", "Spool drawings", "Line sheets"],
  },
  {
    title: "Structural BIM Modelling",
    icon: "columns",
    description:
      "Structural steel modelling and mapping to support piping supports, platforms and coordinated plant layouts.",
    deliverables: ["Steel models", "Support layouts"],
  },
  {
    title: "Architectural BIM Modelling",
    icon: "building",
    description:
      "Architectural base models that give MEP and process teams an accurate, coordinated envelope to design within.",
    deliverables: ["Revit models", "Plans & sections"],
  },
  {
    title: "Revit Family Creation",
    icon: "shapes",
    description:
      "Parametric, data-rich Revit families for equipment, fittings and components — built to your naming and LOD standards.",
    deliverables: ["Parametric families", "Shared parameters"],
  },
  {
    title: "BIM Model Auditing",
    icon: "shield",
    description:
      "Model health, database integrity and specification audits so your model is reliable before it drives fabrication.",
    deliverables: ["Audit reports", "Spec compliance checks"],
  },
];
