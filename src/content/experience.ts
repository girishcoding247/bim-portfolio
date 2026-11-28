/** EXPERIENCE — taken from your CV. Add new roles at the top of the list. */
export const experience = [
  {
    company: "Everest Technical Services",
    location: undefined as string | undefined, // TODO: add office location if desired
    title: "Piping & Mechanical BIM Engineer (Plant 3D Administrator)",
    period: "Aug 2023 — Present",
    current: true,
    summary:
      "Lead AutoCAD Plant 3D Administrator for the main contractor — owning environment setup, database integrity, spec libraries and sub-contractor integration.",
    responsibilities: [
      "Own Plant 3D project environment setup, database integrity and custom specification libraries",
      "Author, test and audit high-performance piping specs and component catalogs in Spec Editor, per process pipe class data and API codes",
      "Prepare coordinated Revit MEP models: view setups, browser organisation, copy/monitor and worksharing",
      "Execute Scan-to-BIM point-cloud transformations in Autodesk ReCap for boiler rooms, ventilation and water/refrigerant lines",
      "Run multi-discipline scan-vs-model QA/QC in Navisworks Manage within a strict 50 mm tolerance",
      "Lead database extraction for isometrics, orthographics, line sheets and synchronised MTO/BOM lists",
    ],
    highlights: [
      "Custom AutoLISP automation cut a batch CAD update schedule from 100 hours to 7 hours",
      "Error-free, automated isometric and MTO extraction workflows",
    ],
    projects: ["Intel Tool Install & PCW Skid", "Sanofi Plant Care"], // TODO: confirm mapping
  },
  {
    company: "Pinnacle Infotech Solutions",
    location: "Jaipur, India",
    title: "Project Lead — Process Piping & Structural BIM",
    period: "Oct 2021 — Aug 2023",
    current: false,
    summary:
      "Led engineering delivery, quality tracking and timelines for multi-disciplinary modelling teams on international industrial fabrication facilities.",
    responsibilities: [
      "Spearheaded delivery and quality tracking for modelling squads, concept to construction stage",
      "Validated and synchronised project catalogs, P&ID schematics, prefabrication spools and GA layouts",
      "Audited plant databases and ran system-wide interference resolution to ASME codes and client specs",
    ],
    highlights: [
      "Onboarded, coached and evaluated 10+ junior engineers in Plant 3D, worksets, linking and QA frameworks",
    ],
    projects: [] as string[], // TODO: add projects delivered here
  },
];
