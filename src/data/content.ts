/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text, stops, jobs, projects, skills and links in this file.
 *  Components only read from it — you never need to touch them for copy.
 *  Search for "<" to find every placeholder still waiting to be filled in.
 * ─────────────────────────────────────────────────────────────
 */

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type StopKind = "home" | "school" | "college" | "office";

/** Colour variations for the reusable school drawing. */
export type SchoolVariant = "terracotta" | "sage" | "sky" | "ochre" | "plum" | "brick";

/** Drawing variations for the office stops. */
export type OfficeVariant = "desk" | "studio" | "tower";

export interface JourneyStop {
  id: string;
  kind: StopKind;
  /** Small handwritten label above the card (Caveat font). */
  label: string;
  /** Main line of the card. */
  title: string;
  /** School / college / company name. */
  place?: string;
  /** Years, classes or dates. */
  period?: string;
  /** One or two short sentences. */
  detail?: string;
  /** Handwritten note drawn on the route AFTER this stop (time passing). */
  noteAfter?: string;
  schoolVariant?: SchoolVariant;
  officeVariant?: OfficeVariant;
  /** Marks the current destination: glows and gets a pulsing "Now" badge. */
  current?: boolean;
}

export interface WorkHighlight {
  title: string;
  summary: string;
  points: string[];
  /** Short handwritten note shown beside the card on desktop. */
  note: string;
  /** Optional public link, e.g. the product website. */
  link?: { label: string; href: string };
}

export interface Project {
  title: string;
  description: string;
  points: string[];
  tags: string[];
  /** Optional link; leave undefined to hide the "View" button. */
  href?: string;
  status?: "coming-soon";
  cover: "pdf" | "map" | "rag" | "designer" | "learning";
}

export interface SkillGroup {
  name: string;
  icon: "frontend" | "backend" | "database" | "desktop" | "ai" | "tools";
  skills: string[];
}

/* ------------------------------------------------------------------ */
/*  Profile                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Monu",
  greeting: "Hi, I'm Monu",
  headline: "I build business software, end to end.",
  role: "Full-Stack Developer · Flutter Web · Node.js · Next.js",
  bio: "I build business software end to end: vendor management systems (sales, purchase, inventory, reporting), CRMs and desktop design tools, from MariaDB stored procedures and Node.js APIs to Flutter web and Next.js front ends.",
  /** Written as a logic formula; the legend below explains the letters. */
  quote: "∀x ((I(x) ∧ ¬F(x)) → ¬C(x))",
  quoteLegend: [
    { symbol: "I", meaning: "Investment" },
    { symbol: "F", meaning: "Future" },
    { symbol: "C", meaning: "Continue" },
  ],
  /** Plain-language reading, shown small under the legend. Leave "" to hide. */
  quoteMeaning: "If it's an investment with no future, don't continue it.",
  quoteAuthor: "", // e.g. "— Monu" or leave empty
  photo: "/images/me.jpg",
  photoAlt: "Portrait of Monu, smiling, in a maroon shirt and white scarf",
  location: "", // optional, e.g. "<CITY>, India"
};

export const links = {
  github: "https://github.com/imparasite",
  linkedin: "https://www.linkedin.com/in/sastastudent",
  email: "monuxchauhan@gmail.com",
  resume: "/resume.pdf",
};

