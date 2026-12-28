/**
 * @registry
 * name="code-block"
 * type="ui"
 * title="Code Block"
 * description="Archival press specimen code block with filename header and one-click copy."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, language = "tsx", filename, className }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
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
        <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
          {filename ?? language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="folio-focus folio-font-mono text-[11px] px-2 py-0.5 rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] cursor-pointer"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs leading-6 folio-font-mono bg-[var(--folio-surface)] text-[var(--folio-fg)] m-0">
        <code>{code}</code>
      </pre>
    </div>
  );
}
