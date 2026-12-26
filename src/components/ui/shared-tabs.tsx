import Image from "next/image";
import type { ReactNode } from "react";

export type ProjectTabProps = {
  image?: string | null;
  imageAlt?: string;
  role?: string;
  year?: string;
  description: string;
  demoUrl?: string | null;
  techStack: ReactNode;
};

const buttonClass =
  "flex h-[9.5vw] w-full shrink-0 cursor-pointer items-center justify-center rounded-proj-btn bg-proj-btn text-mobile-body text-proj-btn-text transition hover:brightness-110 md:mx-auto md:mt-[2vw] md:h-[4.1vw] md:w-[14.5vw] md:text-details";

export function ProjectTab({
  image,
  imageAlt = "",
  role,
  year,
  description,
  demoUrl,
  techStack,
}: ProjectTabProps) {
  // mobile shows only the first sentence
  const [first, ...rest] = description.split(/(?<=\.)\s+/);

  return (
    <div className="grid grid-cols-1 gap-[3.2vw] px-[4vw] pt-[3.2vw] pb-[7.7vw] md:grid-cols-[38fr_47.5fr] md:gap-[2.7vw] md:pt-[3.8vw] md:pr-[3.1vw] md:pb-[4.3vw] md:pl-[3.3vw]">
      <div className="flex flex-col">
        <div className="relative h-[55.5vw] overflow-hidden rounded-[1vw] bg-proj-photo md:h-[23.2vw] md:rounded-[0.6vw]">
          {image && (
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 768px) 38vw, 87vw" className="object-cover" />
          )}
        </div>

        <div className="mt-[2vw] flex justify-between text-mobile-body lowercase text-proj-text md:mt-[1.2vw] md:text-details">
          <span>{role}</span>
          <span>{year}</span>
        </div>

        <div className="mt-[1.5vw] flex flex-wrap gap-[1.5vw] md:mt-[1.4vw] md:gap-[1.3vw] md:pl-[1vw]">{techStack}</div>
      </div>

      <div className="flex flex-col gap-[3.2vw] md:min-h-[31vw] md:justify-between md:gap-0 md:rounded-[0.8vw] md:bg-proj-panel md:px-[3.4vw] md:pt-[3.4vw] md:pb-[1vw]">
        <p className="rounded-[1.2vw] bg-proj-panel p-[4vw] text-mobile-body leading-relaxed text-proj-text md:rounded-none md:bg-transparent md:p-0 md:text-description md:leading-normal">
          {first}
          <span className="hidden md:inline"> {rest.join(" ")}</span>
        </p>

        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} transition hover:brightness-110`}
          >
            Live Demo
          </a>
        ) : (
          <span aria-disabled="true" className={buttonClass}>
            Live Demo
          </span>
        )}
      </div>
    </div>
  );
}