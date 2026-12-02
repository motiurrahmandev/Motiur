"use client";

import { process } from "@/data/data";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useRef } from "react";
import Container from "./Container";
import ProcessCard from "./ui/process-card";
import Reveal from "./ui/reveal";
import SectionHeader from "./ui/section-header";

/**
 * Desktop: pinned horizontal scroll.
 * Mobile / reduced motion: plain vertical stack (pinning long horizontal
 * tracks on phones fights native touch scrolling and the address bar).
 */
function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-title"
      className="flex flex-col justify-center overflow-hidden py-12 sm:py-16"
    >
      <Container>
        <SectionHeader
          id="process-title"
          className="py-8 sm:py-10"
          title={
            <>
              From idea to
              <br /> a Digital Experience
            </>
          }
          description="Every project starts with understanding the problem, the people, and the goals behind it. I follow a clear process to turn ideas into thoughtful, user-focused websites that look great, work smoothly, and deliver real value."
          descriptionClassName="text-lg"
        />

        <div ref={viewportRef} className="md:mask-r-from-90%">
          <div ref={trackRef} className="flex flex-col gap-2 md:w-max md:flex-row md:items-stretch md:gap-6">
            {process.map((item) => (
              <Reveal key={item.number} className="w-full shrink-0 md:w-[60vw] lg:w-[40vw]">
                <ProcessCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Process;
