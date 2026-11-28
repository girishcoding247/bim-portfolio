import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ProjectArt, artTitles } from "./ProjectArt";

/** Cover image when supplied; otherwise a captioned schematic drawing. */
export function ProjectMedia({
  project,
  className,
  sizes = "100vw",
  priority,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (project.cover) {
    return (
      <Image src={project.cover} alt={`${project.title} — ${project.category}`} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />
    );
  }
  return (
    <div className="absolute inset-0">
      <ProjectArt kind={project.art} className={cn("h-full w-full", className)} />
      <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
        {artTitles[project.art]} · schematic
      </span>
    </div>
  );
}
