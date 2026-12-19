"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-fg-2 transition-colors duration-300 hover:border-line-strong hover:text-fg"
    >
      Back to top
      <ArrowUp size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
    </button>
  );
}
