/**
 * @registry
 * name="control-center"
 * type="block"
 * title="Control Center"
 * description="Tactile press control panel wired to live FolioProvider state for switching materials, mode, grain, ink bleed, audio, and motion."
 */
import { cn } from "../lib/cn";
import { FOLIO_THEMES } from "../lib/types";
import { useFolio } from "../provider/FolioProvider";

export interface ControlCenterProps {
  className?: string;
}

export function ControlCenter({ className }: ControlCenterProps) {
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    paperGrain,
    setPaperGrain,
    inkBleed,
    setInkBleed,
    sound,
    setSound,
    reducedMotion,
    setReducedMotion,
    playSound,
  } = useFolio();

  const toggles = [
    {
      id: "grain",
      label: "Paper Grain Tile",
      hint: "180×180 SVG fractalNoise",
      checked: paperGrain,
      onToggle: () => setPaperGrain(!paperGrain),
    },
    {
      id: "bleed",
      label: "Soy Ink Bleed",
      hint: "Subtle letterpress edge soften",
      checked: inkBleed,
      onToggle: () => setInkBleed(!inkBleed),
    },
    {
      id: "sound",
      label: "Tactile Audio FX",
      hint: "Page turn, stamp & tear synth",
      checked: sound,
      onToggle: () => setSound(!sound),
    },
    {
      id: "motion",
      label: "Reduced Motion",
      hint: "Disable mechanical transitions",
      checked: reducedMotion,
      onToggle: () => setReducedMotion(!reducedMotion),
    },
  ];

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            LIVE PRESS CONTROLS
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Material &amp; Tactile Control Center
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            playSound("page-turn", 0.25);
            toggleMode();
          }}
          className="folio-focus folio-press px-3 py-1.5 folio-font-mono text-xs font-semibold border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] cursor-pointer"
        >
          Mode: {mode === "light" ? "☀ Light Paper" : "☾ Dark Ink"}
        </button>
      </div>

      {/* 5 Materials Matrix */}
      <div className="space-y-2">
        <div className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
          Paper Stock Material
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {FOLIO_THEMES.map((mat) => {
            const active = mat.id === theme;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => {
                  playSound("page-turn", 0.25);
                  setTheme(mat.id);
                }}
                aria-pressed={active}
                className={cn(
                  "folio-focus p-2.5 text-left border rounded-[var(--folio-radius-sm)] transition-colors cursor-pointer space-y-1.5",
                  active
                    ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                    : "bg-[var(--folio-surface-alt)]/60 text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]",
                )}
              >
                <div className="flex gap-1">
                  {mat.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-2.5 w-2.5 rounded-full border border-black/25"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <div className="folio-font-mono text-[11px] truncate">{mat.name}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile Switches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {toggles.map((t) => (
          <button
            key={t.id}
            type="button"
            role="switch"
            aria-checked={t.checked}
            onClick={() => {
              playSound("ink-click", 0.22);
              t.onToggle();
            }}
            className="folio-focus flex items-center justify-between gap-3 p-3 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)]/45 hover:border-[var(--folio-border)] text-left cursor-pointer"
          >
            <div>
              <div className="text-xs font-semibold text-[var(--folio-fg)]">{t.label}</div>
              <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">{t.hint}</div>
            </div>
            <span
              className={cn(
                "inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-[var(--folio-border)] px-0.5 transition-colors",
                t.checked ? "bg-[var(--folio-accent)] justify-end" : "bg-[var(--folio-surface)] justify-start",
              )}
            >
              <span className="h-3.5 w-3.5 rounded-full bg-[var(--folio-surface)] border border-black/20" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
