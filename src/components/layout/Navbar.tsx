"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Background appears after a small scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking on the home page.
  useEffect(() => {
    if (!onHome) return;
    // Also watch sections that are not in the nav so the highlight clears over them.
    const sections = [...navItems.map((n) => n.id), "journey", "exploring"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"));
        const all = [toggleRef.current!, ...items];
        const idx = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          all[all.length - 1].focus();
        } else if (!e.shiftKey && idx === all.length - 1) {
          e.preventDefault();
          all[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const hrefFor = (id: string) => (onHome ? `#${id}` : id === "home" ? "/" : `/#${id}`);
  const isActive = (id: string) =>
    onHome ? active === id : id === "projects" && pathname.startsWith("/projects");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-line bg-bg/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-x flex h-[var(--nav-h)] items-center justify-between">
        <Link
          href="/"
          className="font-display text-[15px] font-semibold tracking-[0.08em] text-fg"
          aria-label={`${personal.name}, home`}
          onClick={() => setOpen(false)}
        >
          {personal.name.toUpperCase()}
          <span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-white/[0.02] p-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={hrefFor(item.id)}
                  aria-current={isActive(item.id) ? "true" : undefined}
                  className={cn(
                    "relative block rounded-full px-4 py-1.5 text-[13.5px] transition-colors duration-300",
                    isActive(item.id) ? "text-fg" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {isActive(item.id) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={hrefFor("contact")}
            className="ml-3 inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-[13.5px] font-medium text-bg transition-shadow duration-300 hover:shadow-[0_0_0_5px_rgba(139,124,255,0.18)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Let&apos;s Talk
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="relative grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            aria-hidden
            className={cn(
              "absolute h-px w-4 bg-fg transition-transform duration-300 ease-premium",
              open ? "rotate-45" : "-translate-y-[4px]",
            )}
          />
          <span
            aria-hidden
            className={cn(
              "absolute h-px w-4 bg-fg transition-transform duration-300 ease-premium",
              open ? "-rotate-45" : "translate-y-[4px]",
            )}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden md:hidden"
          >
            <div className="container-x flex h-[calc(100dvh-var(--nav-h))] flex-col justify-between pb-10 pt-6">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: EASE }}
                    className="border-b border-line"
                  >
                    <a
                      href={hrefFor(item.id)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-4xl tracking-[-0.03em]"
                    >
                      {item.label}
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={hrefFor("contact")}
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center rounded-full bg-fg font-medium text-bg"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
