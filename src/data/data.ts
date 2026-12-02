// src/data/data.ts

/* ---------- Types ---------- */

export interface NavItem {
  label: string;
  href: string; // section id
}

export interface Skill {
  name: string;
  icon: string | null; // TODO: add icon path, null = blank for now
}

export interface SkillGroup {
  category: string;
  items: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface Project {
  title: string;
  role?: string;
  period?: string;
  bullets: string[];
  stack: string[];
  link: string | null; // null = to be added
  image: string | null; // null = to be added
}

/* ---------- Header ---------- */

export const header = {
  icon: "/icons/logo.svg", // TODO: replace with your actual icon path
  name: "Rai_Jen",
};

export const navbar: NavItem[] = [
  { label: "About Me", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Experiences", href: "#experiences" },
  { label: "Projects", href: "#projects" },
  { label: "Contacts", href: "#contacts" },
];

/* ---------- About Me ---------- */

export const about = {
  name: "RAIZA JENISS S. LITERATOS",
  title: "FRONT-END DEVELOPER & UI/UX DESIGNER",
  tagline: "Bringing ideas down to Earth.",
};


/* ---------- Tech Stack ---------- */

export const technicalSkills: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "TypeScript", icon: null }, // TODO: icon
      { name: "JavaScript (ES6+)", icon: null }, // TODO: icon
      { name: "HTML5", icon: null }, // TODO: icon
      { name: "CSS3", icon: null }, // TODO: icon
      { name: "C", icon: null }, // TODO: icon
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "React", icon: null }, // TODO: icon
      { name: "Next.js", icon: null }, // TODO: icon
      { name: "Tailwind CSS", icon: null }, // TODO: icon
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Node.js", icon: null }, // TODO: icon
      { name: "Git", icon: null }, // TODO: icon
      { name: "GitHub", icon: null }, // TODO: icon
      { name: "Vercel", icon: null }, // TODO: icon
      { name: "VS Code", icon: null }, // TODO: icon
      { name: "Figma", icon: null }, // TODO: icon
      { name: "Canva", icon: null }, // TODO: icon
      { name: "Vite", icon: null }, // TODO: icon
      { name: "IbisPaintX", icon: null }, // TODO: icon
    ],
  },
];

/* ---------- Experiences ---------- */

export const experiences: Experience[] = [
  {
    role: "Front-End Developer",
    company: "AdDU SAMAHAN System Development",
    period: "2026 – Present",
    bullets: [
      "Built and deployed responsive student-facing websites for SAMAHAN AdDU “Take It Further” and the Social Sciences Cluster AdDU while resolving cross-page UI, layout, and routing QA issues.",
    ],
  },
  {
    role: "Transcriber & Documentation Assistant",
    company: "Part-Time / Freelance",
    period: "2024 – 2026",
    bullets: [
      "Accurately transcribed and documented client audio/video meetings with fast turnaround while organizing and maintaining digital and physical records and client databases for easy retrieval.",
    ],
  },
];

/* ---------- Projects ---------- */

export const projects: Project[] = [
  {
    title: "Samahan AdDU Website",
    role: "Front-End Developer",
    period: "2026",
    bullets: [
      "Built the Privacy Policy page and engineered a multi-tab Guidesite featuring five distinct sub-pages to help students navigate campus processes.",
      "Executed quality assurance (QA) testing and bug fixes across the Privacy Policy, Guidesite, and Office pages prior to launch.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Social Sciences Cluster AdDU Website",
    role: "Front-End Developer",
    period: "2026–2027",
    bullets: [
      "Developed the main Hero Section component, establishing the visual hierarchy and responsive entry point of the site.",
      "Built reusable Profile Page component and “Meet the Officers” section for the Offices page to dynamically showcase student leaders.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Krillion Game Clone",
    bullets: [
      "Recreated core gameplay mechanics, collision detection, and interactive UI states for a browser-based arcade/action game.",
      // TODO: add 1 bullet on a specific technical challenge you solved
      // (e.g., state management, animations, or score tracking)
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Personal Developer Portfolio",
    period: "2026",
    bullets: [
      "Built a personal portfolio with a galaxy-to-Earth concept that gives the design a deeper story and pulls visitors into my personality, ideas, and perspective.",
      "Showcases my front-end development and UI/UX design skills, layout ideas, and visual style, complete with a Dev Mode switch on my technical skills for visitors who prefer non-technical explanations.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: null, // TODO
    image: null, // TODO
  },
];

/* ---------- Contact Me ---------- */

export const contact = {
  // left side
  heading: "Let’s work together!",
  description:
    "I’m open to freelance projects, collaborations, and full-time opportunities. Drop me a message.",
  // right side
  button: {
    label: "Click to Email",
    href: null,
  },
  // bottom, dangling from the roots
  footerText: "You can also check out my",
};