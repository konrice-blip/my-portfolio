"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const icons = [
  {
    name: "gmail",
    label: "Gmail",
    link: "mailto:raizaliteratos@gmail.com",
    image: "/icons/contacts/email.svg",
    scale: 1
  },
  {
    name: "github",
    label: "GitHub",
    link: "https://github.com/konrice-blip",
    image: "/icons/contacts/github.svg",
    scale: 1
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    link: null,
    image: "/icons/contacts/linkedin.svg",
    scale: 1
  },
  {
    name: "phone",
    label: "Phone",
    link: null,
    image: "/icons/contacts/phone.svg",
    scale: 0.8,
  },
  {
    name: "resume",
    label: "Resume",
    link: null,
    image: "/icons/contacts/resume.svg",
    scale: 1
  },
] as const;

export type SocialIconName = (typeof icons)[number]["name"];

export interface SocialIconsProps {
  exclude?: SocialIconName[];
}

export default function ContactsIcon({ exclude = [] }: SocialIconsProps) {
  const [hovered, setHovered] = useState<SocialIconName | null>(null);

  const visibleIcons = icons.filter((icon) => !exclude.includes(icon.name));

  return (
    <div className="flex items-center gap-4">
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
            <span className="flex size-24 shrink-0 items-center justify-center">
  <Image
    src={image}
    alt=""
    width={100}
    height={100}
    style={{ transform: `scale(${scale})` }}
    className="size-20 object-contain"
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
                  <span className="block pr-6 pl-1 font-['Jersey_25'] text-[32px] leading-8 tracking-[1.6px] text-white">
                    {label}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </>
        );

        const handlers = {
          onMouseEnter: () => setHovered(name),
          onMouseLeave: () => setHovered(null),
          onFocus: () => setHovered(name),
          onBlur: () => setHovered(null),
        };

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