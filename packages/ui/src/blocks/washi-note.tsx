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
  pinStyle?: "washi" | "paperclip";
  tapePattern?: "stripes" | "dots" | "solid";
  tapeColor?: "accent" | "ink2" | "ink3";
  tilt?: "none" | "left" | "right";
  label?: string;
}

export function WashiNote({
  pinStyle = "washi",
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
            backgroundImage: "radial-gradient(rgba(255,255,255,0.48) 1px, transparent 1px)",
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
      {/* Translucent Washi Tape Strip or Metallic Paperclip */}
      {pinStyle === "paperclip" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 38"
          className="pointer-events-none absolute top-0 right-5 h-8 w-5 text-[var(--folio-muted)] z-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M7 10v16a5 5 0 0 0 10 0V7a4 4 0 0 0-8 0v17a2.5 2.5 0 0 0 5 0V11" />
        </svg>
      ) : (
        <div
          aria-hidden="true"
          style={patternStyle}
          className="absolute top-0 left-1/2 -translate-x-1/2 -rotate-2 h-6 w-24 backdrop-blur-[1px] border-x border-dashed border-[var(--folio-border)]/35 shadow-xs z-10 pointer-events-none"
        />
      )}
      <div className="folio-sheet p-4 pt-5 text-sm leading-relaxed">
        {label && (
          <div className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)] mb-1.5">
            {label}
          </div>
        )}
        <div className="text-[var(--folio-fg)]">{children}</div>
      </div>
    </div>
  );
}
