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

function fallbackCopy(text: string): boolean {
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

export function SecretField({
  value: controlledValue,
  defaultValue = "folio_demo_press_9f4a2c8e1d",
  onValueChange,
  readOnly = false,
  label,
  className,
}: SecretFieldProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState(defaultValue);
  const [revealed, setRevealed] = React.useState(false);
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqIdRef = React.useRef(0);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const current = controlledValue !== undefined ? controlledValue : internal;

  const handleCopy = async () => {
    const reqId = ++reqIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(current);
        ok = true;
      } catch {
        ok = fallbackCopy(current);
      }
    } else {
      ok = fallbackCopy(current);
    }

    if (reqIdRef.current !== reqId) return;

    if (ok) {
      playSound("ink-click", 0.25);
      setCopyStatus("copied");
    } else {
      setCopyStatus("error");
    }
    timerRef.current = setTimeout(() => {
      if (reqIdRef.current === reqId) {
        setCopyStatus("idle");
      }
    }, 1800);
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
          aria-label={
            copyStatus === "copied"
              ? "Secret copied"
              : copyStatus === "error"
                ? "Copy failed"
                : "Copy secret"
          }
          className={cn(
            "folio-focus px-2.5 border-l border-[var(--folio-rule)] folio-font-mono text-[11px] font-semibold cursor-pointer",
            copyStatus === "error"
              ? "bg-[var(--folio-danger)] text-white"
              : "bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] hover:bg-[var(--folio-surface)]",
          )}
        >
          {copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy"}
        </button>
      </div>
      {copyStatus === "error" && (
        <p role="status" className="m-0 folio-font-mono text-[11px] text-[var(--folio-danger)]">
          Clipboard unavailable — click Show to select and copy manually.
        </p>
      )}
    </div>
  );
}
