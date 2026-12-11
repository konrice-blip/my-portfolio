import Image from "next/image";
import Marquee from "./marquee";


export type TechCategory = "Tools" | "Languages" | "Frameworks";


export interface TechCardLogos {
  label: string;
  logo: string;
  color: string; // label color shown in the single card
  category?: TechCategory;
}


const techCard: TechCardLogos[] = [
  { label: "Canva", logo: "/logos/tech-stack-card/canva.svg", color: "#00C4CC", category: "Tools" },
  { label: "C Programming", logo: "/logos/tech-stack-card/clanguage.svg", color: "#00599C", category: "Languages" },
  { label: "CSS", logo: "/logos/tech-stack-card/css.svg", color: "#663399", category: "Languages" },
  { label: "Figma", logo: "/logos/tech-stack-card/figma.svg", color: "#F24E1E", category: "Tools" },
  { label: "Git", logo: "/logos/tech-stack-card/git.svg", color: "#F05032", category: "Tools" },
  { label: "GitHub", logo: "/logos/tech-stack-card/github.svg", color: "#181717", category: "Tools" },
  { label: "HTML", logo: "/logos/tech-stack-card/html.svg", color: "#FF4D4D", category: "Languages" },
  { label: "ibis Paint X", logo: "/logos/tech-stack-card/ibispaintx.svg", color: "#F0467D", category: "Tools" },
  { label: "JavaScript", logo: "/logos/tech-stack-card/javascript.svg", color: "#FFE135", category: "Languages" },
  { label: "Node.js", logo: "/logos/tech-stack-card/node-js.svg", color: "#339933", category: "Tools" },
  { label: "React", logo: "/logos/tech-stack-card/react.svg", color: "#2BB5D8", category: "Frameworks" },
  { label: "TypeScript", logo: "/logos/tech-stack-card/typescript.svg", color: "#3178C6", category: "Languages" },
  { label: "Vercel", logo: "/logos/tech-stack-card/vercel.svg", color: "#000000", category: "Tools" },
  { label: "Vite", logo: "/logos/tech-stack-card/vite.svg", color: "#646CFF", category: "Tools" },
  { label: "VS Code", logo: "/logos/tech-stack-card/vs-code.svg", color: "#007ACC", category: "Tools" },
  { label: "Tailwind CSS", logo: "/logos/tech-stack-card/tailwind-css.svg", color: "#06B6D4", category: "Frameworks" },
  { label: "Next.js", logo: "/logos/tech-stack-card/next-js.svg", color: "#000000", category: "Frameworks" },
  { label: "Claude AI", logo: "/logos/tech-stack-card/claude-ai.svg", color: "#663399", category: "Tools" },
];


// pass a category (bundle) OR a label (single), never both
export type TechCardProps = (
  | { category: TechCategory; label?: never }
  | { label: string; category?: never }
  | { category?: never; label?: never }
) & {
  direction?: "left" | "right";
  duration?: number;
};


/* white pill, used for bundles */
function BundleCard({ label, logo }: TechCardLogos) {
  return (
    <div className="relative flex w-max shrink-0 items-center gap-[clamp(0.5rem,0.667vw,1rem)] p-1 pr-[clamp(0.75rem,0.8vw,1.5rem)]">
      {/* background only, so the opacity doesn't touch the logo or label */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full border border-[#D4CBCB] bg-[#FFFAF5]/70"
      />


      <span className="relative flex size-[clamp(2.5rem,4vw,6rem)] shrink-0 items-center justify-center">
        <Image
          src={logo}
          alt=""
          width={100}
          height={100}
          className="size-5/6 object-contain"
        />
      </span>


      <span className="relative whitespace-nowrap font-['Jersey_25'] text-ads leading-none tracking-[0.05em] text-slate-800">
        {label}
      </span>
    </div>
  );
}


/* lavender card, used when a single label is shown */
function SingleCard({ label, logo, color }: TechCardLogos) {
  return (
    <div className="flex w-fit items-center gap-[clamp(0.5rem,0.667vw,1rem)] rounded-2xl bg-[#D9BDFF] p-1 pr-[clamp(0.75rem,0.8vw,1.5rem)]">
      <span className="flex size-[clamp(2rem,3vw,4.5rem)] shrink-0 items-center justify-center">
        <Image
          src={logo}
          alt=""
          width={100}
          height={100}
          className="size-4/5 object-contain"
        />
      </span>


      <span
        style={{ color }}
        className="font-['Jersey_25'] text-ads leading-none tracking-[0.05em]"
      >
        {label}
      </span>
    </div>
  );
}


const MIN_CARDS = 10; // looping rows repeat their cards up to this many per group
const MIN_TO_LOOP = 5; // rows with fewer cards than this stay static


export default function TechCard({
  category,
  label,
  direction,
  duration,
}: TechCardProps) {
  // single label
  if (label) {
    const item = techCard.find(
      (t) => t.label.toLowerCase() === label.toLowerCase()
    );
    return item ? <SingleCard {...item} /> : null;
  }


  const items = category
    ? techCard.filter((t) => t.category === category)
    : techCard;


  // too few cards to fill the window: plain left-aligned row, no loop
  if (items.length < MIN_TO_LOOP) {
    return (
      <ul className="flex flex-wrap gap-[clamp(0.75rem,1.25vw,1.5rem)]">
        {items.map((item) => (
          <li key={item.label}>
            <BundleCard {...item} />
          </li>
        ))}
      </ul>
    );
  }


  const repeats = Math.max(1, Math.ceil(MIN_CARDS / items.length));
  const group = Array.from({ length: repeats }, () => items).flat();


  return (
    <Marquee direction={direction} duration={duration}>
      {/* two identical groups: when the track has moved -50%, it's exactly one group over, so it loops seamlessly */}
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className="flex shrink-0 gap-[clamp(0.75rem,1.25vw,1.5rem)] pr-[clamp(0.75rem,1.25vw,1.5rem)]"
        >
          {group.map((item, i) => (
            <li
              key={`${item.label}-${i}`}
              aria-hidden={i >= items.length || undefined}
            >
              <BundleCard {...item} />
            </li>
          ))}
        </ul>
      ))}
    </Marquee>
  );
}