"use client";

import { gsap, MQ } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useRef } from "react";

type TextWaveProps = {
  children: string;
  className?: string;
};

/**
 * Letter "wave" on hover. Only runs for real mouse pointers — on touch
 * devices a tap navigates immediately without a half-played animation.
 * The full text is exposed to screen readers once (letters are aria-hidden).
 */
export default function TextWave({ children, className }: TextWaveProps) {
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  const handleMouseEnter = () => {
    if (!window.matchMedia(MQ.finePointer).matches) return;

    gsap.fromTo(
      lettersRef.current,
      { y: 0 },
      {
        keyframes: [
          { y: -7, duration: 0.3 },
          { y: 0, duration: 0.5 },
        ],
        stagger: 0.025,
        ease: "power2.out",
        overwrite: true,
      },
    );
  };

  return (
    <span className={cn("inline-block", className)} onMouseEnter={handleMouseEnter}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((char, index) => (
          <span
            key={index}
            ref={(el) => {
              if (el) lettersRef.current[index] = el;
            }}
            className="inline-block whitespace-pre"
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
