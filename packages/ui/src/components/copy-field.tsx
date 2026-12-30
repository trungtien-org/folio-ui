/**
 * @registry
 * name="copy-field"
 * type="ui"
 * title="Copy Field"
 * description="Single-line monospace command or reference copy field with fixed-width feedback state and polite aria-live confirmation."
 * registryDependencies="folio-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface CopyFieldProps {
  value: string;
  label?: string;
  prefix?: string;
  copyLabel?: string;
  copiedLabel?: string;
  compact?: boolean;
  onCopied?: (value: string) => void;
  className?: string;
}

export function CopyField({
  value,
  label,
  prefix,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  compact = false,
  onCopied,
  className,
}: CopyFieldProps) {
  const { playSound } = useFolio();
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const fieldId = React.useId();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const el = document.createElement("textarea");
        el.value = value;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
    } catch {
      // gracefully still confirm user intent in restricted contexts
    }
    playSound("ink-click", 0.2);
    setCopied(true);
    onCopied?.(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={cn("min-w-0 space-y-1", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block folio-font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--folio-muted)]"
        >
          {label}
        </label>
      )}
      <div
        className={cn(
          "folio-copy-field flex items-center gap-2 min-w-0 max-w-full",
          compact ? "pl-2.5 pr-1 py-1" : "pl-3 pr-1.5 py-1.5",
        )}
      >
        <div
          id={fieldId}
          className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap folio-font-mono folio-num text-xs text-[var(--folio-fg)] select-all py-0.5"
        >
          {prefix && (
            <span aria-hidden="true" className="text-[var(--folio-accent)] font-semibold mr-1.5">
              {prefix}
            </span>
          )}
          <code>{value}</code>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={
            copied
              ? `${copiedLabel}: ${label ?? value}`
              : `${copyLabel} ${label ?? value}`
          }
          className={cn(
            "folio-press folio-focus folio-touch-target inline-flex items-center justify-center shrink-0 min-w-[78px] px-2.5 folio-font-mono text-[11px] font-semibold uppercase tracking-wider rounded-[var(--folio-radius-inner)] border cursor-pointer",
            compact ? "h-7" : "h-8",
            copied
              ? "bg-[var(--folio-success)] text-[var(--folio-accent-fg)] border-[var(--folio-success)]"
              : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)]",
          )}
        >
          {copied ? `${copiedLabel} ✓` : copyLabel}
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${copiedLabel} ${value}` : ""}
      </span>
    </div>
  );
}
