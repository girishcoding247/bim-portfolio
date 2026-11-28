import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "dark" | "outlineDark";

const styles: Record<Variant, string> = {
  primary:
    "bg-cyan-glow text-ink-950 hover:bg-white shadow-[0_0_0_1px_rgb(43_212_255/0.4),0_10px_30px_-10px_rgb(43_212_255/0.6)]",
  outline: "border border-white/20 text-white hover:border-cyan-glow hover:text-cyan-glow bg-white/[0.02]",
  outlineDark: "border border-ink-900/20 text-ink-900 hover:border-cyan-deep hover:text-cyan-deep",
  ghost: "text-mist-200 hover:text-cyan-glow",
  dark: "bg-ink-900 text-white hover:bg-ink-700",
};

type Props = {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
  /** Opens in a new tab (LinkedIn etc.) */
  external?: boolean;
  /** Triggers a file download (CV) */
  download?: boolean | string;
  "aria-label"?: string;
};

export function Button({ href, variant = "primary", icon, className, children, external, download, ...rest }: Props) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </>
  );
  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: download === true ? "" : download } : {})}
        {...rest}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
