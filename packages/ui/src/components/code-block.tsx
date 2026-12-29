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
  wrapLabel = "Wrap",
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const [wrapped, setWrapped] = React.useState(defaultWrap);
  const { playSound } = useFolio();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      playSound("ink-click");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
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
            className="folio-focus folio-font-mono text-[11px] px-2 py-0.5 rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] cursor-pointer transition-colors"
          >
            {copied ? copiedLabel : copyLabel}
          </button>
        </div>
      </div>
      <div className="relative">
        <pre
          className={cn(
            "p-4 text-xs leading-6 folio-font-mono bg-[var(--folio-surface)] text-[var(--folio-fg)] m-0",
            wrapped ? "whitespace-pre-wrap break-all" : "overflow-x-auto whitespace-pre",
          )}
        >
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
