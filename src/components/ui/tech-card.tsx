import Image from "next/image";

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
export type TechCardProps =
  | { category: TechCategory; label?: never }
  | { label: string; category?: never }
  | { category?: never; label?: never };

/* white pill, used for bundles */
function BundleCard({ label, logo }: TechCardLogos) {
  return (
    <div className="relative flex h-22.25 w-fit items-center gap-4 pr-8 pl-6">
      {/* background only, so the 80% opacity doesn't touch the logo or label */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-[50px] border border-[#D4CBCB] bg-[#FFFAF5]/70"
      />

      <span className="relative flex size-14 shrink-0 items-center justify-center">
        <Image src={logo} alt="" width={56} height={56} className="size-12 object-contain" />
      </span>

      <span className="relative whitespace-nowrap font-['Jersey_25'] text-[32px] leading-8 tracking-[1.6px] text-slate-800">
        {label}
      </span>
    </div>
  );
}

/* lavender card, used when a single label is shown */
function SingleCard({ label, logo, color }: TechCardLogos) {
  return (
    <div className="flex w-fit items-center gap-6 rounded-2xl bg-[#D9BDFF] px-5 py-3">
      <span className="flex size-16 shrink-0 items-center justify-center">
        <Image src={logo} alt="" width={64} height={64} className="size-16 object-contain" />
      </span>

      <span
        style={{ color }}
        className="font-['Jersey_25'] text-[40px] leading-10 tracking-[1.6px]"
      >
        {label}
      </span>
    </div>
  );
}

export default function TechCard({ category, label }: TechCardProps) {
  // single label
  if (label) {
    const item = techCard.find(
      (t) => t.label.toLowerCase() === label.toLowerCase()
    );
    return item ? <SingleCard {...item} /> : null;
  }

  // bundle or everything
  const items = category
    ? techCard.filter((t) => t.category === category)
    : techCard;

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {items.map((item) => (
        <BundleCard key={item.label} {...item} />
      ))}
    </div>
  );
}