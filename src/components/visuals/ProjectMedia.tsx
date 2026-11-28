import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ProjectArt, artTitles } from "./ProjectArt";

/** Shows the project's cover image, or a captioned schematic illustration until one is supplied. */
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
      <Image
        src={project.cover}
        alt={`${project.title} — ${project.category}`}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }
  return (
    <div className="absolute inset-0">
      <ProjectArt kind={project.art} className={cn("h-full w-full", className)} />
      <span className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-mist-200 uppercase">
        <span className="h-2 w-2 border border-cyan-glow" aria-hidden="true" />
        {artTitles[project.art]}
      </span>
      <span className="absolute bottom-3 left-4 z-10 font-mono text-[9px] tracking-[0.18em] text-mist-400/80 uppercase">
        Schematic illustration
      </span>
    </div>
  );
}
