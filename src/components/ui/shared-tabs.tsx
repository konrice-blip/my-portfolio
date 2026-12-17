import Image from "next/image";
import type { ReactNode } from "react";

export type ProjectTabProps = {
  image?: string | null;
  imageAlt?: string;
  role?: string;
  year?: string;
  bullets: string[];
  demoUrl?: string | null;
  techStack: ReactNode;
};

export function ProjectTab({
  image,
  imageAlt = "",
  role,
  year,
  bullets,
  demoUrl,
  techStack,
}: ProjectTabProps) {
  return (
    <div className="grid grid-cols-[267fr_314fr] gap-[2.9vw] p-[2.2vw]">
      <div className="flex flex-col">
        <div className="relative h-[29.4vw] overflow-hidden rounded-[0.6vw] bg-projects-image">
          {image && <Image src={image} alt={imageAlt} fill className="object-cover" />}
        </div>

        <div className="mt-[0.8vw] flex items-center justify-between px-[0.1vw] text-details text-projects-text">
          <span>{role}</span>
          <span>{year}</span>
        </div>

        <div className="mt-[0.8vw] flex flex-wrap gap-x-[1vw] gap-y-[0.6vw]">
          {techStack}
        </div>
      </div>

      <div className="flex h-[40.5vw] flex-col justify-between rounded-[0.8vw] bg-projects-card p-[2.6vw]">
        <ul className="list-disc space-y-[1vw] pl-[1.5vw] text-description text-black">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto flex h-[5.5vw] w-[18vw] items-center justify-center rounded-[0.6vw] bg-projects-button text-details text-white transition hover:brightness-110"
          >
            Live Demo
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="mx-auto flex h-[5.5vw] w-[18vw] items-center justify-center rounded-[0.6vw] bg-projects-button text-details text-white opacity-60"
          >
            Live Demo
          </span>
        )}
      </div>
    </div>
  );
}