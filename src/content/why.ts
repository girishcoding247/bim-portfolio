import type { IconName } from "./skills";

/** WHY WORK WITH ME — each claim is paired with evidence from your CV. */
export const reasons: { title: string; icon: IconName; body: string; proof: string }[] = [
  {
    title: "Technical accuracy",
    icon: "target",
    body: "Models validated against scans and specifications, not just visually checked.",
    proof: "50 mm scan-vs-model QA/QC tolerance",
  },
  {
    title: "Attention to detail",
    icon: "search",
    body: "Spec and catalog libraries authored and audited so every component is the right one.",
    proof: "Specs aligned to ASME B31.3 / B31.1",
  },
  {
    title: "Multidisciplinary coordination",
    icon: "network",
    body: "Piping, structural steel, HVAC and MEP brought together in one coordinated model.",
    proof: "Hard & soft clash matrices in Navisworks",
  },
  {
    title: "Efficient BIM workflows",
    icon: "workflow",
    body: "Repetitive work scripted away, freeing time for engineering decisions.",
    proof: "AutoLISP: 100 hrs → 7 hrs",
  },
  {
    title: "International collaboration",
    icon: "globe",
    body: "Experienced working with main contractors and sub-contractors on overseas programmes.",
    proof: "Projects in Ireland & Israel",
  },
  {
    title: "Timely delivery & leadership",
    icon: "users",
    body: "Delivery, quality tracking and timelines owned for modelling teams on accelerated schedules.",
    proof: "Led & coached 10+ engineers",
  },
];
