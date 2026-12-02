import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import Container from "./Container";
import Eyebrow from "./ui/eyebrow";
import Reveal from "./ui/reveal";

type CTAProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  button?: { href: string; label: string };
  footnote?: string;
  /** `card` = light card (default), `inverted` = dark band. */
  tone?: "card" | "inverted";
  /** Set false when the CTA is already inside a page Container. */
  withContainer?: boolean;
  className?: string;
};

/**
 * Reusable call-to-action block. Used on the home, projects, blogs, about,
 * blog detail and project detail pages with different copy.
 */
export default function CTA({
  eyebrow = "Have a project in mind?",
  title = (
    <>
      Let&apos;s build
      <br />
      something <span className="text-muted">meaningful.</span>
    </>
  ),
  description = "Have an idea, a business to grow, or a website that needs a fresh start? Let's talk about how we can turn it into a thoughtful digital experience.",
  button = { href: "/contact", label: "Start a project" },
  footnote = "Design · Development · Digital experiences",
  tone = "card",
  withContainer = true,
  className,
}: CTAProps) {
  const inverted = tone === "inverted";

  const card = (
    <Reveal
      stagger={0.12}
      className={cn(
        "relative overflow-hidden rounded-2xl border px-6 py-12 sm:px-10 sm:py-16 md:px-16 md:py-20",
        inverted ? "border-transparent bg-foreground text-background" : "border-border bg-card",
      )}
    >
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border border-current opacity-10" />

      <div className="relative z-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-3xl">
          <Eyebrow marker="dot" className={cn("mb-5", inverted && "text-background/60")}>
            {eyebrow}
          </Eyebrow>
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-7xl">{title}</h2>
          <p className={cn("mt-6 max-w-xl text-sm leading-7 sm:text-base", inverted ? "text-background/70" : "text-muted")}>
            {description}
          </p>
        </div>

        <Link
          href={button.href}
          className={cn(
            "group inline-flex min-h-14 items-center justify-between gap-8 rounded-full px-6 py-4 text-sm font-medium transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:min-w-52",
            inverted ? "bg-background text-foreground" : "bg-foreground text-background",
          )}
        >
          <span>{button.label}</span>
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-full bg-current/10 transition-transform duration-300 group-hover:rotate-45"
          >
            <ArrowUpRight size={18} />
          </span>
        </Link>
      </div>

      <div
        className={cn(
          "relative z-10 mt-12 flex items-center justify-between border-t pt-5 sm:mt-16",
          inverted ? "border-background/15 text-background/50" : "border-border text-muted",
        )}
      >
        <span className="text-xs sm:text-sm">{footnote}</span>
        <ArrowDownRight size={20} strokeWidth={1.5} aria-hidden />
      </div>
    </Reveal>
  );

  if (!withContainer) return <section className={className}>{card}</section>;

  return (
    <section className={cn("py-16 sm:py-24 md:py-32", className)}>
      <Container>{card}</Container>
    </section>
  );
}
