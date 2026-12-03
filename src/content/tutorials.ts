/**
 * PLANT 3D TUTORIALS — learner course content.
 * Draft written from general AutoCAD Plant 3D workflows. Review each lesson against
 * your own practice and the current software version before publishing.
 */
export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Lesson = {
  slug: string;
  order: number;
  title: string;
  level: Level;
  /** YouTube video ID (the part after ?v=). "TODO" until the video is uploaded. */
  youtubeId: string;
  minutes: number;
  summary: string;
  objectives: string[];
  sections: { heading: string; body: string[]; steps?: string[] }[];
  tips: string[];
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
    youtubeId: "TODO",
    order: 1,
    title: "Getting to know the workspace and starting a project",
    level: "Beginner",
    minutes: 12,
    summary: "Learn how Plant 3D is organised and how a project is created before any piping is drawn.",
    objectives: [
      "Identify the main parts of the Plant 3D workspace",
      "Create a new project with a clear folder structure",
      "Understand why project settings come before modelling",
    ],
    sections: [
      {
        heading: "The workspace",
        body: [
          "Plant 3D builds on AutoCAD, so the drawing area, command line and ribbon will feel familiar. The difference is the Plant tabs, which provide piping tools, specifications and extraction commands.",
          "Spend a few minutes exploring the ribbon before you start. Knowing where the piping tools live saves time later.",
        ],
      },
      {
        heading: "Creating a project",
        body: [
          "A Plant 3D project is a self-contained set of folders holding drawings, specifications, catalogs and the database that links them. Keep one project per facility or area, and never share a project folder between two live jobs.",
        ],
        steps: [
          "Open the Project Manager and choose to create a new project.",
          "Give the project a short, unique name with no spaces, for example PLANT_A_PCW.",
          "Choose a location on a fast local drive, not a synced cloud folder.",
          "Confirm the project opens and shows the default folders.",
        ],
      },
    ],
    tips: [
      "Use consistent naming from day one. Renaming a project later is harder than naming it correctly now.",
      "Back up the project folder regularly, especially before large imports or catalog changes.",
    ],
  },
  {
    slug: "specifications-and-catalogs",
    youtubeId: "TODO",
    order: 2,
    title: "Specifications and the Spec Editor",
    level: "Beginner",
    minutes: 18,
    summary: "A specification tells Plant 3D which components are allowed for a piping class. This lesson shows how to read and edit one.",
    objectives: [
      "Explain what a piping specification controls",
      "Open and read an existing specification",
      "Understand how components are chosen from catalogs",
    ],
    sections: [
      {
        heading: "What a specification controls",
        body: [
          "A specification (often called a spec or pipe class) is a rule set. It lists the pipe sizes, materials, fittings, flanges and valves that may be used for a given service, such as process water or utility steam.",
          "When you place a fitting, Plant 3D only offers components that the active specification allows. This is how design intent is enforced in the model.",
        ],
      },
      {
        heading: "Reading a specification in the Spec Editor",
        body: [
          "The Spec Editor lists each specification as a set of rows. Each row describes a size range and the component types available for it. Read the rows top to bottom and check the material and rating before you change anything.",
        ],
        steps: [
          "Open the Spec Editor from the Specs tools.",
          "Select an existing specification and read its header: material, rating and corrosion allowance.",
          "Scroll the size rows and note which components are available for the sizes you use most.",
          "Close without saving until you understand the layout.",
        ],
      },
    ],
    tips: [
      "Never edit a specification that is already used in a live project without a review. Copy it first and change the copy.",
      "Check the code and rating your project requires before adding components. The client's standard always wins.",
    ],
  },
  {
    slug: "routing-pipes",
    youtubeId: "TODO",
    order: 3,
    title: "Routing pipes and placing components",
    level: "Beginner",
    minutes: 20,
    summary: "Route pipe runs with the piping tools, place fittings and connect branches cleanly.",
    objectives: [
      "Start and end a pipe run at specific points",
      "Place fittings and change pipe sizes",
      "Connect a branch to a main line",
    ],
    sections: [
      {
        heading: "Drawing a run",
        body: [
          "Piping is drawn as runs. Each run has a size and a specification, and Plant 3D keeps the components in a run connected as you draw. Start a run at an existing nozzle or a clean endpoint, and use the snap settings to keep the geometry exact.",
        ],
        steps: [
          "Choose the piping command for the specification you need.",
          "Set the pipe size in the command options before you click the first point.",
          "Click along the route, using ortho or snap to keep runs square.",
          "Finish the run and check it in a 3D view from two directions.",
        ],
      },
      {
        heading: "Branches and size changes",
        body: [
          "Use a tee or a branch fitting when a run splits. Plant 3D places the correct fitting from the specification when the branch size is set. Reducers and size changes are placed the same way, from the component list.",
        ],
        steps: [
          "Start the branch from the centre of the main line, not from an endpoint.",
          "Confirm the fitting type in the properties before you continue.",
          "Use the Inspect or properties panel to verify each connection.",
        ],
      },
    ],
    tips: [
      "Rotate the view often. A run that looks connected from the top may be floating in elevation.",
      "Keep runs on a consistent elevation grid so isometrics come out readable.",
    ],
  },
  {
    slug: "isometrics-and-drawings",
    youtubeId: "TODO",
    order: 4,
    title: "Creating isometric drawings",
    level: "Intermediate",
    minutes: 22,
    summary: "Extract clean isometric drawings from the model so fabrication and installation teams can read them.",
    objectives: [
      "Generate an isometric from a routed run",
      "Adjust the drawing style and annotation",
      "Check the drawing against the model before issue",
    ],
    sections: [
      {
        heading: "From model to isometric",
        body: [
          "An isometric is generated from the routed model, so it is only as good as the model. Route cleanly, name your lines consistently and check the spec before you extract anything.",
        ],
        steps: [
          "Select the run or line group you want to draw.",
          "Open the isometric generation command and choose the drawing style for your project.",
          "Place the isometric on a sheet and check the view orientation.",
          "Review the annotation: line numbers, sizes and material should match the model.",
        ],
      },
      {
        heading: "Checking before issue",
        body: [
          "Before issuing a drawing, compare it with the model from the same viewpoint. Confirm that every component is present, that there are no duplicate lines, and that the bill of materials matches the drawing.",
        ],
        steps: [
          "Compare each isometric with the model in a 3D view.",
          "Check the line list and the material take-off numbers.",
          "Record the revision and reviewer on the title block.",
        ],
      },
    ],
    tips: [
      "A clean isometric is a communication tool. Remove any annotation that does not help the person building the line.",
    ],
  },
  {
    slug: "material-take-off",
    youtubeId: "TODO",
    order: 5,
    title: "Material take-off (MTO) and reports",
    level: "Intermediate",
    minutes: 16,
    summary: "Turn your model into an accurate list of components and quantities for procurement and fabrication.",
    objectives: [
      "Understand what a material take-off contains",
      "Generate a component report from the model",
      "Check quantities before handing the list over",
    ],
    sections: [
      {
        heading: "What an MTO is",
        body: [
          "A material take-off lists every component, pipe length and fitting needed to build a set of lines. Because it is generated from the model, a clean model gives you a reliable list. A messy model gives you a messy list.",
        ],
        steps: [
          "Select the lines or area you want to report on.",
          "Run the material take-off or bill of materials command.",
          "Choose the report template your project uses.",
          "Export the list to the format your procurement team needs.",
        ],
      },
      {
        heading: "Checking the numbers",
        body: [
          "Spot-check the report against the model. Pick three lines, count the components by hand and compare. Investigate any difference before the list leaves your desk.",
        ],
      },
    ],
    tips: [
      "Agree the report template with procurement at the start of a job, not at the end.",
      "Always keep the model revision and the report date together, so everyone knows which version the numbers came from.",
    ],
  },
  {
    slug: "advanced-spec-library",
    order: 6,
    title: "Advanced: building a specification library",
    level: "Advanced",
    youtubeId: "TODO",
    minutes: 25,
    summary: "Build and maintain a company specification library that stays consistent across projects. Outline only — replace with the finished lesson.",
    objectives: [
      "Structure a specification library by piping class and service",
      "Keep component catalogs consistent between projects",
      "Audit a library before it goes into live projects",
    ],
    sections: [
      {
        heading: "Outline",
        body: [
          "This is a placeholder for an advanced lesson. Replace the summary, objectives, notes and video ID once the lesson is recorded.",
        ],
      },
    ],
    tips: ["Advanced lessons are the reason learners create an account, so keep the notes as useful as the video."],
  },
];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);
