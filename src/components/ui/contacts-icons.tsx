"use client";


import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";


const icons = [
  {
    name: "gmail",
    label: "raizaliteratos@gmail.com",
    link: "mailto:raizaliteratos@gmail.com",
    image: "/logos/contacts/email.svg",
    scale: 1
  },
  {
    name: "github",
    label: "github.com/konrice-blip",
    link: "https://github.com/konrice-blip",
    image: "/logos/contacts/github.svg",
    scale: 1
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    link: null,
    image: "/logos/contacts/linkedin.svg",
    scale: 1
  },
  {
    name: "phone",
    label: "Phone",
    link: null,
    image: "/logos/contacts/phone.svg",
    scale: 0.8,
  },
  {
    name: "resume",
    label: "Resume",
    link: null,
    image: "/logos/contacts/resume.svg",
    scale: 1
  },
] as const;


export type SocialIconName = (typeof icons)[number]["name"];


export interface SocialIconsProps {
  exclude?: SocialIconName[];
  showLabels?: boolean; // set to false where there's no room for the hover label (mobile drawer)
}

export default function ContactsIcon({
  exclude = [],
  showLabels = true,
}: SocialIconsProps) {
  const [hovered, setHovered] = useState<SocialIconName | null>(null);


  const visibleIcons = icons.filter((icon) => !exclude.includes(icon.name));


  return (
    <div className="flex items-center gap-[clamp(0.5rem,0.667vw,1rem)]">
      {visibleIcons.map(({ name, label, link, image, scale }) => {
        const isHovered = hovered === name;
        const isExternal = link?.startsWith("http");


        const pillClass = `flex items-center rounded-full border p-1 backdrop-blur-sm transition-colors duration-300 ${
          isHovered
            ? "border-white/40 bg-white/20"
            : "border-transparent bg-transparent"
        }`;


        const content = (
          <>
            {/* same fixed box for every icon, so they all take up equal space */}
            <span className="flex size-[clamp(2.5rem,4vw,6rem)] shrink-0 items-center justify-center">
              <Image
                src={image}
                alt=""
                width={100}
                height={100}
                style={{ transform: `scale(${scale})` }}
                className="size-5/6 object-contain"
              />
            </span>


            <AnimatePresence initial={false}>
              {isHovered && (
                <motion.span
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  <span className="block pr-[clamp(0.75rem,0.8vw,1.5rem)] pl-1 font-['Jersey_25'] text-[clamp(1rem,1.333vw,2rem)] leading-none tracking-[0.05em] text-white">
                    {label}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </>
        );


        const handlers = showLabels
          ? {
              onMouseEnter: () => setHovered(name),
              onMouseLeave: () => setHovered(null),
              onFocus: () => setHovered(name),
              onBlur: () => setHovered(null),
            }
          : {};


        // no link yet: still shows the pill on hover, but isn't clickable
        if (!link) {
          return (
            <span key={name} {...handlers} className={`${pillClass} cursor-default`}>
              {content}
            </span>
          );
        }


        return (
          <a
            key={name}
            href={link}
            aria-label={label}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            {...handlers}
            className={pillClass}
          >
            {content}
          </a>
        );
      })}
    </div>
  );
}