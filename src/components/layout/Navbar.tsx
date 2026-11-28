"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/content/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator
  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-700",
        scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-10" aria-label="Primary">
        <Link href="/#home" onClick={() => setOpen(false)} className="group flex items-center gap-3" data-cursor="hover">
          <span className="font-display grid h-9 w-9 place-items-center border border-ink text-[13px] font-medium tracking-tight transition-colors duration-500 group-hover:bg-accent group-hover:border-accent">
            {profile.initials}
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-ink uppercase sm:block">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l, i) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <Link href={l.href} aria-current={isActive ? "location" : undefined} className="group relative flex items-baseline gap-2 py-2 text-[13px] text-ink">
                  <span className="font-mono text-[9px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="link-line">{l.label}</span>
                  {isActive && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-0 right-0 mx-auto h-[3px] w-[3px] rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4">
          <Link href="/#contact" className="hidden items-center gap-2 bg-ink px-4 py-2.5 text-[13px] font-medium text-paper transition-colors duration-500 hover:bg-accent hover:text-ink sm:inline-flex">
            Hire me
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center lg:hidden"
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
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 bg-paper lg:hidden"
          >
            <ul className="px-5 pt-8 sm:px-10">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.07, duration: 0.6 }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between border-b border-line py-5">
                    <span className="font-display text-4xl font-medium tracking-tight text-ink">{l.label}</span>
                    <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="px-5 pt-8 sm:px-10">
              <Link href="/#contact" onClick={() => setOpen(false)} className="flex justify-center bg-ink py-4 text-sm font-medium text-paper">
                Hire me — let&apos;s collaborate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
