
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lines = [
  "I DESIGN.",
  "I BUILD. I MAKE",
  "THE WEB BETTER.",
];

export default function HeroHeading() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const heading = headingRef.current;
      if (!heading) return;

      const chars = gsap.utils.toArray<HTMLElement>(
        ".hero-char",
        heading
      );

      const headingLines = gsap.utils.toArray<HTMLElement>(
        ".hero-line",
        heading
      );

      // 1. Reveal each character on page load
      gsap.fromTo(
        chars,
        {
          opacity: 0,
          y: 35,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.025,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      // 2. Scale each heading line vertically on scroll
      // const tl = gsap.timeline({
      //   scrollTrigger: {
      //     trigger: heading,
      //     start: "top 20%",
      //     end: "+=1000",
      //     scrub: 1,
      //   },
      // });

      // headingLines.forEach((line, index) => {
      //   tl.to(
      //     line,
      //     {
      //       scaleY: 1.3,
      //       duration: 0.5,
      //       ease: "none",
      //     },
      //     index
      //   ).to(
      //     line,
      //     {
      //       scaleY: 1,
      //       duration: 0.5,
      //       ease: "none",
      //     },
      //     index + 0.5
      //   );
      // });
    },
    { scope: headingRef }
  );

  return (
    <h1
      ref={headingRef}
      className="text-4xl md:text-7xl lg:text-9xl font-bold"
    >
      {lines.map((line, lineIndex) => (
        <span
          key={lineIndex}
          className="hero-line block"
        >
          {Array.from(line).map((char, charIndex) => (
            <span
              key={`${lineIndex}-${charIndex}`}
              className="hero-char inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}