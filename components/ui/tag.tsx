import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Rounded chip for tech stacks, categories and topics. */
export default function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-block rounded-full border border-border px-3 py-1 text-xs text-muted", className)}>
      {children}
    </span>
  );
}
