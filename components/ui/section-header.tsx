import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Button from "./button";
import Heading from "./heading";
import SubHeading from "./sub-heading";

type SectionHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Optional "View all" style link on the right. */
  action?: { href: string; label: string; ariaLabel?: string };
  /** Use "h1" for page-level heroes (/projects, /blogs). */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  descriptionClassName?: string;
};

/** Heading + intro + optional action link, shared by every section intro. */
export default function SectionHeader({
  title,
  description,
  action,
  as = "h2",
  id,
  className,
  descriptionClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        action && "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div>
        <Heading as={as} id={id}>
          {title}
        </Heading>
        {description && (
          <SubHeading className={cn("max-w-2xl", descriptionClassName)}>{description}</SubHeading>
        )}
      </div>

      {action && (
        <Button
          href={action.href}
          label={action.label}
          ariaLabel={action.ariaLabel}
          variant="pill"
          className="shrink-0 self-start sm:self-auto"
        />
      )}
    </div>
  );
}
