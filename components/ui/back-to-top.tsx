"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";

/** Scrolls through Lenis (window.scrollTo fights the smooth-scroll loop). */
export default function BackToTop() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (lenis) lenis.scrollTo(0, { immediate: reduce });
        else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="group inline-flex min-h-6 w-fit items-center gap-2 transition-colors hover:text-foreground"
    >
      Back to top
      <ArrowUp size={14} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1" />
    </button>
  );
}
