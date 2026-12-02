"use client";

import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

/**
 * Small blend-mode cursor follower. Only active with a real mouse — it was
 * previously shown on every screen ≥768px, including iPads and touch laptops,
 * where it stuck in place.
 */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cursor = cursorRef.current;
      if (!cursor) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.finePointer, () => {
        gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 1, display: "block", autoAlpha: 0 });

        const moveX = gsap.quickTo(cursor, "x", { duration: 0.25, ease: "power3.out" });
        const moveY = gsap.quickTo(cursor, "y", { duration: 0.25, ease: "power3.out" });
        const selector = "a, button, [data-cursor='hover']";
        let visible = false;

        const onMove = (e: MouseEvent) => {
          if (!visible) {
            gsap.set(cursor, { x: e.clientX, y: e.clientY });
            gsap.to(cursor, { autoAlpha: 1, duration: 0.2 });
            visible = true;
          }
          moveX(e.clientX);
          moveY(e.clientY);
        };

        const onOver = (e: MouseEvent) => {
          if (e.target instanceof Element && e.target.closest(selector)) {
            gsap.to(cursor, { scale: 1.8, duration: 0.25, overwrite: "auto" });
          }
        };

        const onOut = (e: MouseEvent) => {
          if (!(e.target instanceof Element)) return;
          const interactive = e.target.closest(selector);
          const related = e.relatedTarget;
          if (interactive && (!(related instanceof Node) || !interactive.contains(related))) {
            gsap.to(cursor, { scale: 1, duration: 0.25, overwrite: "auto" });
          }
        };

        const onLeaveWindow = () => {
          gsap.to(cursor, { autoAlpha: 0, duration: 0.2 });
          visible = false;
        };

        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseover", onOver);
        document.addEventListener("mouseout", onOut);
        document.documentElement.addEventListener("mouseleave", onLeaveWindow);

        return () => {
          window.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseover", onOver);
          document.removeEventListener("mouseout", onOut);
          document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
        };
      });

      return () => mm.revert();
    },
    { scope: cursorRef },
  );

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[99999] hidden size-4 rounded-sm bg-white opacity-0 mix-blend-difference"
    />
  );
}
