/**
 * @registry
 * name="status-dot"
 * type="ui"
 * title="Ink Status Dot"
 * description="Print-press status indicator using distinct shapes and colors with optional ink pulse animation."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type InkStatusKind = "draft" | "proofing" | "approved" | "published" | "halted";

export interface InkStatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: InkStatusKind;
  label?: React.ReactNode;
  appearance?: "dot" | "ring" | "stamp-pulse";
  size?: "sm" | "md";
}

const STATUS_STYLE: Record<InkStatusKind, { colorVar: string; shape: string; defaultLabel: string }> = {
  draft: {
    colorVar: "var(--folio-muted)",
    shape: "rounded-full border border-dashed border-[var(--folio-muted)] bg-transparent",
    defaultLabel: "Draft",
  },
  proofing: {
    colorVar: "var(--folio-warning)",
    shape: "rounded-full border-2 border-[var(--folio-warning)] bg-[var(--folio-warning)]/25",
    defaultLabel: "Proofing",
  },
  approved: {
    colorVar: "var(--folio-success)",
    shape: "rounded-full bg-[var(--folio-success)]",
    defaultLabel: "Approved",
  },
  published: {
    colorVar: "var(--folio-accent)",
    shape: "rounded-full bg-[var(--folio-accent)]",
    defaultLabel: "Published",
  },
  halted: {
    colorVar: "var(--folio-danger)",
    shape: "rounded-[var(--folio-radius-inner)] bg-[var(--folio-danger)]",
    defaultLabel: "Halted",
  },
};

export function InkStatusDot({
  status,
  label,
  appearance = "dot",
  size = "md",
  className,
  ...props
}: InkStatusDotProps) {
  const cfg = STATUS_STYLE[status];
  const dim = size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5";
  const isPulse = appearance === "stamp-pulse" || (appearance === "dot" && status === "proofing");

  return (
    <span
      data-status={status}
      className={cn(
        "inline-flex items-center gap-2 font-medium text-[var(--folio-fg)] leading-none",
        size === "sm" ? "text-xs" : "text-sm",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("relative inline-flex items-center justify-center shrink-0", dim)}
      >
        {isPulse && (
          <span
            className="folio-status-pulse absolute inset-0 rounded-full"
            style={{ backgroundColor: cfg.colorVar }}
          />
        )}
        <span
          className={cn(
            "relative block h-full w-full",
            appearance === "ring"
              ? "rounded-full border-2 bg-transparent"
              : cfg.shape,
          )}
          style={appearance === "ring" ? { borderColor: cfg.colorVar } : undefined}
        />
      </span>
      {label !== undefined ? <span>{label}</span> : null}
    </span>
  );
}