export const site = {
  title: "Monu · Full-Stack Developer",
  description:
    "Monu is a full-stack developer building business software end to end: Flutter web, Node.js, Next.js and MariaDB.",
  /** Used for absolute URLs in metadata. Change after you deploy. */
  url: "https://<YOUR_DOMAIN>",
};

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const nav = [
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ */
/*  Journey: education stops (in order along the route)               */
/* ------------------------------------------------------------------ */

export const journeyIntro = {
  eyebrow: "The painted route",
  title: "The Journey",
  text: "Every road on this map is one I actually walked. Scroll, and follow the dashed line from home to where I am today.",
};

export const educationStops: JourneyStop[] = [
  {
    id: "home",
    kind: "home",
    label: "where it all began",
    title: "Home",
    detail: "Curiosity, a lot of questions, and the first time I took something apart to see how it worked.",
    noteAfter: "~ off to school ~",
  },
  {
    id: "school-1",
    kind: "school",
    label: "first steps",
    title: "Primary years",
    place: "School 1",
    period: "Government primary school · ~2 years",
    schoolVariant: "sky",
    noteAfter: "~ 2 years ~",
  },
  {
    id: "school-2",
    kind: "school",
    label: "ABCs & 123s",
    title: "Nursery – 2nd",
    place: "School 2",
    period: "Nursery – Class 2",
    schoolVariant: "ochre",
  },
  {
    id: "school-3",
    kind: "school",
    label: "a new building",
    title: "3rd – 6th",
    place: "School 3",
    period: "Class 3 – Class 6",
    schoolVariant: "sage",
    noteAfter: "~ 4 years ~",
  },
  {
    id: "school-4",
    kind: "school",
    label: "middle school",
    title: "7th – 8th",
    place: "School 4",
    period: "Class 7 – Class 8",
    schoolVariant: "terracotta",
    noteAfter: "~ 2 years ~",
  },
  {
    id: "school-5",
    kind: "school",
    label: "board exams!",
    title: "9th – 10th",
    place: "School 5",
    period: "Class 9 – Class 10",
    schoolVariant: "plum",
    noteAfter: "~ 2 years ~",
  },
  {
    id: "school-6",
    kind: "school",
    label: "senior secondary",
    title: "11th – 12th",
    place: "School 6",
    period: "Class 11 – Class 12",
    schoolVariant: "brick",
    noteAfter: "~ 2 years ~",
  },
  {
    id: "college",
    kind: "college",
    label: "where code clicked",
    title: "B.Tech · CSE",
    place: "Accurate Institute of Management & Technology, Greater Noida",
    period: "2021 – 2025",
    noteAfter: "~ 4 years ~",
  },
];

/* ------------------------------------------------------------------ */
/*  Work: route stops + detail cards                                   */
/* ------------------------------------------------------------------ */

export const workIntro = {
  eyebrow: "Chapter two",
  title: "Work",
  text: "Teaching while still in college, a short detour into games and AR/VR, and then the work I do every day now.",
};

export const workStops: JourneyStop[] = [
  {
    id: "coding-ninjas",
    kind: "office",
    officeVariant: "desk",
    label: "teaching others",
    title: "Teaching Assistant",
    place: "Coding Ninjas",
    period: "Jun 2023 – Aug 2024 · ~1.2 years",
    detail: "Helped students debug code, explained DSA and programming concepts, and reviewed doubts.",
    noteAfter: "~ 1.2 years ~",
  },
  {
    id: "abhiwan",
    kind: "office",
    officeVariant: "studio",
    label: "a short detour",
    title: "Game Developer",
    place: "Abhiwan",
    period: "~2 months", // add dates here, e.g. "Sep 2024 – Oct 2024 · ~2 months"
    detail: "Worked on games, AR/VR and 3D experiences. A short stint, followed by a career break to regroup and plan what came next.",
    noteAfter: "~ 2 months ~",
  },
  {
    id: "satzy",
    kind: "office",
    officeVariant: "tower",
    label: "you are here",
    title: "Software Developer",
    place: "Satzy Software Pvt. Ltd.",
    period: "Feb 2025 – Present",
    detail:
      "Started by upgrading SAMS, an office management product for architects, then went on to build an inventory management system and more.",
    current: true,
  },
];

/**
 * Work highlights at Satzy, in the order I worked on them.
 * Written in plain business language: no tool or tech-stack names here.
 */
export const workDetails = {
  company: "Satzy Software",
  heading: "What I build at Satzy",
  period: "Feb 2025 – Present",
  highlights: [
    {
      title: "SAMS: office management for architects",
      summary:
        "I started by upgrading SAMS, an existing all-in-one management product for architecture and interior design firms, available on the web and as a mobile app.",
      points: [
        "Improved and extended a product already in daily use by design firms",
        "Built a lead management module to follow every enquiry from first contact",
        "Brought in leads from IndiaMART automatically",
      ],
      note: "where it started",
      link: { label: "Visit SAMS", href: "https://sams.satzy.in" },
    },
    {
      title: "Inventory Management System",
      summary: "Then I started building a complete system for sales, purchasing, stock and reporting, used every day to run the business.",
      points: [
        "Sales: invoices, quotations and printable documents",
        "Purchases and payment tracking",
        "Stock management across items",
        "Reports: item-wise profit, staff-wise profit and monthly payments, ready to export",
      ],
      note: "built from scratch",
    },
    {
      title: "Secure share links",
      summary: "Customer-facing pages to share item lists with clients.",
      points: [
        "Each customer gets a private link that shows only their own list",
        "Fast to open, with nothing for the customer to install or sign in to",
      ],
      note: "for customers",
    },
    {
      title: "Session tracking",
      summary: "Knowing who is online, from where, and closing sessions cleanly.",
      points: ["Live presence for every signed-in user", "Login location for each session", "Automatic logout when the tab is closed"],
      note: "security & visibility",
    },
    {
      title: "Slim Aluminium Partition Designer",
      summary: "A desktop design tool for planning aluminium partitions, from first sketch to a finished drawing.",
      points: [
        "Drawing editor with ready-made templates, snapping and layers",
        "Undo / redo, and export to image or PDF",
        "Next up: fabrication lists and cutting optimisation",
      ],
      note: "and so on…",
    },
  ] satisfies WorkHighlight[],
};

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export const projectsIntro = {
  eyebrow: "Side quests",
  title: "Projects",
  text: "Things I built to learn something properly.",
};

export const projects: Project[] = [
  {
    title: "PDF Editor",
    description: "A smooth, mobile-friendly PDF annotator in the browser.",
    points: ["Annotations", "Pinch-zoom", "High-DPI mobile canvas rendering", "Flicker-free double buffering"],
    tags: ["React", "Next.js", "Canvas"],
    href: undefined, // "<PDF EDITOR LINK>"
    cover: "pdf",
  },
  {
    title: "India Map Explorer",
    description: "An interactive map of India with a page for every state.",
    points: ["D3.js + TopoJSON rendering", "Next.js dynamic routes"],
    tags: ["D3.js", "TopoJSON", "Next.js"],
    href: undefined, // "<INDIA MAP LINK>"
    cover: "map",
  },
  {
    title: "RAG over YouTube transcripts",
    description: "Ask questions about videos and get answers that cite the exact moment.",
    points: ["Transcript chunking", "Timestamp and source metadata", "Evaluation with a golden dataset"],
    tags: ["RAG", "Embeddings", "LLM APIs"],
    href: undefined, // "<RAG PROJECT LINK>"
    cover: "rag",
  },
  {
    title: "Slim Aluminium Designer",
    description: "A CAD-style 2D desktop editor for aluminium partitions, with PNG / PDF export.",
    points: ["Templates, snapping, layers", "Undo / redo"],
    tags: ["Electron", "React", "Konva", "SQLite"],
    href: undefined,
    cover: "designer",
  },
  {
    title: "SastaStudent",
    description: "A simple, static learning website for students.",
    points: ["Fast static pages", "Coming soon"],
    tags: ["Next.js", "Static site"],
    status: "coming-soon",
    cover: "learning",
  },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export const skillsIntro = {
  eyebrow: "Toolbox",
  title: "Skills",
};

export const skillGroups: SkillGroup[] = [
  { name: "Frontend", icon: "frontend", skills: ["Flutter (web)", "Dart", "React", "Next.js", "TypeScript", "Tailwind"] },
  { name: "Backend", icon: "backend", skills: ["Node.js", "Express", "REST APIs", "PHP (basic)"] },
  { name: "Database", icon: "database", skills: ["MariaDB / MySQL", "Stored procedures", "Query optimisation"] },
  { name: "Desktop & graphics", icon: "desktop", skills: ["Electron", "Konva", "Canvas", "D3.js"] },
  { name: "AI", icon: "ai", skills: ["RAG pipelines", "Embeddings", "LLM APIs"] },
  { name: "Tools", icon: "tools", skills: ["Git", "Claude Code", "VS Code"] },
];

/* ------------------------------------------------------------------ */
/*  Currently exploring                                                */
/* ------------------------------------------------------------------ */

export const exploring = {
  title: "Currently exploring",
  items: [
    { name: "AI / ML", detail: "transformers, RAG" },
    { name: "3D on the web", detail: "Three.js / R3F" },
    { name: "Desktop design tools", detail: "CAD-style editors" },
  ],
};

/* ------------------------------------------------------------------ */
/*  Contact + ending                                                   */
/* ------------------------------------------------------------------ */

export const contact = {
  eyebrow: "Say hello",
  title: "Let's build something",
  text: "Have a project, a role, or just want to talk about business software, Flutter or Next.js? My inbox is open.",
  emailLabel: "Email me",
  resumeLabel: "Download résumé",
};

export const ending = {
  title: "The End",
  subtitle: "…or just the beginning.",
  builtWith: "Built with Next.js",
};

/* ------------------------------------------------------------------ */
/*  The Goal Race (its own page: /goal-race)                           */
/* ------------------------------------------------------------------ */

export type RaceStage = "sleep" | "knock" | "snooze" | "open" | "race";

export const goalRace = {
  navLabel: "The Goal Race",
  title: "The Goal Race",
  subtitle: "Me vs Success: the race has started. The finish line is still unknown.",
  /** One caption per scene, in order. `ms` is how long the scene plays before the next one. */
  story: [
    { stage: "sleep", ms: 3400, text: "One lazy morning, I was fast asleep in my room." },
    { stage: "knock", ms: 2600, text: "Then Success came to my door: the best opportunity I'd ever had. Khat! Khat!" },
    { stage: "snooze", ms: 3000, text: "I heard it. I rolled over. \"Just five more minutes…\"" },
    { stage: "open", ms: 3800, text: "When I finally opened the door, Success was already walking away." },
    {
      stage: "race",
      ms: 0,
      text: "So I started running. The race is on, but when, how and where I'll catch Success, I don't know yet.",
    },
  ] satisfies { stage: RaceStage; ms: number; text: string }[],
  sounds: { knock: "khat!", snooze: "5 more minutes…", wait: "wait!" },
  labels: { me: "Me", success: "success" },
  /**
   * Signposts that pass by during the race, in a loop. When I run past one, the gap changes by
   * `gap` metres: negative = I get closer (achievements, good habits), positive = I fall behind.
   * Add your own real achievements here as they happen.
   */
  milestones: [
    { text: "Day 1", gap: 0 },
    { text: "excuses", gap: 7 },
    { text: "B.Tech done", gap: -6 },
    { text: "comfort zone", gap: 8 },
    { text: "first job", gap: -7 },
    { text: "when?", gap: 0 },
    { text: "hard work", gap: -6 },
    { text: "lazy day", gap: 6 },
    { text: "discipline", gap: -5 },
    { text: "how?", gap: 0 },
    { text: "consistency", gap: -6 },
    { text: "where?", gap: 0 },
    { text: "finish line ?", gap: 0 },
  ] satisfies { text: string; gap: number }[],
  soundOn: "Sound on",
  soundOff: "Sound off",
  /** Shown on the race screen: nobody knows where the finish line is yet. */
  finish: "finish line: ?",
  sprintLabel: "Run faster",
  sprintHint: "Hold the button, tap the scene, or hold Space",
  spurt: "So close… not yet.",
  moral: "I'm behind, but I'm running. Someday, somewhere, somehow, I'll catch it.",
  replay: "Replay story",
  skip: "Skip to the race",
  back: "Back to portfolio",
};
