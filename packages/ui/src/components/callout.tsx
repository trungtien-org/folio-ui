/**
 * @registry
 * name="callout"
 * type="ui"
 * title="Margin Callout"
 * description="Hairline editorial callout note for corrections, printer's proofs, and archival remarks with smooth dismiss fold."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export type MarginCalloutVariant = "editorial" | "correction" | "printer" | "archive";

export interface MarginCalloutProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  variant?: MarginCalloutVariant;
  kicker?: string;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const VARIANT_META: Record<MarginCalloutVariant, { color: string; defaultKicker: string }> = {
  editorial: { color: "text-[var(--folio-accent-2)]", defaultKicker: "EDITORIAL NOTE" },
  correction: { color: "text-[var(--folio-danger)]", defaultKicker: "CORRIGENDUM" },
  printer: { color: "text-[var(--folio-accent)]", defaultKicker: "PRINTER'S PROOF" },
  archive: { color: "text-[var(--folio-muted)]", defaultKicker: "ARCHIVAL NOTICE" },
};

export function MarginCallout({
  variant = "editorial",
  kicker,
  title,
  icon,
  action,
  dismissible = false,
  onDismiss,
  dismissLabel = "Dismiss note",
  className,
  children,
  ...props
}: MarginCalloutProps) {
  const { playSound } = useFolio();
  const [open, setOpen] = React.useState(true);
  const meta = VARIANT_META[variant];

  const handleDismiss = () => {
    playSound("paper-tear", 0.14);
    setOpen(false);
    onDismiss?.();
  };

  return (
    <div className="folio-fold" data-open={open ? "true" : "false"}>
      <div className="folio-fold-inner">
        <aside
          role={variant === "correction" ? "alert" : "note"}
          data-variant={variant}
          className={cn("folio-callout px-4 py-3 text-sm text-[var(--folio-fg)]", className)}
          {...props}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0 flex-1">
              {icon && (
                <span aria-hidden="true" className={cn("mt-0.5 shrink-0", meta.color)}>
                  {icon}
                </span>
              )}
              <div className="min-w-0 flex-1 space-y-1">
                {(kicker || title) && (
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className={cn(
                        "folio-font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
                        meta.color,
                      )}
                    >
                      {kicker ?? meta.defaultKicker}
                    </span>
                    {title && (
                      <strong className="folio-font-display font-semibold text-sm text-[var(--folio-fg)]">
                        {title}
                      </strong>
                    )}
                  </div>
                )}
                <div className="text-sm text-[var(--folio-muted)] leading-relaxed">{children}</div>
                {action && <div className="pt-1.5">{action}</div>}
              </div>
            </div>

            {dismissible && (
              <button
                type="button"
                aria-label={dismissLabel}
                onClick={handleDismiss}
                className="folio-focus folio-touch-target inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--folio-radius-inner)] text-xs text-[var(--folio-muted)] hover:text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] cursor-pointer"
              >
                <span aria-hidden="true">✕</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
