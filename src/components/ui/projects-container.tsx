"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectTab, type ProjectTabProps } from "./shared-tabs";

export type Project = ProjectTabProps & { title: string; tab: string };

export function ProjectsContainer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ left: false, right: false });

  // check which sides still have hidden tabs
  const updateShadows = () => {
    const el = tabsRef.current;
    if (!el) return;
    setMore({
      left: el.scrollLeft > 2,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 2,
    });
  };

  useEffect(() => {
    updateShadows();
    window.addEventListener("resize", updateShadows);
    // the custom font can change tab widths after the first check
    document.fonts.ready.then(updateShadows);
    return () => window.removeEventListener("resize", updateShadows);
  }, [active]);

  const { title, tab: _tab, ...tabProps } = projects[active];

  return (
    <div
      data-theme={dark ? "dark" : "light"}
      className="projects-window relative mx-auto w-[94vw] overflow-hidden rounded-[2vw] md:w-[94.5vw] md:rounded-[1.9vw] bg-proj-window"
    >
      {/* title bar */}
      <div className="relative flex h-[9.5vw] items-end bg-proj-frame px-[1.8vw] md:h-[7vw] md:px-[2vw]">
        <div
          ref={tabsRef}
          role="tablist"
          onScroll={updateShadows}
          className="flex min-w-0 items-end gap-[1.5vw] overflow-x-auto [scrollbar-width:none] md:gap-[0.8vw]">
          {projects.map((project, i) => {
            const isActive = i === active;
            return (
              <button
                key={project.title}
                type="button"
                role="tab"
                id={`project-tab-${i}`}
                aria-selected={isActive}
                aria-controls="project-panel"
                onClick={() => setActive(i)}
                className={`shrink-0 whitespace-nowrap rounded-t-[1.5vw] text-mobile-body uppercase md:rounded-t-[1vw] md:text-details text-proj-text ${
                  isActive
                    ? "h-[6.8vw] px-[2vw] md:h-[4.3vw] md:w-[20.2vw] md:px-0 bg-proj-tab-active underline"
                    : "h-[5.8vw] px-[2vw] md:h-[3.6vw] md:w-[11.5vw] md:px-0 cursor-pointer bg-proj-tab-inactive hover:underline"
                }`}
              >
                {project.tab}
              </button>
            );
          })}
        </div>

        {/* edge shadows: hint that there are more tabs */}
        {(["left", "right"] as const).map((side) => (
          <div
            key={side}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 w-[14vw] from-proj-frame from-25% to-transparent transition-opacity md:w-[8vw] ${
              side === "left" ? "left-0 bg-linear-to-r" : "right-0 bg-linear-to-l"
            } ${more[side] ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        {/* window dots */}
        <div aria-hidden="true" className="absolute top-[2.9vw] right-[2vw] hidden gap-[1.7vw] md:flex">
          <span className="size-[2.1vw] rounded-full bg-proj-dot-yellow" />
          <span className="size-[2.1vw] rounded-full bg-proj-dot-red" />
        </div>
      </div>

      {/* shared tab content */}
      <div id="project-panel" role="tabpanel" aria-labelledby={`project-tab-${active}`}>
        <ProjectTab {...tabProps} imageAlt={title} />
      </div>

      {/* light / dark toggle */}
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label="Dark mode"
        onClick={() => setDark(!dark)}
        className="absolute right-[2.5vw] bottom-[0.8vw] h-[6.2vw] w-[13vw] md:right-[1.7vw] md:bottom-[1.4vw] md:h-[3.3vw] md:w-[8.2vw] cursor-pointer rounded-full bg-proj-toggle-track"
      >
        <span
          className={`absolute top-[0.45vw] left-[0.45vw] flex size-[5.3vw] md:top-[0.15vw] md:left-[0.15vw] md:size-[3vw] items-center justify-center rounded-full bg-proj-toggle-knob text-mobile-body md:text-[1.8vw] text-proj-toggle-icon transition-transform motion-reduce:transition-none ${
            dark ? "translate-x-[6.8vw] md:translate-x-[4.9vw]" : ""
          }`}
        >
          {dark ? "☾" : "☀︎"}
        </span>
      </button>
    </div>
  );
}