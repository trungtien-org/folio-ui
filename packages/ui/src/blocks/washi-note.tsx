/**
 * @registry
 * name="washi-note"
 * type="block"
 * title="Washi Note"
 * description="Tactile stationery note pinned with translucent patterned Japanese washi tape strips."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface WashiNoteProps extends React.HTMLAttributes<HTMLDivElement> {
  tapePattern?: "stripes" | "dots" | "solid";
  tapeColor?: "accent" | "ink2" | "ink3";
  tilt?: "none" | "left" | "right";
  label?: string;
}

export function WashiNote({
  tapePattern = "stripes",
  tapeColor = "accent",
  tilt = "left",
  label,
  className,
  children,
  ...props
}: WashiNoteProps) {
  const tapeTone =
    tapeColor === "ink2"
      ? "rgba(43, 78, 162, 0.34)"
      : tapeColor === "ink3"
        ? "rgba(224, 155, 11, 0.38)"
        : "rgba(216, 36, 130, 0.32)";

  const patternStyle: React.CSSProperties =
    tapePattern === "stripes"
      ? {
          backgroundImage: `repeating-linear-gradient(45deg, ${tapeTone} 0 6px, rgba(255,255,255,0.22) 6px 12px)`,
        }
      : tapePattern === "dots"
        ? {
            backgroundColor: tapeTone,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.48) 1.5px, transparent 1.5px)",
            backgroundSize: "8px 8px",
          }
        : { backgroundColor: tapeTone };

  return (
    <div
      className={cn(
        "relative pt-3",
        tilt === "left" && "sm:-rotate-[0.8deg]",
        tilt === "right" && "sm:rotate-[0.8deg]",
        className,
      )}
      {...props}
    >
      {/* Translucent Washi Tape Strip */}
      <div
        aria-hidden="true"
        style={patternStyle}
        className="absolute top-0 left-1/2 -translate-x-1/2 -rotate-2 h-6 w-24 backdrop-blur-[1px] border-x border-dashed border-black/15 shadow-xs z-10 pointer-events-none"
      />
      <div className="folio-sheet p-4 pt-5 text-sm leading-relaxed">
        {label && (
          <div className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-muted)] mb-1.5">
            {label}
          </div>
        )}
        <div className="text-[var(--folio-fg)]">{children}</div>
      </div>
    </div>
  );
}
