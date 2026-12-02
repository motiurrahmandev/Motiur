"use client";

import { gsap, MQ, useGSAP } from "@/lib/gsap";
import Image from "next/image";
import { useRef } from "react";
import Container from "./Container";
import Button from "./ui/button";
import SubHeading from "./ui/sub-heading";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Names slide apart on scroll. Smaller travel on mobile so the
      // nowrap words never push the page wider than the viewport.
      mm.add({ isDesktop: "(min-width: 768px)", motionOK: MQ.motionOK }, (ctx) => {
        const { isDesktop, motionOK } = ctx.conditions as { isDesktop: boolean; motionOK: boolean };
        if (!motionOK) return;

        const distance = isDesktop ? 80 : 24;
        const scrollTrigger = {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        };

        gsap.to("[data-name='first']", { x: -distance, ease: "none", scrollTrigger });
        gsap.to("[data-name='last']", { x: distance, ease: "none", scrollTrigger });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-title"
      className="overflow-hidden bg-foreground py-16 text-background sm:py-20 md:py-32"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          {/*
            Names sit above the photo with mix-blend-difference, so the parts of
            each letter that overlap the image invert its colors while the rest
            stays solid. Text must be pure white for difference blending to
            read correctly on both the dark (light theme) and light (dark theme)
            section background.
          */}
          <h2 id="about-title" className="relative flex items-center justify-center text-4xl font-bold uppercase md:text-8xl">
            <span data-name="first" className="relative z-30 whitespace-nowrap text-white mix-blend-difference">
              Motiur
            </span>

            <span className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <Image
                src="/profile.jpg"
                alt="Portrait of Motiur Rahman"
                width={192}
                height={240}
                sizes="(max-width: 768px) 144px, 192px"
                className="h-40 w-36 rotate-5 rounded-lg object-cover md:h-60 md:w-48"
              />
            </span>

            <span data-name="last" className="relative z-30 whitespace-nowrap text-white mix-blend-difference">
              {" "}
              Rahman
            </span>
          </h2>

          <div className="mt-20">
            <SubHeading>
              I am a Frontend Developer focused on creating clean, modern, and user-friendly websites. I combine
              thoughtful design with no-code, low-code, and custom frontend development to build digital experiences
              that look great, work smoothly, and support real business goals.
            </SubHeading>
          </div>

          <div className="mt-10 flex justify-center">
            <Button href="/about" label="More about me" variant="outline" className="border-background/60 text-background" />
          </div>
        </div>
      </Container>
    </section>
  );
}
