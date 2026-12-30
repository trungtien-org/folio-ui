import * as React from "react";
import { useFolio, type FolioTheme } from "@trungtien-org/folio-ui";

export type PrintPlateVariant = "desk" | "type" | "prepress";

export interface EditorialPrintPlateProps {
  /** Selects the editorial plate artwork matching the currently open article. */
  variant?: PrintPlateVariant;
  /** Optional explicit theme override when rendered inside an isolated specimen. */
  themeOverride?: FolioTheme;
  /** Compact mode omits the figcaption for tight IssueCover frames. */
  compact?: boolean;
  /** Plate label rendered cleanly in the figcaption below the plate. */
  plateLabel?: string;
  /** Accessible title for screen readers. */
  ariaLabel?: string;
  className?: string;
}

/**
 * Original two-color editorial print illustrations for Issue 07 articles:
 * - "desk": Open bound folio book, botanical ginkgo branch, inkwell & halftone sun
 * - "type": Vietnamese serif diacritic anatomy ("Ế") with cap/ascender guides & brass nib
 * - "prepress": Trim sheet with crop marks, 3mm outer bleed hatch, safe-area & ink drum bars
 */
export function EditorialPrintPlate({
  variant = "desk",
  themeOverride,
  compact = false,
  plateLabel = "Plate I · Two-ink overprint",
  ariaLabel = "Original two-color editorial print illustration",
  className = "",
}: EditorialPrintPlateProps) {
  const { theme: ctxTheme, mode } = useFolio();
  const activeTheme = themeOverride ?? ctxTheme;
  const uid = React.useId().replace(/:/g, "");

  const offsetX =
    activeTheme === "risograph" ? 4 : activeTheme === "zine" ? 3 : activeTheme === "notebook" ? 1.5 : 0;
  const offsetY =
    activeTheme === "risograph" ? 3 : activeTheme === "zine" ? 2.5 : activeTheme === "notebook" ? 1 : 0;

  const isBlueprint = activeTheme === "blueprint";
  const isBroadsheet = activeTheme === "broadsheet";
  const isZine = activeTheme === "zine";
  const blendClass = mode === "dark" ? "mix-blend-screen" : "mix-blend-multiply";

  const inkA = "var(--folio-accent)";
  const inkB =
    activeTheme === "risograph" || activeTheme === "notebook"
      ? "var(--folio-accent-2)"
      : "var(--folio-fg)";
  const inkC = "var(--folio-accent-3)";

  return (
    <figure className={`m-0 min-w-0 ${className}`} data-folio-plate-variant={variant}>
      <div
        className={`relative overflow-hidden border border-[var(--folio-rule)] bg-[var(--folio-surface)] ${
          isBroadsheet || isBlueprint ? "rounded-none" : "rounded-[var(--folio-radius-sm)]"
        }`}
      >
        <svg
          viewBox="8 6 704 282"
          role="img"
          aria-label={ariaLabel}
          className="block w-full h-auto select-none"
        >
          <defs>
            <pattern
              id={`ht-a-${uid}`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(22)"
            >
              <circle cx="2.2" cy="2.2" r="1.45" fill={inkA} fillOpacity="0.46" />
            </pattern>

            <pattern
              id={`hatch-b-${uid}`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-38)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke={inkB}
                strokeWidth="1.05"
                strokeOpacity="0.34"
              />
            </pattern>

            <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              {isBlueprint ? (
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke={inkB}
                  strokeWidth="0.6"
                  strokeOpacity="0.22"
                />
              ) : (
                <circle cx="12" cy="12" r="0.7" fill={inkB} fillOpacity="0.16" />
              )}
            </pattern>

            <clipPath id={`plate-clip-${uid}`}>
              <rect x="18" y="14" width="684" height="266" rx={isBroadsheet || isBlueprint ? 0 : 2} />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="720" height="296" fill="var(--folio-surface)" />

          <rect
            x="18"
            y="14"
            width="684"
            height="266"
            fill={`url(#grid-${uid})`}
            opacity={isBlueprint ? 0.95 : activeTheme === "notebook" ? 0.85 : 0.4}
          />

          <rect
            x="18"
            y="14"
            width="684"
            height="266"
            fill="none"
            stroke={inkB}
            strokeWidth={isZine ? 1.8 : 1}
            strokeOpacity={isZine ? 0.88 : 0.42}
          />

          <g clipPath={`url(#plate-clip-${uid})`}>
            {variant === "desk" && (
              <>
                <g className={blendClass} transform={`translate(${offsetX}, ${offsetY})`}>
                  <circle cx="516" cy="112" r="78" fill={`url(#ht-a-${uid})`} />
                  <circle
                    cx="516"
                    cy="112"
                    r="54"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.24 : 0.16}
                  />
                  <path
                    d="M 490 64 A 50 50 0 0 1 558 128 A 42 42 0 0 0 490 64 Z"
                    fill={inkC}
                    fillOpacity={mode === "dark" ? 0.34 : 0.44}
                  />
                  <rect
                    x="18"
                    y="214"
                    width="684"
                    height="66"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.08 : 0.06}
                  />
                  <rect
                    x="104"
                    y="108"
                    width="44"
                    height="48"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.88 : 0.92}
                  />
                  <rect x="304" y="102" width="114" height="58" fill={`url(#ht-a-${uid})`} />
                  <circle
                    cx="364"
                    cy="131"
                    r="18"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.56 : 0.45}
                  />
                  <path
                    d="M 556 174 C 532 146, 528 106, 550 82 C 574 104, 582 142, 556 174 Z"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.42 : 0.28}
                  />
                  <path
                    d="M 526 196 C 488 182, 466 154, 474 124 C 504 132, 530 160, 526 196 Z"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.38 : 0.24}
                  />
                  <path
                    d="M 584 206 C 606 172, 638 156, 662 168 C 652 198, 618 214, 584 206 Z"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.4 : 0.26}
                  />
                  <circle
                    cx="606"
                    cy="112"
                    r="10.5"
                    fill={inkA}
                    fillOpacity={mode === "dark" ? 0.72 : 0.62}
                  />
                </g>

                <g className={blendClass}>
                  <line x1="18" y1="214" x2="702" y2="214" stroke={inkB} strokeWidth="1.25" />
                  <line x1="18" y1="220" x2="702" y2="220" stroke={inkB} strokeWidth="0.6" strokeOpacity="0.45" />
                  <polygon points="68,236 458,236 480,252 84,252" fill={`url(#hatch-b-${uid})`} />
                  <path
                    d="M 68 74 L 264 74 C 271 74, 277 79, 280 86 C 283 79, 289 74, 296 74 L 460 74 L 468 238 L 294 238 C 287 238, 282 242, 280 246 C 278 242, 273 238, 266 238 L 60 238 Z"
                    fill="var(--folio-surface)"
                    stroke={inkB}
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 70 230 L 266 230 C 273 230, 278 234, 280 238 C 282 234, 287 230, 294 230 L 458 230"
                    fill="none"
                    stroke={inkB}
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 74 224 L 266 224 C 273 224, 278 228, 280 232 C 282 228, 287 224, 294 224 L 454 224"
                    fill="none"
                    stroke={inkB}
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                  <line x1="280" y1="84" x2="280" y2="244" stroke={inkB} strokeWidth="1.6" />
                  <line x1="100" y1="92" x2="252" y2="92" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.65" />
                  <text x="100" y="87" fill={inkB} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
                    04 · FOLIO REVIEW
                  </text>
                  <rect x="104" y="108" width="44" height="48" fill="none" stroke={inkB} strokeWidth="1.25" />
                  <g stroke={inkB} strokeLinecap="round" strokeWidth="1.6" strokeOpacity="0.78">
                    <line x1="158" y1="114" x2="250" y2="114" />
                    <line x1="158" y1="124" x2="246" y2="124" />
                    <line x1="158" y1="134" x2="250" y2="134" />
                    <line x1="158" y1="144" x2="240" y2="144" />
                    <line x1="158" y1="154" x2="248" y2="154" />
                  </g>
                  <g stroke={inkB} strokeLinecap="round" strokeWidth="1.5" strokeOpacity="0.64">
                    <line x1="104" y1="170" x2="250" y2="170" />
                    <line x1="104" y1="180" x2="244" y2="180" />
                    <line x1="104" y1="190" x2="250" y2="190" />
                    <line x1="104" y1="200" x2="234" y2="200" />
                    <line x1="104" y1="210" x2="192" y2="210" strokeOpacity="0.45" />
                  </g>
                  <line x1="304" y1="92" x2="426" y2="92" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.65" />
                  <text x="426" y="87" textAnchor="end" fill={inkB} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
                    NO. 07 · 05
                  </text>
                  <rect x="304" y="102" width="114" height="58" fill="none" stroke={inkB} strokeWidth="1.3" />
                  <path d="M 316 148 L 348 116 L 374 142 L 390 126 L 408 148 Z" fill="none" stroke={inkB} strokeWidth="1.4" strokeLinejoin="round" />
                  <line x1="304" y1="172" x2="394" y2="172" stroke={inkB} strokeWidth="1.6" strokeOpacity="0.82" />
                  <line x1="304" y1="182" x2="418" y2="182" stroke={inkB} strokeWidth="1.4" strokeOpacity="0.6" />
                  <line x1="304" y1="192" x2="382" y2="192" stroke={inkB} strokeWidth="1.4" strokeOpacity="0.55" />
                  <line x1="304" y1="204" x2="346" y2="204" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="304" y1="212" x2="404" y2="212" stroke={inkB} strokeWidth="1.1" strokeOpacity="0.45" />

                  <path d="M 534 242 C 540 192, 562 142, 604 88" fill="none" stroke={inkB} strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M 552 184 C 534 162, 514 150, 492 142" fill="none" stroke={inkB} strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 568 148 C 584 132, 602 120, 620 116" fill="none" stroke={inkB} strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M 544 214 C 570 202, 598 192, 634 182" fill="none" stroke={inkB} strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 556 174 C 532 146, 528 106, 550 82 C 574 104, 582 142, 556 174 Z" fill="none" stroke={inkB} strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M 555 170 C 552 142, 550 114, 550 88" fill="none" stroke={inkB} strokeWidth="1" />
                  <path d="M 526 196 C 488 182, 466 154, 474 124 C 504 132, 530 160, 526 196 Z" fill="none" stroke={inkB} strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M 522 192 C 506 168, 490 148, 478 130" fill="none" stroke={inkB} strokeWidth="1" />
                  <path d="M 584 206 C 606 172, 638 156, 662 168 C 652 198, 618 214, 584 206 Z" fill="none" stroke={inkB} strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M 588 204 C 614 190, 636 178, 656 172" fill="none" stroke={inkB} strokeWidth="1" />
                  <circle cx="606" cy="112" r="10.5" fill="none" stroke={inkB} strokeWidth="1.6" />
                  <circle cx="606" cy="112" r="3.2" fill={inkB} />

                  <path d="M 544 266 L 594 266 L 588 236 L 550 236 Z" fill="var(--folio-surface)" stroke={inkB} strokeWidth="1.8" strokeLinejoin="round" />
                  <rect x="558" y="224" width="22" height="12" fill="var(--folio-surface)" stroke={inkB} strokeWidth="1.6" />
                  <rect x="554" y="245" width="30" height="13" fill={`url(#hatch-b-${uid})`} stroke={inkB} strokeWidth="0.9" />

                  <g transform="translate(152, 260) rotate(-2)">
                    <path d="M 0 5.5 L 18 0 L 18 11 Z" fill="var(--folio-surface)" stroke={inkB} strokeWidth="1.5" strokeLinejoin="round" />
                    <line x1="2" y1="5.5" x2="12" y2="5.5" stroke={inkB} strokeWidth="1" />
                    <circle cx="12" cy="5.5" r="1.4" fill={inkB} />
                    <rect x="18" y="1.2" width="154" height="8.6" rx="2" fill="var(--folio-surface)" stroke={inkB} strokeWidth="1.6" />
                    <line x1="42" y1="1.2" x2="42" y2="9.8" stroke={inkB} strokeWidth="1.4" />
                    <line x1="116" y1="4.2" x2="162" y2="4.2" stroke={inkA} strokeWidth="1.8" />
                  </g>
                </g>

                <text
                  x={126 + offsetX}
                  y={144 + offsetY}
                  textAnchor="middle"
                  fill="var(--folio-accent-fg)"
                  fontSize="32"
                  fontWeight="700"
                  fontFamily="Fraunces, Newsreader, Georgia, serif"
                >
                  F
                </text>
              </>
            )}

            {variant === "type" && (
              <>
                {/* Two-color Vietnamese Typography Specimen Plate ("Ế" Diacritic Anatomy) */}
                <g className={blendClass} transform={`translate(${offsetX}, ${offsetY})`}>
                  <circle cx="235" cy="146" r="96" fill={`url(#ht-a-${uid})`} />
                  <rect x="160" y="54" width="152" height="44" fill={inkA} fillOpacity={mode === "dark" ? 0.24 : 0.16} />
                  <rect x="380" y="102" width="268" height="126" fill={inkA} fillOpacity={mode === "dark" ? 0.1 : 0.07} />
                  <circle cx="590" cy="96" r="36" fill={inkC} fillOpacity={mode === "dark" ? 0.32 : 0.38} />
                </g>

                <g className={blendClass}>
                  {/* Horizontal typographic anatomy metrics */}
                  <line x1="56" y1="54" x2="664" y2="54" stroke={inkA} strokeWidth="1" strokeDasharray="4 3" />
                  <line x1="56" y1="98" x2="664" y2="98" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="56" y1="228" x2="664" y2="228" stroke={inkB} strokeWidth="1.5" />
                  <line x1="56" y1="252" x2="664" y2="252" stroke={inkB} strokeWidth="0.8" strokeOpacity="0.4" />

                  <text x="64" y="48" fill={inkA} fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.1">
                    DIACRITIC ZONE · +28%
                  </text>
                  <text x="64" y="92" fill={inkB} fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.1">
                    CAP HEIGHT
                  </text>
                  <text x="64" y="244" fill={inkB} fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.1">
                    BASELINE · 64CH · 1.80
                  </text>

                  {/* Right specimen panel showing stacked Vietnamese diacritic pairs */}
                  <rect x="380" y="102" width="268" height="126" fill="none" stroke={inkB} strokeWidth="1.5" />
                  <line x1="380" y1="144" x2="648" y2="144" stroke={inkB} strokeWidth="0.8" strokeOpacity="0.45" />
                  <line x1="380" y1="186" x2="648" y2="186" stroke={inkB} strokeWidth="0.8" strokeOpacity="0.45" />

                  <text x="398" y="132" fill={inkB} fontSize="22" fontWeight="600" fontFamily="Newsreader, Source Serif 4, Georgia, serif">
                    ế · ắ · ộ · ử · ỡ
                  </text>
                  <text x="398" y="172" fill={inkB} fontSize="15" fontFamily="Source Serif 4, Georgia, serif">
                    Tiếng Việt trên thớ giấy ấm
                  </text>
                  <text x="398" y="212" fill={inkB} fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    SOURCE SERIF 4 · BE VIETNAM PRO
                  </text>
                </g>

                {/* Crisp unblended monumental Vietnamese "Ế" specimen glyph */}
                <text
                  x="234"
                  y="224"
                  textAnchor="middle"
                  fill={inkB}
                  fontSize="162"
                  fontWeight="700"
                  fontFamily="Fraunces, Newsreader, Georgia, serif"
                >
                  Ế
                </text>
              </>
            )}

            {variant === "prepress" && (
              <>
                {/* Two-color Prepress Imposition & Bleed Geometry Plate */}
                <g className={blendClass} transform={`translate(${offsetX}, ${offsetY})`}>
                  {/* Outer 6mm bleed hatched zone */}
                  <rect x="124" y="40" width="276" height="216" fill={`url(#ht-a-${uid})`} />
                  {/* Spot ink calibration discs on right */}
                  <circle cx="526" cy="108" r="36" fill={inkA} fillOpacity={mode === "dark" ? 0.56 : 0.44} />
                  <circle cx="566" cy="130" r="36" fill={inkC} fillOpacity={mode === "dark" ? 0.42 : 0.5} />
                  <rect x="466" y="200" width="166" height="28" fill={inkA} fillOpacity={mode === "dark" ? 0.25 : 0.2} />
                </g>

                <g className={blendClass}>
                  {/* Outer Bleed Border */}
                  <rect x="124" y="40" width="276" height="216" fill="none" stroke={inkA} strokeWidth="1.2" strokeDasharray="5 4" />
                  {/* Clean Paper Trim Box */}
                  <rect x="148" y="60" width="228" height="176" fill="var(--folio-surface)" stroke={inkB} strokeWidth="1.8" />
                  {/* Inner Safe-Area Guide */}
                  <rect x="172" y="80" width="180" height="136" fill="none" stroke={inkB} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />

                  {/* 4 True Trim Corner Crop Marks */}
                  <g stroke={inkB} strokeWidth="1.5">
                    <line x1="148" y1="28" x2="148" y2="50" />
                    <line x1="112" y1="60" x2="138" y2="60" />
                    <line x1="376" y1="28" x2="376" y2="50" />
                    <line x1="386" y1="60" x2="412" y2="60" />
                    <line x1="148" y1="246" x2="148" y2="268" />
                    <line x1="112" y1="236" x2="138" y2="236" />
                    <line x1="376" y1="246" x2="376" y2="268" />
                    <line x1="386" y1="236" x2="412" y2="236" />
                  </g>

                  {/* Typeset proof lines inside safe area */}
                  <text x="188" y="108" fill={inkA} fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
                    @PAGE · 160 × 222 MM
                  </text>
                  <line x1="188" y1="122" x2="328" y2="122" stroke={inkB} strokeWidth="2.4" />
                  <line x1="188" y1="136" x2="306" y2="136" stroke={inkB} strokeWidth="2.4" />
                  <line x1="188" y1="156" x2="336" y2="156" stroke={inkB} strokeWidth="1.3" strokeOpacity="0.7" />
                  <line x1="188" y1="168" x2="326" y2="168" stroke={inkB} strokeWidth="1.3" strokeOpacity="0.7" />
                  <line x1="188" y1="180" x2="332" y2="180" stroke={inkB} strokeWidth="1.3" strokeOpacity="0.7" />
                  <line x1="188" y1="196" x2="274" y2="196" stroke={inkB} strokeWidth="1.1" strokeOpacity="0.5" />

                  {/* Right Prepress Legend & Ink Control Bar */}
                  <circle cx="546" cy="120" r="36" fill="none" stroke={inkB} strokeWidth="1.5" />
                  <line x1="546" y1="74" x2="546" y2="166" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.65" />
                  <line x1="500" y1="120" x2="592" y2="120" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.65" />

                  <rect x="466" y="200" width="166" height="28" fill="none" stroke={inkB} strokeWidth="1.3" />
                  <line x1="508" y1="200" x2="508" y2="228" stroke={inkB} strokeWidth="1" />
                  <line x1="550" y1="200" x2="550" y2="228" stroke={inkB} strokeWidth="1" />
                  <line x1="592" y1="200" x2="592" y2="228" stroke={inkB} strokeWidth="1" />
                  <rect x="550" y="200" width="42" height="28" fill={`url(#hatch-b-${uid})`} />
                  <text x="466" y="192" fill={inkB} fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
                    BLEED · TRIM · SAFE · B&amp;W
                  </text>
                  <text x="466" y="246" fill={inkB} fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="1">
                    SCOPED CSS @PAGE PROOF
                  </text>
                </g>
              </>
            )}

            {/* Editorial Registration Crosshairs in Plate Corners */}
            <g stroke={inkB} strokeWidth="0.85" strokeOpacity="0.6">
              <circle cx="36" cy="32" r="4.5" fill="none" />
              <line x1="29" y1="32" x2="43" y2="32" />
              <line x1="36" y1="25" x2="36" y2="39" />

              <circle cx="684" cy="32" r="4.5" fill="none" />
              <line x1="677" y1="32" x2="691" y2="32" />
              <line x1="684" y1="25" x2="684" y2="39" />

              <circle cx="36" cy="262" r="4.5" fill="none" />
              <line x1="29" y1="262" x2="43" y2="262" />
              <line x1="36" y1="255" x2="36" y2="269" />

              <circle cx="684" cy="262" r="4.5" fill="none" />
              <line x1="677" y1="262" x2="691" y2="262" />
              <line x1="684" y1="255" x2="684" y2="269" />
            </g>
          </g>
        </svg>
      </div>

      {!compact && (
        <figcaption className="mt-2 pb-1 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--folio-muted)]">
          <span className="folio-font-serif italic">{plateLabel}</span>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.08em]">
            {activeTheme} · {mode}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
