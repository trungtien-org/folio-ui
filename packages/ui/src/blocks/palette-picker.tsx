/**
 * @registry
 * name="palette-picker"
 * type="block"
 * title="Palette Picker"
 * description="Risograph soy-ink swatch book & paper stock picker with live duotone multiply overprint preview and CSS token copy."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface SoyInkSwatch {
  id: string;
  name: string;
  pms: string;
  hex: string;
}

export interface PalettePickerProps {
  swatches?: SoyInkSwatch[];
  onSelectPair?: (primary: SoyInkSwatch, secondary: SoyInkSwatch) => void;
  className?: string;
}

const DEFAULT_SWATCHES: SoyInkSwatch[] = [
  { id: "pink", name: "Fluorescent Pink", pms: "RISO 806", hex: "#FF48B0" },
  { id: "blue", name: "Medium Blue", pms: "RISO 286", hex: "#3255A4" },
  { id: "sunflower", name: "Sunflower", pms: "RISO 1235", hex: "#FFB511" },
  { id: "vermilion", name: "Bright Red", pms: "RISO 185", hex: "#F15060" },
  { id: "teal", name: "Teal", pms: "RISO 321", hex: "#00838A" },
  { id: "hunter", name: "Hunter Green", pms: "RISO 342", hex: "#407060" },
];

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

export function PalettePicker({
  swatches = DEFAULT_SWATCHES,
  onSelectPair,
  className,
}: PalettePickerProps) {
  const { playSound } = useFolio();
  const [drumA, setDrumA] = React.useState(swatches[0]);
  const [drumB, setDrumB] = React.useState(swatches[1]);
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqIdRef = React.useRef(0);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const cssTokens = `--folio-accent: ${drumA.hex};\n--folio-accent-2: ${drumB.hex};`;

  const pickA = (s: SoyInkSwatch) => {
    playSound("pencil-tick", 0.2);
    setDrumA(s);
    onSelectPair?.(s, drumB);
  };

  const pickB = (s: SoyInkSwatch) => {
    playSound("pencil-tick", 0.2);
    setDrumB(s);
    onSelectPair?.(drumA, s);
  };

  const copyCss = async () => {
    const reqId = ++reqIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(cssTokens);
        ok = true;
      } catch {
        ok = fallbackCopy(cssTokens);
      }
    } else {
      ok = fallbackCopy(cssTokens);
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
    }, 2200);
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--folio-rule)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            SOY INK SWATCH BOOK
          </span>
          <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
            Risograph Duotone Palette Picker
          </h3>
        </div>
        <button
          type="button"
          onClick={copyCss}
          className={cn(
            "folio-focus folio-press px-2.5 py-1 folio-font-mono text-[11px] font-semibold border rounded-[var(--folio-radius-sm)] cursor-pointer",
            copyStatus === "error"
              ? "border-[var(--folio-danger)] bg-[var(--folio-danger)] text-white"
              : "border-[var(--folio-border)] bg-[var(--folio-surface-alt)] hover:text-[var(--folio-accent)]",
          )}
        >
          {copyStatus === "copied"
            ? "✓ Copied CSS"
            : copyStatus === "error"
              ? "Copy failed"
              : "Copy Tokens"}
        </button>
      </div>

      {copyStatus === "error" && (
        <div role="status" className="folio-well p-2.5 space-y-1 text-xs">
          <div className="folio-font-mono text-[11px] text-[var(--folio-danger)]">
            Clipboard unavailable — copy CSS tokens manually:
          </div>
          <pre className="m-0 folio-font-mono text-[11px] select-all text-[var(--folio-fg)]">
            {cssTokens}
          </pre>
        </div>
      )}

      {/* Live Multiply Overprint Preview */}
      <div className="folio-inset p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="relative h-16 w-28 shrink-0">
          <span
            className="absolute left-0 top-1 h-14 w-14 rounded-full folio-overprint"
            style={{ backgroundColor: drumA.hex }}
          />
          <span
            className="absolute left-9 top-1 h-14 w-14 rounded-full folio-overprint"
            style={{ backgroundColor: drumB.hex }}
          />
        </div>
        <div className="flex-1 min-w-[180px] space-y-1 folio-font-mono text-xs">
          <div>
            <span className="text-[var(--folio-muted)]">DRUM A:</span>{" "}
            <strong className="text-[var(--folio-fg)]">{drumA.name}</strong> ({drumA.hex})
          </div>
          <div>
            <span className="text-[var(--folio-muted)]">DRUM B:</span>{" "}
            <strong className="text-[var(--folio-fg)]">{drumB.name}</strong> ({drumB.hex})
          </div>
          <div className="text-[11px] text-[var(--folio-muted)]">
            Overprint blend: mix-blend-mode: var(--folio-overprint-blend)
          </div>
        </div>
      </div>

      {/* Swatch Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: "Drum A (Primary Spot)", current: drumA, onPick: pickA },
          { label: "Drum B (Overprint Spot)", current: drumB, onPick: pickB },
        ].map((group) => (
          <div key={group.label} className="space-y-1.5">
            <div className="folio-font-mono text-[11px] uppercase text-[var(--folio-muted)]">
              {group.label}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {swatches.map((s) => {
                const active = s.id === group.current.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => group.onPick(s)}
                    className={cn(
                      "folio-focus p-1.5 border rounded-[var(--folio-radius-sm)] text-left cursor-pointer",
                      active
                        ? "border-2 border-[var(--folio-border)] bg-[var(--folio-surface-alt)]"
                        : "border-[var(--folio-rule)] bg-[var(--folio-surface)]",
                    )}
                  >
                    <span
                      className="block h-5 w-full rounded-[2px] border border-black/15 mb-1"
                      style={{ backgroundColor: s.hex }}
                    />
                    <span className="block folio-font-mono text-[11px] text-[var(--folio-fg)] truncate">
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
