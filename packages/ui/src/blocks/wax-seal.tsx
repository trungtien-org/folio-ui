/**
 * @registry
 * name="wax-seal"
 * type="block"
 * title="Wax Seal"
 * description="Embossed scalloped wax seal medallion with monogram, pigment variants, and press-to-seal SFX."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export type WaxPigment = "vermilion" | "burgundy" | "forest" | "prussian" | "ochre";

const WAX_COLORS: Record<WaxPigment, { outer: string; inner: string; rim: string; ink: string }> = {
  vermilion: { outer: "#b52822", inner: "#961e1a", rim: "#e05a4d", ink: "#fce8dc" },
  burgundy: { outer: "#7a1d32", inner: "#5e1425", rim: "#b54961", ink: "#f7dce2" },
  forest: { outer: "#265442", inner: "#1b3f31", rim: "#4d8770", ink: "#def0e7" },
  prussian: { outer: "#153d63", inner: "#0e2b47", rim: "#4377a6", ink: "#ddecf8" },
  ochre: { outer: "#a87216", inner: "#875a0e", rim: "#d9a443", ink: "#fdf2d8" },
};

export interface WaxSealProps {
  monogram?: string;
  subtitle?: string;
  pigment?: WaxPigment;
  size?: number;
  interactive?: boolean;
  onSeal?: () => void;
  className?: string;
}

export function WaxSeal({
  monogram = "F",
  subtitle = "FOLIO PRESS",
  pigment = "vermilion",
  size = 84,
  interactive = true,
  onSeal,
  className,
}: WaxSealProps) {
  const { playSound } = useFolio();
  const [pulse, setPulse] = React.useState(0);
  const colors = WAX_COLORS[pigment];

  const handleClick = () => {
    if (!interactive) return;
    playSound("wax-seal", 0.4);
    setPulse((p) => p + 1);
    onSeal?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!interactive}
      aria-label={`Wax seal ${monogram} ${subtitle}`}
      className={cn(
        "folio-focus inline-flex items-center justify-center rounded-full bg-transparent border-0 p-0 transition-transform",
        interactive && "cursor-pointer hover:scale-105 active:scale-95",
        className,
      )}
    >
      <svg
        key={pulse}
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={cn("drop-shadow-[0_4px_8px_rgba(0,0,0,0.28)]", pulse > 0 && "folio-animate-stamp")}
      >
        {/* Organic scalloped molten wax perimeter */}
        <path
          d="M50 4 C57 4 61 9 68 10 C75 11 81 10 85 15 C89 20 88 27 91 33 C94 39 97 45 96 52 C95 59 90 64 89 71 C88 78 86 84 80 88 C74 92 67 90 61 93 C55 96 47 97 41 94 C35 91 29 92 23 88 C17 84 15 77 12 71 C9 65 4 60 5 52 C6 44 10 39 11 32 C12 25 12 18 18 14 C24 10 31 12 37 9 C43 6 45 4 50 4 Z"
          fill={colors.outer}
        />
        {/* Raised specular rim */}
        <circle cx="50" cy="50" r="35" fill="none" stroke={colors.rim} strokeWidth="2.5" opacity="0.65" />
        {/* Recessed stamp impression */}
        <circle cx="50" cy="50" r="31" fill={colors.inner} stroke={colors.rim} strokeWidth="1" opacity="0.95" />
        <circle cx="50" cy="50" r="27" fill="none" stroke={colors.ink} strokeWidth="0.7" strokeDasharray="2 2" opacity="0.55" />
        <text
          x="50"
          y="53"
          textAnchor="middle"
          dominantBaseline="central"
          fill={colors.ink}
          fontFamily="Fraunces, Georgia, serif"
          fontWeight="700"
          fontSize="28"
        >
          {monogram.slice(0, 2)}
        </text>
        <text
          x="50"
          y="72"
          textAnchor="middle"
          fill={colors.ink}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="6.2"
          letterSpacing="1.6"
          opacity="0.85"
        >
          {subtitle.slice(0, 14)}
        </text>
      </svg>
    </button>
  );
}
