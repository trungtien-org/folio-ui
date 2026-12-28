/**
 * @registry
 * name="form-field"
 * type="ui"
 * title="Form Field"
 * description="Editorial form field wrapper with label, optional catalog code, required indicator, margin hint, and errata validation text."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  catalogTag?: string;
}

export function FormField({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  catalogTag,
  children,
  className,
  ...props
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="text-xs font-semibold text-[var(--folio-fg)] inline-flex items-center gap-1"
        >
          <span>{label}</span>
          {required && (
            <span aria-hidden="true" className="text-[var(--folio-accent)] font-bold">
              *
            </span>
          )}
        </label>
        {catalogTag && (
          <span className="folio-font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
            {catalogTag}
          </span>
        )}
      </div>

      {children}

      {error ? (
        <p role="alert" className="folio-font-mono text-[11px] text-[var(--folio-danger)]">
          ⚠ {error}
        </p>
      ) : hint ? (
        <p className="text-[11px] text-[var(--folio-muted)] leading-relaxed">{hint}</p>
      ) : null}
    </div>
  );
}
