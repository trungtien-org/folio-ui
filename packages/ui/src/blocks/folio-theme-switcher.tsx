/**
 * @registry
 * name="folio-theme-switcher"
 * type="block"
 * title="Folio Theme Switcher"
 * description="Interactive paper-swatch selector for switching all 5 print materials, Light/Dark, Paper Grain, and Sound FX."
 */
import { cn } from "../lib/cn";
import { FOLIO_THEMES, type FolioTheme } from "../lib/types";
import { useFolio } from "../provider/FolioProvider";

export interface FolioThemeSwitcherProps {
  compact?: boolean;
  locale?: "en" | "vi";
  showControls?: boolean;
  className?: string;
}

export function FolioThemeSwitcher({
  compact = false,
  locale = "en",
  showControls = true,
  className,
}: FolioThemeSwitcherProps) {
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    paperGrain,
    setPaperGrain,
    sound,
    setSound,
    playSound,
  } = useFolio();

  const selectMaterial = (next: FolioTheme) => {
    setTheme(next);
    playSound("page-turn", 0.28);
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <div
        role="group"
        aria-label={locale === "vi" ? "Chọn chất liệu giấy" : "Select paper material"}
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[var(--folio-radius)] border border-[var(--folio-border)] bg-[var(--folio-surface-alt)]"
      >
        {FOLIO_THEMES.map((item) => {
          const active = theme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectMaterial(item.id)}
              aria-pressed={active}
              className={cn(
                "folio-focus inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-[var(--folio-radius-sm)] cursor-pointer transition-[transform,box-shadow,border-color,background-color,color]",
                active
                  ? "bg-[var(--folio-surface)] text-[var(--folio-fg)] font-semibold border border-[var(--folio-border)] shadow-xs"
                  : "text-[var(--folio-muted)] hover:text-[var(--folio-fg)] border border-transparent",
              )}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full border border-black/25 shrink-0"
                style={{ backgroundColor: item.swatches[1] }}
              />
              <span>{compact ? item.name : locale === "vi" ? item.nameVi : item.name}</span>
            </button>
          );
        })}
      </div>

      {showControls && (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              toggleMode();
              playSound("ink-click", 0.25);
            }}
            aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="folio-focus folio-font-mono text-xs px-2.5 py-1.5 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] cursor-pointer"
          >
            {mode === "light" ? "☀ Light" : "☾ Dark"}
          </button>

          <button
            type="button"
            onClick={() => setPaperGrain(!paperGrain)}
            aria-pressed={paperGrain}
            className={cn(
              "folio-focus folio-font-mono text-xs px-2.5 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer",
              paperGrain
                ? "border-[var(--folio-border)] bg-[var(--folio-surface)] text-[var(--folio-fg)]"
                : "border-[var(--folio-rule)] bg-transparent text-[var(--folio-muted)]",
            )}
          >
            {locale === "vi" ? "Hạt giấy" : "Grain"}
          </button>

          <button
            type="button"
            onClick={() => setSound(!sound)}
            aria-pressed={sound}
            className={cn(
              "folio-focus folio-font-mono text-xs px-2.5 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer",
              sound
                ? "border-[var(--folio-border)] bg-[var(--folio-surface)] text-[var(--folio-fg)]"
                : "border-[var(--folio-rule)] bg-transparent text-[var(--folio-muted)]",
            )}
          >
            {sound ? "♪ SFX" : "✕ SFX"}
          </button>
        </div>
      )}
    </div>
  );
}
