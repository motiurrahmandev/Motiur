/**
 * One place to register GSAP plugins. Import gsap/ScrollTrigger/SplitText
 * from here instead of registering plugins in every component.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Media queries shared by every animation, used with gsap.matchMedia(). */
export const MQ = {
  motionOK: "(prefers-reduced-motion: no-preference)",
  /** Real mouse/trackpad: hover effects and cursor-follow only run here. */
  finePointer: "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
