"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/content/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    if (!onHome) return;
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || !onHome || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "border-b border-white/[0.06] bg-ink-950/85 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <Link href="/#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative grid h-9 w-9 place-items-center border border-cyan-glow/50 font-mono text-xs font-semibold text-cyan-glow transition-colors group-hover:bg-cyan-glow group-hover:text-ink-950">
            {profile.initials}
            <span className="absolute -top-px -right-px h-1.5 w-1.5 bg-cyan-glow" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="font-display block text-sm font-semibold text-white">{profile.name}</span>
            <span className="block font-mono text-[10px] tracking-[0.18em] text-mist-400 uppercase">BIM Engineer</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const isActive = onHome && active === l.id;
            return (
              <li key={l.id}>
                <Link
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-[13px] tracking-wide transition-colors",
                    isActive ? "text-white" : "text-mist-400 hover:text-white",
                  )}
                >
                  {l.label}
                  {isActive && (
                    <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-px bg-cyan-glow" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden rounded-sm bg-cyan-glow px-4 py-2 text-[13px] font-semibold text-ink-950 transition-colors hover:bg-white sm:inline-flex"
          >
            Hire Me
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bp-grid-dark overflow-hidden border-t border-white/[0.06] bg-ink-950 lg:hidden"
          >
            <ul className="flex flex-col px-5 pt-6 sm:px-8">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-white/[0.06] py-4 text-2xl font-display text-white"
                  >
                    <span className="font-mono text-xs text-cyan-glow">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="px-5 pt-8 sm:px-8">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="flex w-full justify-center rounded-sm bg-cyan-glow py-3.5 font-semibold text-ink-950"
              >
                Hire Me / Let&apos;s Collaborate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
