/**
 * PLANT 3D VIDEO TUTORIALS — lesson catalogue.
 * Each lesson is a video lecture. Set `youtubeId` once a video is uploaded;
 * until then the lesson shows a video slot (the video host is not chosen yet).
 * Downloads (input files for students) are listed once per chapter, at its end.
 */
export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Lesson = {
  slug: string;
  order: number;
  title: string;
  level: Level;
  /** Video ID for the embed. "TODO" until the video is uploaded and the host is chosen. */
  youtubeId: string;
  minutes: number;
  summary: string;
};

export type Download = {
  label: string;
  /** File path or URL. "TODO" until the file is uploaded. */
  file: string;
};

export type Chapter = {
  id: string;
  title: string;
  level: Level;
  /** Lesson slugs in viewing order. */
  lessons: string[];
  /** Input files for students, shown once at the end of the chapter. */
  downloads: Download[];
};

export const course = {
  title: "AutoCAD Plant 3D tutorials",
  intro:
    "Video tutorials on the Plant 3D workflow I use on real piping and MEP projects: project setup, specifications, routing, isometrics and material take-off. Beginner and intermediate lessons are free. Advanced lessons need a free account.",
};

/** Lessons at this level or above need a signed-in account. */
export const SIGN_IN_LEVELS: Level[] = ["Advanced"];
export const requiresAccount = (lesson: Lesson) => SIGN_IN_LEVELS.includes(lesson.level);

export const lessons: Lesson[] = [
  {
    slug: "interface-and-project-setup",
    order: 1,
    title: "Getting to know the workspace and starting a project",
    level: "Beginner",
    youtubeId: "TODO",
    minutes: 12,
    summary: "Learn how Plant 3D is organised and how a project is created before any piping is drawn.",
  },
  {
    slug: "specifications-and-catalogs",
    order: 2,
    title: "Specifications and the Spec Editor",
    level: "Beginner",
    youtubeId: "TODO",
    minutes: 18,
    summary: "A specification tells Plant 3D which components are allowed for a piping class. This lesson shows how to read and edit one.",
  },
  {
    slug: "routing-pipes",
    order: 3,
    title: "Routing pipes and placing components",
    level: "Beginner",
    youtubeId: "TODO",
    minutes: 20,
    summary: "Route pipe runs with the piping tools, place fittings and connect branches cleanly.",
  },
  {
    slug: "isometrics-and-drawings",
    order: 4,
    title: "Creating isometric drawings",
    level: "Intermediate",
    youtubeId: "TODO",
    minutes: 22,
    summary: "Extract clean isometric drawings from the model so fabrication and installation teams can read them.",
  },
  {
    slug: "material-take-off",
    order: 5,
    title: "Material take-off (MTO) and reports",
    level: "Intermediate",
    youtubeId: "TODO",
    minutes: 16,
    summary: "Turn your model into an accurate list of components and quantities for procurement and fabrication.",
  },
  {
    slug: "advanced-spec-library",
    order: 6,
    title: "Advanced: building a specification library",
    level: "Advanced",
    youtubeId: "TODO",
    minutes: 25,
    summary: "Build and maintain a company specification library that stays consistent across projects. Outline only — replace with the finished lesson.",
  },
];

/** Chapters group lessons by level. Add input files to `downloads` when they are ready. */
export const chapters: Chapter[] = [
  {
    id: "chapter-1",
    title: "Chapter 1 — Foundations",
    level: "Beginner",
    lessons: lessons.filter((l) => l.level === "Beginner").map((l) => l.slug),
    downloads: [{ label: "Input files — to be added", file: "TODO" }],
  },
  {
    id: "chapter-2",
    title: "Chapter 2 — Working models",
    level: "Intermediate",
    lessons: lessons.filter((l) => l.level === "Intermediate").map((l) => l.slug),
    downloads: [{ label: "Input files — to be added", file: "TODO" }],
  },
  {
    id: "chapter-3",
    title: "Chapter 3 — Advanced",
    level: "Advanced",
    lessons: lessons.filter((l) => l.level === "Advanced").map((l) => l.slug),
    downloads: [{ label: "Input files — to be added", file: "TODO" }],
  },
];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);

/** The chapter a lesson belongs to, and whether it is the last lesson in that chapter. */
export function chapterFor(slug: string) {
  const chapter = chapters.find((c) => c.lessons.includes(slug));
  if (!chapter) return undefined;
  return { chapter, isLast: chapter.lessons[chapter.lessons.length - 1] === slug };
}
