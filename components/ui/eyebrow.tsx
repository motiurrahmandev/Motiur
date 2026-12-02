import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  /** `line` = leading rule (— About / 01), `dot` = leading dot, `none` = text only. */
  marker?: "line" | "dot" | "none";
};

/** Small uppercase label shown above headings across the site. */
export default function Eyebrow({ children, className, marker = "none" }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted",
        className,
      )}
    >
      {marker === "line" && <span aria-hidden className="h-px w-8 bg-current" />}
      {marker === "dot" && <span aria-hidden className="size-2 rounded-full bg-current" />}
      {children}
    </p>
  );
}
