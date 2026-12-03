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
  <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
    <nav className="pointer-events-auto flex h-36 w-full max-w-380 items-center justify-between rounded-full border border-navbar-border bg-navbar-bg/65 px-4 py-7.5 backdrop-blur-md">
      <ul className="flex w-full items-center justify-evenly">
        {links.map(({ label, id }) => {
          const isActive = active === id;

          return (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                className={`font-['Jersey_25'] text-[40px] leading-10 font-normal not-italic tracking-[1.6px] transition-colors duration-300 ${
                  isActive ? "text-white" : "text-[rgba(226,232,240,0.8)]"
                }`}
              >
                {label}
              </a>

              {isActive && (
                <motion.span
                  layoutId="nav-dot"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute -bottom-4 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#D8C8FF]"
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  </header>
);
}