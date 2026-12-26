import Image from "next/image";
import { ProjectsContainer } from "../ui/projects-container";

const PROJECTS_ICON_PATH = "/icons/projects";

const projectsSVG = [
  {
    id: "clouds",
    src: `${PROJECTS_ICON_PATH}/clouds.svg`,
    className: "bottom-0 left-0 w-full",
  },
  {
    id: "sky-diver",
    src: `${PROJECTS_ICON_PATH}/sky-diver.svg`,
    className: "top-[5vw] left-[6.5vw] w-[12vw] md:top-[2.5vw] md:left-[5.3vw] md:w-[13.7vw]",
  },
];

export interface Project {
  title: string;
  tab: string; // short label shown on the tab
  role?: string;
  period?: string;
  description: string;
  stack: string[];
  link: string | null; // null = to be added
  image: string | null; // null = to be added
}

const nextStack = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

const projects: Project[] = [
  {
    title: "Social Sciences Cluster AdDU Website",
    tab: "SS SEC Website",
    role: "Front-End Developer",
    period: "2026–2027",
    description:
      "Developed the main Hero Section, establishing the visual hierarchy and responsive entry point of the site. Built a reusable Profile Page component and a “Meet the Officers” section for the Offices page to showcase student leaders.",
    stack: nextStack,
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Personal Developer Portfolio",
    tab: "Portfolio",
    role: "Front-End Developer",
    period: "2026",
    description:
      "A personal portfolio with a galaxy-to-Earth concept that tells a deeper story about my personality and perspective. It showcases my front-end and UI/UX design skills, with a Dev Mode switch on technical skills.",
    stack: nextStack,
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Samahan AdDU Website",
    tab: "Samahan",
    role: "Front-End Developer",
    period: "2026",
    description:
      "Built the Privacy Policy page and a multi-tab Guidesite with five sub-pages to help students navigate campus processes. Ran QA testing and bug fixes across the Privacy Policy, Guidesite, and Office pages before launch.",
    stack: nextStack,
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Compatibility Quiz Game",
    tab: "Quiz Game",
    role: "Front-End Developer",
    period: "2026",
    description:
      "An engaging 25-question prototype quiz designed to evaluate compatibility based on the creator’s personal preferences. By analyzing user responses, the game calculates a percentage-based compatibility score, categorizing relationships into outcomes such as close friends, colleagues, or strangers. Developed strictly for entertainment and testing purposes, this project blends lighthearted fun with interactive, user-friendly web design.",
    stack: ["CSS", "HTML", "JavaScript"],
    link: null, // TODO
    image: null, // TODO
  },
  {
    title: "Grades",
    tab: "Grades",
    description: "Description coming soon.", // TODO
    stack: [], // TODO
    link: null, // TODO
    image: null, // TODO
  },
];

export default function Projects() {
  return (
    <div className="relative isolate pt-[6vw] pb-[20vw] md:pt-[4vw] md:pb-[16vw]">
      {projectsSVG.map((svg) => (
        <Image
          key={svg.id}
          src={svg.src}
          alt=""
          width={1920}
          height={400}
          className={`pointer-events-none absolute -z-10 h-auto ${svg.className}`}
        />
      ))}

      <header className="mb-[3.5vw] text-center text-proj-btn md:mb-[5vw]">
        <h2 className="text-mobile-heading uppercase md:text-section-heading">Projects</h2>
        <p className="text-mobile-body md:text-subheading">
          click between tabs to check out my various projects
        </p>
      </header>

      <ProjectsContainer
        projects={projects.map((p) => ({
          title: p.title,
          tab: p.tab,
          role: p.role,
          year: p.period,
          description: p.description,
          image: p.image,
          demoUrl: p.link,
          techStack: p.stack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-proj-chip px-[1.5vw] py-[0.5vw] text-mobile-small md:px-[1.2vw] md:py-[0.3vw] md:text-ads uppercase text-proj-chip-text"
            >
              {t}
            </span>
          )),
        }))}
      />
    </div>
  );
}