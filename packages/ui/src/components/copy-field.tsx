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
  errorLabel?: string;
  compact?: boolean;
  onCopied?: (value: string) => void;
  onCopyError?: (error: unknown) => void;
  className?: string;
}

function fallbackExecCopy(text: string): boolean {
  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    return false;
  }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(el);
  }
  return ok;
}

export function CopyField({
  value,
  label,
  prefix,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  errorLabel = "Copy failed",
  compact = false,
  onCopied,
  onCopyError,
  className,
}: CopyFieldProps) {
  const { playSound } = useFolio();
  const [status, setStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqIdRef = React.useRef(0);
  const fieldId = React.useId();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleReset = (reqId: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (reqIdRef.current === reqId) {
        setStatus("idle");
      }
    }, 1800);
  };

  const handleCopy = async () => {
    const reqId = ++reqIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    let ok = false;
    let lastErr: unknown = null;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch (err) {
        lastErr = err;
        ok = fallbackExecCopy(value);
      }
    } else {
      ok = fallbackExecCopy(value);
    }

    if (reqIdRef.current !== reqId) return;

    if (ok) {
      playSound("ink-click", 0.2);
      setStatus("copied");
      onCopied?.(value);
    } else {
      setStatus("error");
      onCopyError?.(lastErr ?? new Error("Clipboard unavailable"));
    }
    scheduleReset(reqId);
  };

  const copied = status === "copied";
  const failed = status === "error";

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
              ? `${copiedLabel}: ${label ?? "field"}`
              : failed
                ? `${errorLabel}: ${label ?? "field"}`
                : `${copyLabel} ${label ?? "field"}`
          }
          className={cn(
            "folio-press folio-focus folio-touch-target inline-flex items-center justify-center shrink-0 min-w-[78px] px-2.5 folio-font-mono text-[11px] font-semibold uppercase tracking-wider rounded-[var(--folio-radius-inner)] border cursor-pointer",
            compact ? "h-7" : "h-8",
            copied
              ? "bg-[var(--folio-success)] text-[var(--folio-accent-fg)] border-[var(--folio-success)]"
              : failed
                ? "bg-[var(--folio-danger)] text-white border-[var(--folio-danger)]"
                : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)]",
          )}
        >
          {copied ? `${copiedLabel} ✓` : failed ? errorLabel : copyLabel}
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${copiedLabel}` : failed ? `${errorLabel}` : ""}
      </span>
    </div>
  );
}
