/* ---------- Tech Stack ---------- */
export interface Skill {
  name: string;
  icon: string | null; // TODO: add icon path, null = blank for now
}

export interface SkillGroup {
  category: string;
  items: Skill[];
}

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