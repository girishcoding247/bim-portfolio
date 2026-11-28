import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
};

/** Section header with a drawing-sheet style index label, e.g. "02 / SKILLS". */
export function SectionHeading({ index, label, title, intro, tone = "dark", align = "left", className }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div
        className={cn(
          "flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase",
          align === "center" && "justify-center",
          dark ? "text-cyan-glow" : "text-cyan-deep",
        )}
      >
        <span>{index}</span>
        <span className={cn("h-px w-10", dark ? "bg-cyan-glow/50" : "bg-cyan-deep/50")} />
        <span className={dark ? "text-mist-400" : "text-graphite-500"}>{label}</span>
      </div>
      <h2
        className={cn(
          "font-display mt-5 text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-ink-900",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-base leading-relaxed text-pretty sm:text-lg", dark ? "text-mist-300" : "text-graphite-500")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
