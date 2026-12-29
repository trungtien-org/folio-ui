/**
 * @registry
 * name="questionnaire"
 * type="block"
 * title="Questionnaire"
 * description="Multi-step reader survey and editorial intake slip with step pagination, selectable options, and stamped completion receipt."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface QuestionnaireStep {
  id: string;
  question: string;
  options: string[];
}

export interface QuestionnaireProps {
  title?: string;
  steps?: QuestionnaireStep[];
  onComplete?: (answers: Record<string, string>) => void;
  className?: string;
}

const DEFAULT_STEPS: QuestionnaireStep[] = [
  {
    id: "material",
    question: "Which tactile paper surface feels most natural for your product?",
    options: ["Risograph (140gsm Cotton)", "Broadsheet (Archival Newsprint)", "Notebook (Midori MD Cream)", "Blueprint (Prussian Cyanotype)"],
  },
  {
    id: "cadence",
    question: "How does your team prefer installing UI primitives?",
    options: ["Standalone npm package", "Copy-owned CLI / Registry JSON", "AI Agent via built-in stdio MCP"],
  },
  {
    id: "locale",
    question: "Which typography pairing do you publish in?",
    options: ["Bilingual English + Vietnamese", "English Editorial Serif", "Technical Monospace Documentation"],
  },
];

export function Questionnaire({
  title = "Reader & Colophon Survey",
  steps = DEFAULT_STEPS,
  onComplete,
  className,
}: QuestionnaireProps) {
  const { playSound } = useFolio();
  const [stepIdx, setStepIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const current = steps[stepIdx];
  const pct = Math.round(((stepIdx + (submitted ? 1 : 0)) / steps.length) * 100);

  const choose = (opt: string) => {
    playSound("pencil-tick", 0.25);
    setAnswers((prev) => ({ ...prev, [current.id]: opt }));
  };

  const next = () => {
    if (stepIdx < steps.length - 1) {
      playSound("page-turn", 0.25);
      setStepIdx((i) => i + 1);
    } else {
      playSound("stamp-thud", 0.45);
      setSubmitted(true);
      onComplete?.(answers);
    }
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            READER CARD · STEP {Math.min(stepIdx + 1, steps.length)} / {steps.length}
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">{title}</h3>
        </div>
        <span className="folio-font-mono text-xs text-[var(--folio-muted)] tabular-nums">
          {pct}%
        </span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-[var(--folio-surface-alt)] border border-[var(--folio-rule)] overflow-hidden">
        <div className="h-full bg-[var(--folio-accent)] transition-[transform,box-shadow,border-color,background-color,color]" style={{ width: `${pct}%` }} />
      </div>

      {submitted ? (
        <div className="folio-inset p-4 space-y-3">
          <div className="inline-block folio-animate-stamp folio-font-mono text-[11px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 border-2 border-dashed border-[var(--folio-success)] text-[var(--folio-success)]">
            SURVEY FILED · THANK YOU
          </div>
          <ul className="space-y-1 text-xs text-[var(--folio-fg)]">
            {steps.map((s) => (
              <li key={s.id}>
                <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] uppercase mr-2">
                  {s.id}:
                </span>
                <strong>{answers[s.id] ?? "—"}</strong>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStepIdx(0);
              setAnswers({});
            }}
            className="folio-focus folio-font-mono text-xs text-[var(--folio-accent)] hover:underline cursor-pointer"
          >
            Fill another reader card ↻
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="folio-font-serif text-base font-medium text-[var(--folio-fg)]">
            {current.question}
          </p>
          <div className="space-y-2">
            {current.options.map((opt) => {
              const selected = answers[current.id] === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(opt)}
                  aria-pressed={selected}
                  className={cn(
                    "folio-focus w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs sm:text-sm border rounded-[var(--folio-radius-sm)] transition-colors cursor-pointer",
                    selected
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                      : "bg-[var(--folio-surface-alt)]/50 text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]",
                  )}
                >
                  <span>{opt}</span>
                  <span className="folio-font-mono text-xs">{selected ? "●" : "○"}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--folio-rule)]">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="folio-focus px-3 py-1.5 folio-font-mono text-xs border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] disabled:opacity-35 cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={!answers[current.id]}
              onClick={next}
              className="folio-focus folio-press px-4 py-1.5 folio-font-mono text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] disabled:opacity-40 cursor-pointer"
            >
              {stepIdx === steps.length - 1 ? "Submit Slip ✓" : "Continue →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
