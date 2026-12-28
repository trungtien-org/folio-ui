/**
 * @registry
 * name="export-panel"
 * type="block"
 * title="Export Panel"
 * description="Print & code export slip supporting PDF, PNG, JSX, and JSON outputs with paper size, DPI, bleed toggle, and instant download/copy."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export type ExportFormat = "PDF" | "PNG" | "JSX" | "JSON";

export interface ExportPanelProps {
  filename?: string;
  onExport?: (config: { format: ExportFormat; paper: string; dpi: number; cropMarks: boolean }) => void;
  className?: string;
}

export function ExportPanel({
  filename = "meridian-issue-14",
  onExport,
  className,
}: ExportPanelProps) {
  const { playSound } = useFolio();
  const [format, setFormat] = React.useState<ExportFormat>("PDF");
  const [paper, setPaper] = React.useState("A4 · 140gsm Cotton");
  const [dpi, setDpi] = React.useState(300);
  const [cropMarks, setCropMarks] = React.useState(true);
  const [status, setStatus] = React.useState<string | null>(null);

  const handleExport = () => {
    playSound("stamp-thud", 0.35);
    const config = { format, paper, dpi, cropMarks };
    onExport?.(config);
    setStatus(`Exported ${filename}.${format.toLowerCase()} (${dpi} DPI)`);
    setTimeout(() => setStatus(null), 2400);
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="border-b border-[var(--folio-rule)] pb-3 flex items-center justify-between gap-2">
        <div>
          <span className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            PRESS OUTPUT SPECIFICATION
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Export Proof &amp; Source
          </h3>
        </div>
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          {filename}.{format.toLowerCase()}
        </span>
      </div>

      {/* Format Tabs */}
      <div className="grid grid-cols-4 gap-2">
        {(["PDF", "PNG", "JSX", "JSON"] as const).map((fmt) => (
          <button
            key={fmt}
            type="button"
            onClick={() => {
              playSound("ink-click", 0.2);
              setFormat(fmt);
            }}
            className={cn(
              "folio-focus py-2 folio-font-mono text-xs font-bold border rounded-[var(--folio-radius-sm)] cursor-pointer",
              format === fmt
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
            )}
          >
            {fmt}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <span className="folio-font-mono text-[10px] uppercase text-[var(--folio-muted)]">
            Paper Trim &amp; Stock
          </span>
          <select
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
            className="folio-focus w-full h-9 px-2.5 bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)]"
          >
            <option>A4 · 140gsm Cotton</option>
            <option>A5 · Midori Cream 80gsm</option>
            <option>Broadsheet · Newsprint 90gsm</option>
            <option>Arch D · Cyanotype 120gsm</option>
          </select>
        </label>

        <label className="space-y-1">
          <span className="folio-font-mono text-[10px] uppercase text-[var(--folio-muted)]">
            Resolution
          </span>
          <select
            value={dpi}
            onChange={(e) => setDpi(Number(e.target.value))}
            className="folio-focus w-full h-9 px-2.5 bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)]"
          >
            <option value={150}>150 DPI (Web Proof)</option>
            <option value={300}>300 DPI (Risograph Master)</option>
            <option value={600}>600 DPI (Archival Plate)</option>
          </select>
        </label>
      </div>

      <label className="flex items-center gap-2 text-xs text-[var(--folio-fg)] cursor-pointer">
        <input
          type="checkbox"
          checked={cropMarks}
          onChange={(e) => setCropMarks(e.target.checked)}
          className="accent-[var(--folio-accent)]"
        />
        <span>Include 3mm bleed &amp; corner registration crop marks</span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--folio-rule)]">
        <span className="folio-font-mono text-[11px] text-[var(--folio-success)]">
          {status ?? `${paper} · ${cropMarks ? "Crop marks ON" : "Trimmed"}`}
        </span>
        <button
          type="button"
          onClick={handleExport}
          className="folio-focus folio-press px-4 py-1.5 text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
        >
          Export {format}
        </button>
      </div>
    </div>
  );
}
