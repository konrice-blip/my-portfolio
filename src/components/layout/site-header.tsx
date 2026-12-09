"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const links = [
  { label: "About Me", id: "about" },
  { label: "Tech Stack", id: "tech-stack" },
  { label: "Experiences", id: "experiences" },
  { label: "Projects", id: "projects" },
  { label: "Contacts", id: "contacts" },
];

export default function Navbar() {
  const [active, setActive] = useState("about");
  const isClickScrolling = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // ignore the sections we pass through while a click-scroll is running
        if (isClickScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      clearTimeout(lockTimer.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActive(id);

    isClickScrolling.current = true;
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 900);

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", `#${id}`);
  };

  return (
  <header className="pointer-events-none fixed inset-x-0 top-[clamp(0.5rem,1.25vw,1.5rem)] z-50 flex justify-center px-3 md:px-4">
    <nav className="pointer-events-auto flex h-[clamp(3.25rem,6vw,9rem)] w-full items-center justify-between rounded-full border border-navbar-border bg-navbar-bg/65 px-4 backdrop-blur-md md:max-w-[79vw]">
      <ul className="flex w-full items-center justify-evenly">
        {links.map(({ label, id }) => {
          const isActive = active === id;

          return (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                className={`font-['Jersey_25'] text-navbar leading-none font-normal not-italic tracking-[0.04em] transition-colors duration-300 ${
                  isActive ? "text-white" : "text-[rgba(226,232,240,0.8)]"
                }`}
              >
                {label}
              </a>

              {isActive && (
                <motion.span
                  layoutId="nav-star"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute top-full left-1/2 mt-[clamp(0.125rem,0.6vw,0.75rem)] size-[clamp(0.75rem,1.25vw,1.5rem)] -translate-x-1/2"
                >
                  <motion.svg
                    viewBox="0 0 24 24"
                    className="size-full fill-light-purple"
                    style={{
                      filter:
                        "drop-shadow(0 0 4px #B4A4F2) drop-shadow(0 0 10px #8F74F4)",
                    }}
                    animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </motion.svg>
                </motion.span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  </header>
);
}