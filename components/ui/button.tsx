"use client";

import { gsap, MQ } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

type ButtonProps = {
  href: string;
  label: string;
  /**
   * primary   = filled pill with arrow circle
   * secondary = text + arrow
   * outline   = bordered pill
   * pill      = small uppercase bordered tag ("View all")
   */
  variant?: "primary" | "secondary" | "outline" | "pill";
  className?: string;
  /** Opens in a new tab with safe rel attributes. Auto-detected for http(s) links. */
  external?: boolean;
  /** Extra context for screen readers, e.g. "View all projects". */
  ariaLabel?: string;
};

const variantClass = {
  primary: "bg-foreground px-5 py-1.5 text-xl text-background",
  secondary: "px-5 py-1.5 text-xl text-foreground",
  outline: "border border-foreground/60 px-5 py-1.5 text-lg text-foreground",
  pill: "border border-border px-3 py-1 text-sm font-normal uppercase",
};

/** Site-wide link button with a letter-wave + arrow hover (mouse only). */
export default function Button({
  href,
  label,
  variant = "primary",
  className,
  external,
  ariaLabel,
}: ButtonProps) {
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const isExternal = external ?? /^https?:\/\//.test(href);

  const animate = (enter: boolean) => {
    if (!window.matchMedia(MQ.finePointer).matches) return;

    if (enter) {
      gsap.fromTo(
        lettersRef.current,
        { y: 0 },
        {
          keyframes: [
            { y: -7, duration: 0.18 },
            { y: 0, duration: 0.28 },
          ],
          stagger: 0.025,
          ease: "power2.out",
          overwrite: true,
        },
      );
    }

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        rotation: enter ? 45 : 0,
        duration: 0.35,
        ease: "power3.out",
        overwrite: true,
      });
    }
  };

  const showArrow = variant !== "pill";

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onMouseEnter={() => animate(true)}
      onMouseLeave={() => animate(false)}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        variantClass[variant],
        variant === "pill" && "min-h-0",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="inline-flex overflow-hidden py-1">
        {Array.from(label).map((char, index) => (
          <span
            key={`${char}-${index}`}
            ref={(el) => {
              if (el) lettersRef.current[index] = el;
            }}
            className="inline-block whitespace-pre"
          >
            {char}
          </span>
        ))}
      </span>

      {showArrow &&
        (variant === "primary" ? (
          <span
            aria-hidden="true"
            className="-mr-3 flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground"
          >
            <span ref={arrowRef} className="flex size-full items-center justify-center">
              <ArrowUpRight size={24} />
            </span>
          </span>
        ) : (
          <span ref={arrowRef} aria-hidden="true" className="flex shrink-0 items-center justify-center">
            <ArrowUpRight size={variant === "outline" ? 20 : 24} />
          </span>
        ))}
    </Link>
  );
}
