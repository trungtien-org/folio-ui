/**
 * @registry
 * name="execution-trace"
 * type="block"
 * title="Execution Trace"
 * description="Step-by-step editorial & AI execution ledger with timestamps, token counts, expandable tool transcripts, and pass stamps."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface TraceStep {
  id: string;
  timestamp: string;
  action: string;
  tool: string;
  durationMs: number;
  tokens: number;
  status: "ok" | "running" | "warn";
  detail: string;
}

export interface ExecutionTraceProps {
  runId?: string;
  steps?: TraceStep[];
  className?: string;
}

const DEFAULT_STEPS: TraceStep[] = [
  {
    id: "tr1",
    timestamp: "14:02:11",
    action: "Retrieve style tokens & material guide",
    tool: "folio-mcp/list_themes_and_tokens",
    durationMs: 142,
    tokens: 480,
    status: "ok",
    detail: "Loaded 5 physical materials (risograph, broadsheet, notebook, blueprint, zine) and verified AAA contrast pairs.",
  },
  {
    id: "tr2",
    timestamp: "14:02:13",
    action: "Generate Risograph duotone halftone spec",
    tool: "folio-mcp/generate_risograph_spec",
    durationMs: 218,
    tokens: 620,
    status: "ok",
    detail: "Computed 15° / 75° screen angles with Fluorescent Pink (#FF48B0) × Medium Blue (#3255A4) on 140gsm cotton.",
  },
  {
    id: "tr3",
    timestamp: "14:02:15",
    action: "Verify Vietnamese diacritic line-height",
    tool: "typography-linter",
    durationMs: 96,
    tokens: 310,
    status: "warn",
    detail: "Adjusted body leading from 1.55 to 1.82 so stacked marks (ế, ắ, ộ, ử) never clip against margin rules.",
  },
  {
    id: "tr4",
    timestamp: "14:02:16",
    action: "Emit print-ready TSX & Registry JSON",
    tool: "build-registry",
    durationMs: 310,
    tokens: 890,
    status: "ok",
    detail: "Validated schema compliance and updated /r/registry.json + llms.txt cleanly.",
  },
];

export function ExecutionTrace({
  runId = "TRACE · FOLIO-2026-041",
  steps = DEFAULT_STEPS,
  className,
}: ExecutionTraceProps) {
  const { playSound } = useFolio();
  const [openId, setOpenId] = React.useState<string | null>(steps[0]?.id ?? null);

  const totalTokens = steps.reduce((acc, s) => acc + s.tokens, 0);
  const totalMs = steps.reduce((acc, s) => acc + s.durationMs, 0);

  return (
    <div className={cn("folio-sheet overflow-hidden", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)]">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {runId}
          </span>
          <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
            Editorial Execution Ledger
          </h3>
        </div>
        <div className="folio-font-mono text-[11px] text-[var(--folio-muted)] tabular-nums">
          {steps.length} steps · {totalMs}ms · {totalTokens.toLocaleString("en-US")} tok
        </div>
      </div>

      <div className="divide-y divide-[var(--folio-rule)]">
        {steps.map((step, i) => {
          const isOpen = openId === step.id;
          return (
            <div key={step.id}>
              <button
                type="button"
                onClick={() => {
                  playSound("page-turn", 0.18);
                  setOpenId(isOpen ? null : step.id);
                }}
                aria-expanded={isOpen}
                className="folio-focus w-full flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-left hover:bg-[var(--folio-surface-alt)]/60 cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] tabular-nums">
                    {step.timestamp}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--folio-fg)] truncate">
                    {step.action}
                  </span>
                </div>

                <div className="flex items-center gap-2 folio-font-mono text-[11px] shrink-0">
                  <span className="hidden sm:inline px-1.5 py-0.5 rounded-[2px] bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)] text-[var(--folio-muted)]">
                    {step.tool}
                  </span>
                  <span className="tabular-nums text-[var(--folio-muted)]">{step.durationMs}ms</span>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded-[2px] font-bold uppercase border",
                      step.status === "ok"
                        ? "text-[var(--folio-success)] border-[var(--folio-success)]"
                        : step.status === "warn"
                          ? "text-[var(--folio-warning)] border-[var(--folio-warning)]"
                          : "text-[var(--folio-accent)] border-[var(--folio-accent)]",
                    )}
                  >
                    {step.status}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-3 pt-1 bg-[var(--folio-surface-alt)]/40">
                  <div className="folio-inset p-3 text-xs text-[var(--folio-fg)] space-y-1">
                    <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                      TOOL: {step.tool} · TOKENS: {step.tokens}
                    </div>
                    <p className="leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
