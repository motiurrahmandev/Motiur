"use client";

import { gsap, MQ, ScrollTrigger } from "@/lib/gsap";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";

/** Keeps ScrollTrigger (pins, scrubs) in sync with Lenis' virtual scroll. */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/**
 * Lenis smooth scrolling driven by GSAP's ticker, so Lenis and every
 * ScrollTrigger animation update in the same frame (no pin jitter).
 * - Wheel smoothing is disabled for prefers-reduced-motion.
 * - Touch devices keep native scrolling (Lenis default), which is smoother
 *   and keeps momentum / pull-to-refresh on iOS & Android.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const motion = window.matchMedia(MQ.motionOK);
    const applyMotionPref = () => {
      const lenis = lenisRef.current?.lenis;
      if (lenis) lenis.options.smoothWheel = motion.matches;
    };
    applyMotionPref();
    motion.addEventListener("change", applyMotionPref);

    return () => {
      gsap.ticker.remove(update);
      motion.removeEventListener("change", applyMotionPref);
    };
  }, []);

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, duration: 1.05, wheelMultiplier: 0.9 }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
