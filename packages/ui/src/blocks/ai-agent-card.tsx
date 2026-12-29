/**
 * @registry
 * name="ai-agent-card"
 * type="block"
 * title="AI Agent Card"
 * description="Editorial AI assistant desk card displaying live researching/citing/drafting status, verified source citations, and press controls."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export type EditorialAgentState = "researching" | "citing" | "drafting" | "ready";

export interface AiAgentCardProps {
  name?: string;
  role?: string;
  initialState?: EditorialAgentState;
  task?: string;
  citations?: string[];
  tokensUsed?: number;
  className?: string;
}

const STATE_META: Record<
  EditorialAgentState,
  { label: string; progress: number; tone: string }
> = {
  researching: {
    label: "RESEARCHING ARCHIVE",
    progress: 34,
    tone: "text-[var(--folio-accent-2)] border-[var(--folio-accent-2)]",
  },
  citing: {
    label: "VERIFYING CITATIONS",
    progress: 68,
    tone: "text-[var(--folio-warning)] border-[var(--folio-warning)]",
  },
  drafting: {
    label: "TYPESETTING DRAFT",
    progress: 86,
    tone: "text-[var(--folio-accent)] border-[var(--folio-accent)]",
  },
  ready: {
    label: "PROOF READY",
    progress: 100,
    tone: "text-[var(--folio-success)] border-[var(--folio-success)]",
  },
};

const ORDER: EditorialAgentState[] = ["researching", "citing", "drafting", "ready"];

export function AiAgentCard({
  name = "Scribe-04 Editorial Desk",
  role = "Bilingual Fact-Checker & Margin Note Drafter",
  initialState = "citing",
  task = "Cross-checking 1920s Saigon letterpress archives and generating Tufte margin annotations.",
  citations = ["BnF-1924-p42", "Tufte-Envisioning-1990", "Midori-PaperSpec-80gsm"],
  tokensUsed = 3420,
  className,
}: AiAgentCardProps) {
  const { playSound } = useFolio();
  const [state, setState] = React.useState<EditorialAgentState>(initialState);
  const meta = STATE_META[state];

  const advance = () => {
    const idx = ORDER.indexOf(state);
    const next = ORDER[(idx + 1) % ORDER.length];
    playSound(next === "ready" ? "stamp-thud" : "pencil-tick", 0.3);
    setState(next);
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <div className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
            EDITORIAL AI DESK
          </div>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">{name}</h3>
          <p className="text-xs text-[var(--folio-muted)]">{role}</p>
        </div>

        <span
          className={cn(
            "folio-font-mono text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)]",
            meta.tone,
          )}
        >
          ● {meta.label}
        </span>
      </div>

      <p className="folio-font-serif text-sm leading-relaxed text-[var(--folio-fg)]">{task}</p>

      {/* Progress Hairline */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between folio-font-mono text-[11px] text-[var(--folio-muted)]">
          <span>DESK PROGRESS</span>
          <span className="tabular-nums font-semibold text-[var(--folio-fg)]">
            {meta.progress}% · {tokensUsed.toLocaleString("en-US")} tokens
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)] overflow-hidden">
          <div
            className="h-full bg-[var(--folio-accent)] transition-[transform,box-shadow,border-color,background-color,color] duration-300"
            style={{ width: `${meta.progress}%` }}
          />
        </div>
      </div>

      {/* Citation Slips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="folio-font-mono text-[11px] uppercase text-[var(--folio-muted)] mr-1">
          Sources:
        </span>
        {citations.map((cite) => (
          <span
            key={cite}
            className="px-2 py-0.5 rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] text-[var(--folio-fg)]"
          >
            [{cite}]
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[var(--folio-rule)]">
        <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
          Model: Editorial-Pro · Grounded Mode
        </span>
        <button
          type="button"
          onClick={advance}
          className="folio-focus folio-press px-3 py-1.5 text-xs folio-font-mono font-semibold bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] hover:bg-[var(--folio-accent)] hover:text-[var(--folio-accent-fg)] cursor-pointer"
        >
          {state === "ready" ? "Restart Cycle ↻" : "Advance Desk Step →"}
        </button>
      </div>
    </div>
  );
}
