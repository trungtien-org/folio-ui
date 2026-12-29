/**
 * @registry
 * name="secret-field"
 * type="ui"
 * title="Secret Field"
 * description="Archival press key & API secret field with redacted ink masking, show/hide toggle, and one-click copy."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface SecretFieldProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  readOnly?: boolean;
  label?: string;
  className?: string;
}

export function SecretField({
  value: controlledValue,
  defaultValue = "folio_live_press_9f4a2c8e1d",
  onValueChange,
  readOnly = false,
  label,
  className,
}: SecretFieldProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState(defaultValue);
  const [revealed, setRevealed] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const current = controlledValue !== undefined ? controlledValue : internal;

  const handleCopy = async () => {
    playSound("ink-click", 0.25);
    try {
      await navigator.clipboard.writeText(current);
    } catch {
      // Fallback for non-secure contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={cn("space-y-1.5 w-full max-w-md", className)}>
      {label && (
        <div className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
          {label}
        </div>
      )}
      <div className="flex items-stretch border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] shadow-[var(--folio-shadow)] overflow-hidden">
        <input
          type={revealed ? "text" : "password"}
          value={current}
          readOnly={readOnly}
          aria-label={label ?? "Secret token"}
          onChange={(e) => {
            if (controlledValue === undefined) setInternal(e.target.value);
            onValueChange?.(e.target.value);
          }}
          className="flex-1 min-w-0 px-3 py-2 bg-transparent folio-font-mono text-xs text-[var(--folio-fg)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--folio-accent)]"
        />
        <button
          type="button"
          onClick={() => {
            playSound("page-turn", 0.18);
            setRevealed((r) => !r);
          }}
          aria-label={revealed ? "Hide secret" : "Reveal secret"}
          className="folio-focus px-2.5 border-l border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] text-[var(--folio-fg)] hover:text-[var(--folio-accent)] cursor-pointer"
        >
          {revealed ? "Hide" : "Show"}
        </button>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy secret"
          className="folio-focus px-2.5 border-l border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] font-semibold text-[var(--folio-accent)] hover:bg-[var(--folio-surface)] cursor-pointer"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
