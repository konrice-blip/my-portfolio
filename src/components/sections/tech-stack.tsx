import Image from "next/image";
import TechCard, { type TechCategory } from "../ui/tech-card";

interface TechCategoryStack {
  title: string;
  category: TechCategory;
  direction: "left" | "right";
  duration: number;
}

const techCardStack: TechCategoryStack[] = [
  { title: "Languages", category: "Languages", direction: "left", duration: 36 },
  { title: "Frameworks / Libraries", category: "Frameworks", direction: "right", duration: 32 },
  { title: "Tools", category: "Tools", direction: "left", duration: 28 },
];

interface TechStackIcon {
  id: string;
  src: string;
  className: string; // position + size
}

// files in /public are served from the site root, so no "public" in the path
const TECHSTACK_ICON_PATH = "/icons/tech-stack";

const techStackBg: TechStackIcon[] = [
  {
    id: "ufo-top",
    src: `${TECHSTACK_ICON_PATH}/ufo-top.svg`,
    className: "top-0 left-1/2 w-[60vw] -translate-x-1/2 lg:w-[40vw]",
  },
  {
    id: "ufo-bottom",
    src: `${TECHSTACK_ICON_PATH}/ufo-bottom.svg`,
    className: "bottom-0 left-1/2 w-[50vw] -translate-x-1/2 lg:w-[32vw]",
  },
  {
    id: "stars",
    src: `${TECHSTACK_ICON_PATH}/stars.svg`,
    className: "top-[13vw] left-0 w-[20vw] lg:w-[13vw]",
  },
  {
  id: "rocket",
  src: `${TECHSTACK_ICON_PATH}/rocket.svg`,
  className: "-top-[2vw] -right-[10vw] w-[45vw] lg:-right-[9vw] lg:w-[32vw]",
},
{
  id: "comet",
  src: `${TECHSTACK_ICON_PATH}/comet.svg`,
  className: "top-[47vw] right-[3vw] w-[36vw] lg:w-[26vw]",
},
];

export default function TechStack() {
  return (
    <section className="relative isolate overflow-hidden pt-[clamp(10rem,23vw,28rem)] pb-[clamp(10rem,20vw,26rem)]">
      {/* decorative background: behind the content, never blocks clicks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {techStackBg.map(({ id, src, className }) => (
          <div key={id} className={`absolute ${className}`}>
            <Image
              src={src}
              alt=""
              width={0}
              height={0}
              sizes="40vw"
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>

      <h2 className="text-center text-section-heading text-yellow">
        MY TECH STACK
      </h2>

      <div className="mt-[clamp(2rem,5vw,6rem)] flex flex-col gap-[clamp(1.5rem,3vw,3.5rem)]">
        {techCardStack.map((tech) => (
          <div key={tech.category}>
            {/* label sits in the wide outer area, left of the cards */}
            <h3 className="mb-[clamp(0.5rem,1vw,1.25rem)] px-[clamp(1rem,8vw,10rem)] text-left text-project-heading text-green uppercase [text-shadow:0_10px_30px_rgba(233,160,25,0.4)]">
                {tech.title}
            </h3>

            {/* cards stay in the centered 70% window */}
            <div className="mx-auto w-full px-4 lg:w-[70vw] lg:px-0">
              <TechCard
                category={tech.category}
                direction={tech.direction}
                duration={tech.duration}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}