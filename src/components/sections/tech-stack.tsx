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


export default function TechStack() {
  return (
    <section>
       
      <h2 className="mt-8 text-center text-section-heading text-yellow">
        MY TECH STACK
      </h2>


      <div className="mt-[clamp(2rem,5vw,6rem)] flex flex-col gap-[clamp(1.5rem,3vw,3.5rem)]">
        {techCardStack.map((tech) => (
          <div key={tech.category}>
            {/* label sits in the wide outer area, left of the cards */}
            <h3 className="mb-[clamp(0.5rem,1vw,1.25rem)] px-[clamp(1rem,5vw,6rem)] text-left text-project-heading text-green uppercase">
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