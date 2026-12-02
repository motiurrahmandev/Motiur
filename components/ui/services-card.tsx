"use client";

import type { Service } from "@/data/data";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

/**
 * Desktop (mouse): details expand on hover.
 * Touch / keyboard / reduced motion: details are always visible — previously
 * they were hidden at height 0 and could never be opened on phones.
 */
function ServicesCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      const content = contentRef.current;
      const arrow = arrowRef.current;
      if (!card || !content || !arrow) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.finePointer, () => {
        gsap.set(content, { height: 0, autoAlpha: 0, y: 10 });
        gsap.set(arrow, { rotation: 90 });

        const open = (isOpen: boolean) => {
          gsap.to(content, {
            height: isOpen ? "auto" : 0,
            autoAlpha: isOpen ? 1 : 0,
            y: isOpen ? 0 : 10,
            duration: 0.6,
            ease: isOpen ? "power3.out" : "power2.inOut",
            overwrite: "auto",
          });
          gsap.to(arrow, { rotation: isOpen ? 45 : 90, duration: 0.6, ease: "power2.out", overwrite: "auto" });
        };

        const enter = () => open(true);
        const leave = () => open(false);
        const focusOut = (e: FocusEvent) => {
          if (!card.contains(e.relatedTarget as Node)) open(false);
        };

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", focusOut);

        return () => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          card.removeEventListener("focusin", enter);
          card.removeEventListener("focusout", focusOut);
        };
      });

      return () => mm.revert();
    },
    { scope: cardRef },
  );

  return (
    <article
      ref={cardRef}
      tabIndex={0}
      className="group flex items-start justify-between gap-4 border-b-2 border-muted py-8 outline-none focus-visible:bg-background/5 md:py-10"
    >
      <span aria-hidden className="text-3xl font-bold uppercase text-muted md:text-6xl">
        {service.number}
      </span>

      <div className="flex flex-1 flex-col items-start text-start">
        <h3 className="text-2xl font-bold uppercase text-muted transition-colors duration-300 group-hover:text-background md:ml-3 md:text-5xl lg:text-6xl">
          {service.title}
        </h3>

        <div ref={contentRef} className="w-full overflow-hidden md:ml-3">
          <p className="max-w-2xl pt-5 text-base text-muted sm:text-lg md:text-2xl">{service.description}</p>

          <ul className="flex max-w-2xl flex-wrap gap-2 pt-5 text-sm text-muted">
            {service.offer.map((item) => (
              <li key={item} className="rounded-md bg-muted/20 px-2 py-1">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <span ref={arrowRef} aria-hidden className="hidden shrink-0 text-muted sm:block">
        <ArrowUpRight className="size-10 md:size-15" />
      </span>
    </article>
  );
}

export default ServicesCard;
