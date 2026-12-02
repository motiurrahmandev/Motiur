import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const inputClass =
  "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-foreground disabled:opacity-60 sm:text-sm aria-[invalid=true]:border-red-500";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  /** Receives the props to spread on the control for a11y wiring. */
  children: (control: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
  className?: string;
};

/**
 * Label + control + error message with aria wiring done once.
 * Inputs use 16px text on mobile so iOS Safari doesn't zoom on focus.
 */
export default function FormField({ id, label, required, hint, error, children, className }: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label} {required && <span className="text-muted" aria-hidden>*</span>}
        </label>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>

      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined })}

      {error && (
        <p id={errorId} className={cn("mt-2 text-xs text-red-500")}>
          {error}
        </p>
      )}
    </div>
  );
}
