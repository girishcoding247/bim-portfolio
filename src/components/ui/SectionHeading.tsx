import { MaskText } from "./MaskText";
import { Reveal } from "./Reveal";

/** Section header: numbered index, technical label, large masked title. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode[];
  intro?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal className="flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.2em] text-muted">{index}</span>
        <span className="h-px w-12 bg-line" aria-hidden="true" />
        <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">{label}</span>
      </Reveal>
      <MaskText
        as="h2"
        inView
        lines={title}
        className="font-display mt-7 text-[2.6rem] leading-[1] font-medium tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl"
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
