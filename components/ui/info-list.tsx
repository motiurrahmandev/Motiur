import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type InfoItem = { label: string; value: ReactNode };

/**
 * Label/value pairs (Category, Reading time, Role, Timeline…) rendered as a
 * semantic description list. `stacked` = label above value, `inline` = row.
 */
export default function InfoList({
  items,
  layout = "stacked",
  className,
}: {
  items: InfoItem[];
  layout?: "stacked" | "inline";
  className?: string;
}) {
  return (
    <dl className={cn(layout === "stacked" ? "space-y-5" : "space-y-4 text-sm", className)}>
      {items.map((item) =>
        layout === "stacked" ? (
          <div key={item.label}>
            <dt className="text-xs uppercase tracking-widest text-muted">{item.label}</dt>
            <dd className="mt-2 text-sm font-medium">{item.value}</dd>
          </div>
        ) : (
          <div key={item.label} className="flex justify-between gap-3">
            <dt className="text-muted">{item.label}</dt>
            <dd className="text-right">{item.value}</dd>
          </div>
        ),
      )}
    </dl>
  );
}
