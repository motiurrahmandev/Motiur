"use client";

import type { Project } from "@/data/data";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Copy from "./copy";

type ProjectCardProps = {
  project: Project;
  /** h3 under a section h2 (home), h2 under the page h1 (/projects). */
  headingAs?: "h2" | "h3";
};

/**
 * Project row with a cursor-following preview image on desktop.
 * On touch devices the preview is never mounted into the animation, and a
 * small inline thumbnail is shown instead so mobile users still see the work.
 */
function ProjectCard({ project, headingAs: HeadingTag = "h3" }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const moveX = useRef<((value: number) => void) | null>(null);
  const moveY = useRef<((value: number) => void) | null>(null);
  const enabled = useRef(false);

  useGSAP(
    () => {
      const image = imageRef.current;
      if (!image) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.finePointer, () => {
        enabled.current = true;
        gsap.set(image, { autoAlpha: 0, scale: 0.8, xPercent: -50, yPercent: -50 });
        moveX.current = gsap.quickTo(image, "x", { duration: 0.45, ease: "power3.out" });
        moveY.current = gsap.quickTo(image, "y", { duration: 0.45, ease: "power3.out" });

        return () => {
          enabled.current = false;
        };
      });

      return () => mm.revert();
    },
    { scope: cardRef },
  );

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!enabled.current) return;
    moveX.current?.(event.clientX);
    moveY.current?.(event.clientY);
  };

  const handleMouseEnter = (event: React.MouseEvent) => {
    if (!enabled.current || !imageRef.current) return;
    gsap.set(imageRef.current, { x: event.clientX, y: event.clientY });
    gsap.to(imageRef.current, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
  };

  const handleMouseLeave = () => {
    if (!enabled.current) return;
    gsap.to(imageRef.current, { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: "power2.out", overwrite: "auto" });
  };

  const href = `/projects/${project.slug}`;

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative flex items-center justify-between gap-4 py-8 transition-opacity duration-300 hover:opacity-85 md:py-10"
    >
      {/* Desktop: floating preview (decorative duplicate of the thumbnail). */}
      <div
        ref={imageRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-50 hidden h-40 w-60 overflow-hidden rounded-lg shadow-2xl md:block"
      >
        <Image src={project.image} alt="" fill sizes="240px" className="object-cover" />
      </div>

      {/* One link per row: whole row is clickable, one tab stop. */}
      <Link href={href} className="flex w-full items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          {/* Mobile/tablet: inline thumbnail. */}
          <div className="relative hidden aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-md max-md:block sm:w-28">
            <Image src={project.image} alt="" fill sizes="112px" className="object-cover" />
          </div>

          <div className="min-w-0">
            <Copy delay={0.2}>
              <HeadingTag className="text-xl transition-all duration-300 group-hover:pl-1 md:text-3xl md:group-hover:pl-2">
                {project.title}
              </HeadingTag>
            </Copy>
            <Copy delay={0.3}>
              <p className="hidden md:block mt-2 max-w-sm text-sm text-muted transition-all duration-300 md:group-hover:pl-2">
                {project.description}
              </p>
            </Copy>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4 transition-all duration-300 md:group-hover:pr-2">
          <span className="hidden max-w-sm flex-wrap gap-3 lg:flex">
            {project.stack.map((tag) => (
              <span key={tag} className="rounded-full bg-muted px-2 py-1 text-sm text-background">
                {tag}
              </span>
            ))}
          </span>
          <span className="rounded-full border border-border px-3 py-1 text-sm uppercase">view</span>
        </div>
      </Link>
    </article>
  );
}

export default ProjectCard;
