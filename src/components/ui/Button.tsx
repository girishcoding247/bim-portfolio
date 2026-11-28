import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "text";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-accent hover:text-ink",
  outline: "border border-ink/25 text-ink hover:border-accent hover:bg-accent/10",
  text: "text-ink link-line pb-1",
};

/** Pill-free, square-cornered CTA with a magnetic pull and green hover accent. */
export function Button({
  href,
  children,
  variant = "solid",
  icon,
  className,
  download,
  external,
  magnetic = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  download?: boolean;
  external?: boolean;
  magnetic?: boolean;
}) {
  const inner = (
    <span
      className={cn(
        "group inline-flex items-center gap-3 px-6 py-4 text-sm font-medium tracking-wide transition-colors duration-500",
        styles[variant],
        className,
      )}
    >
      {children}
      {icon && <span className="transition-transform duration-500 group-hover:translate-x-1">{icon}</span>}
    </span>
  );

  const link =
    download || external || href.startsWith("mailto:") ? (
      <a href={href} {...(download ? { download: true } : {})} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    ) : (
      <Link href={href}>{inner}</Link>
    );

  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
