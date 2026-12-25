"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import ContactsIcon from "@/components/ui/contacts-icons";

const links = [
  { label: "About Me", id: "about" },
  { label: "Tech Stack", id: "tech-stack" },
  { label: "Experiences", id: "experiences" },
  { label: "Projects", id: "projects" },
  { label: "Contacts", id: "contacts" },
];

type NavClick = (e: React.MouseEvent, id: string) => void;

type NavProps = {
  active: string;
  onNavigate: NavClick;
};

/* ---------- shared scroll + active section logic ---------- */

function useActiveSection() {
  const [active, setActive] = useState(links[0].id);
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

  const goTo: NavClick = useCallback((e, id) => {
    e.preventDefault();
    setActive(id);

    isClickScrolling.current = true;
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 900);

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", `#${id}`);
  }, []);

  return { active, goTo };
}

/* ---------- the star (used by desktop and mobile) ---------- */

function NavStar() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-full fill-light-purple"
      style={{
        filter: "drop-shadow(0 0 4px #B4A4F2) drop-shadow(0 0 10px #8F74F4)",
      }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </motion.svg>
  );
}

/* ---------- desktop (md and up), same as before ---------- */

function DesktopNav({ active, onNavigate }: NavProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-[clamp(0.5rem,1.25vw,1.5rem)] z-50 hidden justify-center px-3 md:flex md:px-4">
      <nav className="pointer-events-auto flex h-[clamp(3.25rem,6vw,9rem)] w-full items-center justify-between rounded-full border border-navbar-border bg-navbar-bg/65 px-4 backdrop-blur-md md:max-w-[79vw]">
        <ul className="flex w-full items-center justify-evenly">
          {links.map(({ label, id }) => {
            const isActive = active === id;

            return (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  onClick={(e) => onNavigate(e, id)}
                  aria-current={isActive ? "location" : undefined}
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
                    <NavStar />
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

/* ---------- mobile (below md): hamburger + left drawer ---------- */

function MobileNav({ active, onNavigate }: NavProps) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const closeMenu = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  // focus the close button when the drawer opens, close on Esc
  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeMenu]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const handleLink: NavClick = (e, id) => {
    onNavigate(e, id);
    // short delay so the star can glide to the new row before the drawer closes
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => closeMenu(false), 220);
  };

  return (
    <div className="md:hidden">
      {/* hamburger */}
      <button
        ref={menuButtonRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className={`fixed top-4 left-4 z-50 flex size-12 items-center justify-center rounded-2xl border border-navbar-border bg-navbar-bg/80 text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] backdrop-blur-md transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC93C] ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* scrim */}
            <motion.div
              key="scrim"
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => closeMenu()}
            />

            {/* drawer + close tab (siblings, so each blur works on its own) */}
            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Main menu"
              className="fixed top-0 left-0 z-[60]"
              initial={{ x: "-125%" }}
              animate={{ x: 0 }}
              exit={{ x: "-125%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <div className="relative w-[min(72vw,18.5rem)] rounded-br-3xl border border-t-0 border-l-0 border-navbar-border bg-navbar-bg/85 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-md">
                <div className="flex h-dvh flex-col overflow-y-auto pt-3.5 pb-3">
                  <ul className="flex flex-col gap-1 px-2">
                    {links.map(({ label, id }) => {
                      const isActive = active === id;

                      return (
                        <li key={id}>
                          <a
                            href={`#${id}`}
                            onClick={(e) => handleLink(e, id)}
                            aria-current={isActive ? "location" : undefined}
                            className={`flex h-[3.25rem] items-center justify-between rounded-xl pr-4 pl-5 font-['Jersey_25'] text-[1.4rem] leading-none tracking-[0.04em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC93C] ${
                              isActive
                                ? "bg-white/10 text-white"
                                : "text-[rgba(226,232,240,0.8)]"
                            }`}
                          >
                            {label}

                            {/* fixed slot so the star can glide between rows */}
                            <span className="size-4 shrink-0">
                              {isActive && (
                                <motion.span
                                  layoutId="mobile-nav-star"
                                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                  className="block size-full"
                                >
                                  <NavStar />
                                </motion.span>
                              )}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  {/* socials */}
                  <div className="mt-auto flex justify-center border-t border-white/20 px-2 pt-3">
                    <ContactsIcon exclude={["resume"]} showLabels={false} />
                  </div>
                </div>
              </div>

              {/* close tab, attached to the drawer's right edge */}
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close menu"
                onClick={() => closeMenu()}
                className="absolute top-4 left-full -ml-px flex h-12 w-14 items-center justify-center rounded-r-2xl border border-l-0 border-navbar-border bg-navbar-bg/85 text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC93C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- export ---------- */

export default function Navbar() {
  const { active, goTo } = useActiveSection();

  return (
    <MotionConfig reducedMotion="user">
      <DesktopNav active={active} onNavigate={goTo} />
      <MobileNav active={active} onNavigate={goTo} />
    </MotionConfig>
  );
}