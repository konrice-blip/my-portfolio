// src/data/data.ts


/* ---------- Types ---------- */




export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}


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

