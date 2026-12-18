"use client";

import { useState } from "react";
import { ProjectTab, type ProjectTabProps } from "./shared-tabs";

export type Project = ProjectTabProps & { title: string };


export function ProjectsContainer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const { title: _title, ...tabProps } = projects[active];

  return (
    <div className="mx-auto w-[87.5vw] overflow-hidden rounded-[1.4vw] bg-projects-surface">
      {/* title bar */}
      <div
        role="tablist"
        className="relative flex h-[8vw] items-end gap-[0.8vw] bg-projects-bar px-[1.1vw]"
      >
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
              aria-label={project.title}
              onClick={() => setActive(i)}
              className={
                isActive
                  ? "h-[6.1vw] w-[38.5vw] rounded-tl-[3.5vw] rounded-tr-[1vw] bg-projects-surface px-[2vw]"
                  : "h-[3.8vw] w-[10.5vw] cursor-pointer rounded-t-[0.8vw] bg-projects-tab-inactive transition hover:brightness-95"
              }
            >
              {isActive && (
                <span className="block truncate text-project-heading uppercase text-projects-text underline">
                  {project.title}
                </span>
              )}
            </button>
          );
        })}

        {/* window dots */}
        <div className="absolute top-[0.5vw] right-[1vw] flex gap-[0.6vw]">
          <span className="size-[2.4vw] rounded-full bg-projects-dot-yellow" />
          <span className="size-[2.4vw] rounded-full bg-projects-dot-red" />
        </div>
      </div>

      {/* shared tab content */}
      <div id="project-panel" role="tabpanel" aria-labelledby={`project-tab-${active}`}>
        <ProjectTab {...tabProps} />
      </div>
    </div>
  );
}