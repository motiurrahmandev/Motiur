"use client";

import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { useRef, type ReactNode } from "react";

type CopyProps = {
  children: ReactNode;
  delay?: number;
  /** true = reveal when scrolled into view, false = reveal on page load. */
  animationOnScroll?: boolean;
};

/**
 * Masked line-by-line text reveal.
 * - `autoSplit` re-splits lines on resize / orientation change / font load,
 *   so line breaks stay correct on mobile and desktop.
 * - Skipped entirely for `prefers-reduced-motion: reduce`.
 * - Text stays in the server HTML, so it is fully crawlable.
 */
function Copy({ children, delay = 0, animationOnScroll = true }: CopyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        const splits = Array.from(container.children).map((element) =>
          SplitText.create(element, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 100,
                duration: 1,
                stagger: 0.1,
                ease: "power4.out",
                delay,
                scrollTrigger: animationOnScroll
                  ? { trigger: container, start: "top 85%", once: true }
                  : undefined,
              }),
          }),
        );

        return () => splits.forEach((split) => split.revert());
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [delay, animationOnScroll], revertOnUpdate: true },
  );

  return (
    <div ref={containerRef} data-copy-wrapper>
      {children}
    </div>
  );
}

export default Copy;
