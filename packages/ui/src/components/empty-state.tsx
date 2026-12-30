/**
 * @registry
 * name="empty-state"
 * type="ui"
 * title="Empty State"
 * description="Calm blank-proof editorial empty state with hairline dashed framing, clear hierarchy, and action slots."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: React.ReactNode;
  kicker?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon,
  kicker,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "folio-empty-state flex flex-col items-center justify-center text-center gap-3",
        compact ? "px-4 py-6" : "px-6 py-10",
        className,
      )}
      {...props}
    >
      {icon && (
        <div
          aria-hidden="true"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] text-[var(--folio-muted)]"
        >
          {icon}
        </div>
      )}

      <div className="space-y-1.5 max-w-[44ch]">
        {kicker && (
          <p className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
            {kicker}
          </p>
        )}
        <h3 className="folio-font-display text-lg font-semibold text-[var(--folio-fg)] leading-snug">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-[var(--folio-muted)] leading-relaxed">{description}</p>
        )}
      </div>

      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
