import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Container from "../Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  /** `inverted` = dark band (bg-foreground / text-background). */
  tone?: "default" | "inverted";
  spacing?: "none" | "sm" | "md" | "lg";
  className?: string;
  containerClassName?: string;
  "aria-labelledby"?: string;
};

const spacingClass = {
  none: "",
  sm: "py-8 sm:py-12",
  md: "py-12 sm:py-20",
  lg: "py-16 sm:py-24 md:py-32",
};

/** Standard page section: vertical rhythm + tone + container in one place. */
export default function Section({
  children,
  id,
  tone = "default",
  spacing = "md",
  className,
  containerClassName,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        spacingClass[spacing],
        tone === "inverted" && "bg-foreground text-background",
        className,
      )}
      {...rest}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
