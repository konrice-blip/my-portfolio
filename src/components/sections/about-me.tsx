import Image from "next/image";
import ContactsIcon from "../ui/contacts-icons";

export const about = {
  name: "RAIZA JENISS S. LITERATOS",
  title: "FRONT-END DEVELOPER",
  tagline: "a developer who brings ideas down to Earth!",
};

// all values in vw (design px ÷ 19.2). Use top + left, or top + right.
type Decoration = {
  name: string;
  src: string;
  width: number;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

const vw = (n?: number) => (n !== undefined ? `${n}vw` : undefined);

export const aboutDecorations: Decoration[] = [
  { name: "milky-way", src: "/icons/about-me/milky-way.svg", width: 31.5, top: -1.3, left: -7.6 },
  { name: "saturn",    src: "/icons/about-me/saturn.svg",    width: 38.4, top: -4.4, right: -8.3 },
  { name: "stars",     src: "/icons/about-me/stars.svg",     width: 16,   top: 4.7,  left: 44 },
  { name: "astronaut", src: "/icons/about-me/astronaut.svg", width: 35,   bottom: -2.4, left: -1.5 },
  { name: "jupiter",   src: "/icons/about-me/jupiter.svg",   width: 11.1, bottom: 3.3,  right: 0 },
];
export default function AboutMe() {
  return (
    <section className="relative flex h-dvh items-center justify-center overflow-hidden">      
      {aboutDecorations.map(({ name, src, width, top, bottom, left, right }) => (
        <div
          key={name}
          aria-hidden
          className="pointer-events-none absolute z-0"
          style={{
            width: `${width}vw`,
            top: vw(top),
            bottom: vw(bottom),
            left: vw(left),
            right: vw(right),
          }}
        >
          <Image src={src} alt="" width={800} height={800} className="h-auto w-full" />
        </div>
      ))}

      {/* content */}
      <div className="relative z-10 flex flex-col items-center pt-[5vw] text-center">
        <h1 className="text-about-main text-main-white underline lowercase">{about.title}</h1>
        <h2 className="text-about-heading text-pink">{about.name}</h2>
        <p className="text-subheading text-main-white">{about.tagline}</p>
        <ContactsIcon />
      </div>
    </section>
  );
}