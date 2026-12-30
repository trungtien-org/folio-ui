/**
 * @registry
 * name="code-block"
 * type="ui"
 * title="Code Block"
 * description="Archival press specimen code block with filename header, wrap/scroll toggle, and one-click copy."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  defaultWrap?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  errorLabel?: string;
  wrapLabel?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  defaultWrap = false,
  copyLabel = "Copy",
  copiedLabel = "Copied ✓",
  errorLabel = "Copy failed",
  wrapLabel = "Wrap",
  className,
}: CodeBlockProps) {
  const [status, setStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const [wrapped, setWrapped] = React.useState(defaultWrap);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqIdRef = React.useRef(0);
  const { playSound } = useFolio();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const reqId = ++reqIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== "undefined" && typeof document.execCommand === "function") {
      const el = document.createElement("textarea");
      el.value = code;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      } finally {
        document.body.removeChild(el);
      }
    }

    if (reqIdRef.current !== reqId) return;

    if (ok) {
      playSound("ink-click");
      setStatus("copied");
    } else {
      setStatus("error");
    }
    timerRef.current = setTimeout(() => {
      if (reqIdRef.current === reqId) {
        setStatus("idle");
      }
    }, 1800);
  };

  return (
    <div
      className={cn(
        "folio-sheet overflow-hidden text-left",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]">
        <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] truncate">
          {filename ?? language}
        </span>
        <div className="inline-flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setWrapped((v) => !v)}
            aria-pressed={wrapped}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2 py-0.5 rounded-[var(--folio-radius-sm)] border cursor-pointer transition-colors",
              wrapped
                ? "border-[var(--folio-border)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                : "border-[var(--folio-rule)] bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)]",
            )}
          >
            {wrapLabel}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "folio-focus folio-font-mono text-[11px] px-2 py-0.5 rounded-[var(--folio-radius-sm)] border cursor-pointer transition-colors",
              status === "error"
                ? "border-[var(--folio-danger)] bg-[var(--folio-danger)] text-white"
                : "border-[var(--folio-rule)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)]",
            )}
          >
            {status === "copied" ? copiedLabel : status === "error" ? errorLabel : copyLabel}
          </button>
        </div>
      </div>
      <div className="relative">
        <pre
          className={cn(
            "p-4 text-xs leading-6 folio-font-mono bg-[var(--folio-surface)] text-[var(--folio-fg)] m-0 select-all",
            wrapped ? "whitespace-pre-wrap break-all" : "overflow-x-auto whitespace-pre",
          )}
        >
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
