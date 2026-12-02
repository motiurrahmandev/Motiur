"use client";

import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

type RevealProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Stagger direct children instead of animating the wrapper as one block. */
  stagger?: number;
  /** Animate on page load (above the fold) instead of on scroll. */
  immediate?: boolean;
  delay?: number;
  /** Travel distance in px. Automatically reduced on mobile. */
  y?: number;
  x?: number;
};

/**
 * Generic fade-up reveal used across the site (cards, sidebars, CTAs, footer).
 * Replaces the per-page `gsap.utils.toArray(".reveal")` blocks.
 * Content is rendered on the server and stays visible without JS or with
 * reduced motion.
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  stagger,
  immediate = false,
  delay = 0,
  y = 30,
  x = 0,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add({ isMobile: "(max-width: 767px)", motionOK: MQ.motionOK }, (ctx) => {
        const { isMobile, motionOK } = ctx.conditions as { isMobile: boolean; motionOK: boolean };
        if (!motionOK) return;

        const targets = stagger ? Array.from(el.children) : el;
        const scale = isMobile ? 0.6 : 1;

        gsap.from(targets, {
          y: y * scale,
          x: x * scale,
          autoAlpha: 0,
          duration: isMobile ? 0.6 : 0.8,
          ease: "power3.out",
          delay,
          stagger: stagger ?? 0,
          scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}
