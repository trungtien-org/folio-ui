import * as React from "react";
import { useFolio, type FolioTheme } from "@trungtien-org/folio-ui";

export interface EditorialPrintPlateProps {
  /** Optional explicit theme override when rendered inside an isolated specimen. */
  themeOverride?: FolioTheme;
  /** Compact mode slightly trims outer margin for tight cover frames. */
  compact?: boolean;
  /** Plate label shown in the quiet printmaker colophon corner. */
  plateLabel?: string;
  /** Accessible title for screen readers. */
  ariaLabel?: string;
  className?: string;
}

/**
 * Original two-color editorial print illustration ("The Printmaker's Desk & Botanical Proof").
 * Widescreen 720x310 print plate using active --folio-* ink tokens so overprint layers
 * adapt authentically across Risograph, Broadsheet, Notebook, Blueprint, and Zine.
 */
export function EditorialPrintPlate({
  themeOverride,
  compact = false,
  plateLabel = "PLATE I · 2-INK OVERPRINT",
  ariaLabel = "Original two-color editorial print illustration of an open bound book, botanical branch, inkwell, and halftone sun",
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
    activeTheme === "risograph"
      ? "var(--folio-accent-2)"
      : activeTheme === "notebook"
        ? "var(--folio-accent-2)"
        : "var(--folio-fg)";
  const inkC = "var(--folio-accent-3)";

  return (
    <figure className={`m-0 min-w-0 ${className}`}>
      <div
        className={`relative overflow-hidden border border-[var(--folio-rule)] bg-[var(--folio-surface)] ${
          isBroadsheet || isBlueprint ? "rounded-none" : "rounded-[var(--folio-radius-sm)]"
        }`}
      >
        <svg
          viewBox={compact ? "8 6 704 298" : "0 0 720 310"}
          role="img"
          aria-label={ariaLabel}
          className="block w-full h-auto select-none"
        >
          <defs>
            {/* Fine halftone dot screen for Ink A */}
            <pattern
              id={`ht-a-${uid}`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(22)"
            >
              <circle cx="2.2" cy="2.2" r="1.45" fill={inkA} fillOpacity="0.46" />
            </pattern>

            {/* Diagonal engraving hatch for Ink B shadows */}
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

            {/* Subtle drafting/notebook grid inside plate */}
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
              <rect x="18" y="14" width="684" height="270" rx={isBroadsheet || isBlueprint ? 0 : 2} />
            </clipPath>
          </defs>

          {/* Warm Paper Ground */}
          <rect x="0" y="0" width="720" height="310" fill="var(--folio-surface)" />

          {/* Subtle Paper Grid Texture inside Plate */}
          <rect
            x="18"
            y="14"
            width="684"
            height="270"
            fill={`url(#grid-${uid})`}
            opacity={isBlueprint ? 0.95 : activeTheme === "notebook" ? 0.85 : 0.4}
          />

          {/* Outer Hairline Plate Frame */}
          <rect
            x="18"
            y="14"
            width="684"
            height="270"
            fill="none"
            stroke={inkB}
            strokeWidth={isZine ? 1.8 : 1}
            strokeOpacity={isZine ? 0.88 : 0.42}
          />

          <g clipPath={`url(#plate-clip-${uid})`}>
            {/* ==============================================================
                INK LAYER A (Spot Ink — Halftone Sun, Press Arc & Botanical Blushes)
               ============================================================== */}
            <g className={blendClass} transform={`translate(${offsetX}, ${offsetY})`}>
              {/* Halftone Press Sun / Ink Drum behind horizon */}
              <circle cx="516" cy="112" r="78" fill={`url(#ht-a-${uid})`} />
              <circle
                cx="516"
                cy="112"
                r="54"
                fill={inkA}
                fillOpacity={mode === "dark" ? 0.24 : 0.16}
              />
              {/* Warm third-ink core crescent (Risograph sunflower / gold press accent) */}
              <path
                d="M 490 64 A 50 50 0 0 1 558 128 A 42 42 0 0 0 490 64 Z"
                fill={inkC}
                fillOpacity={mode === "dark" ? 0.34 : 0.44}
              />

              {/* Desk Horizon Band in soft spot tint */}
              <rect
                x="18"
                y="214"
                width="684"
                height="70"
                fill={inkA}
                fillOpacity={mode === "dark" ? 0.08 : 0.06}
              />

              {/* Illuminated Drop-Cap Square on Verso Page */}
              <rect
                x="104"
                y="108"
                width="44"
                height="48"
                fill={inkA}
                fillOpacity={mode === "dark" ? 0.88 : 0.92}
              />

              {/* Spot-ink accent band on Recto Page (mini print plate) */}
              <rect x="304" y="102" width="114" height="58" fill={`url(#ht-a-${uid})`} />
              <circle
                cx="364"
                cy="131"
                r="18"
                fill={inkA}
                fillOpacity={mode === "dark" ? 0.56 : 0.45}
              />

              {/* Botanical Ginkgo / Magnolia Leaf Fills (Spot Ink Overprint) */}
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
              {/* Small budding blossom */}
              <circle
                cx="606"
                cy="112"
                r="10.5"
                fill={inkA}
                fillOpacity={mode === "dark" ? 0.72 : 0.62}
              />
            </g>

            {/* ==============================================================
                INK LAYER B (Structural Key Plate — Open Folio, Lines, Botanical Stems, Pen)
               ============================================================== */}
            <g className={blendClass}>
              {/* Architectural Desk Horizon & Depth Rules */}
              <line x1="18" y1="214" x2="702" y2="214" stroke={inkB} strokeWidth="1.25" />
              <line
                x1="18"
                y1="220"
                x2="702"
                y2="220"
                stroke={inkB}
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />

              {/* Engraving Cast Shadow under Open Book */}
              <polygon points="68,236 458,236 480,252 84,252" fill={`url(#hatch-b-${uid})`} />

              {/* Open Bound Folio — Outer Cover Boards */}
              <path
                d="M 68 74 L 264 74 C 271 74, 277 79, 280 86 C 283 79, 289 74, 296 74 L 460 74 L 468 238 L 294 238 C 287 238, 282 242, 280 246 C 278 242, 273 238, 266 238 L 60 238 Z"
                fill="var(--folio-surface)"
                stroke={inkB}
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Page Block Thickness / Stacked Signatures */}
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

              {/* Center Binding Gutter + Stitching Ticks */}
              <line x1="280" y1="84" x2="280" y2="244" stroke={inkB} strokeWidth="1.6" />
              <line
                x1="272"
                y1="86"
                x2="272"
                y2="224"
                stroke={inkB}
                strokeWidth="0.6"
                strokeOpacity="0.3"
                strokeDasharray="3 4"
              />
              <line
                x1="288"
                y1="86"
                x2="288"
                y2="224"
                stroke={inkB}
                strokeWidth="0.6"
                strokeOpacity="0.3"
                strokeDasharray="3 4"
              />

              {/* VERSO PAGE (Left) — Running Folio Header, Drop Cap Frame, Typeset Lines */}
              <line x1="100" y1="92" x2="252" y2="92" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.65" />
              <text
                x="100"
                y="87"
                fill={inkB}
                fontSize="7.5"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="1.4"
              >
                04 · FOLIO REVIEW
              </text>

              <rect x="104" y="108" width="44" height="48" fill="none" stroke={inkB} strokeWidth="1.25" />

              {/* Typeset Prose Lines beside Drop Cap */}
              <g stroke={inkB} strokeLinecap="round" strokeWidth="1.6" strokeOpacity="0.78">
                <line x1="158" y1="114" x2="250" y2="114" />
                <line x1="158" y1="124" x2="246" y2="124" />
                <line x1="158" y1="134" x2="250" y2="134" />
                <line x1="158" y1="144" x2="240" y2="144" />
                <line x1="158" y1="154" x2="248" y2="154" />
              </g>
              {/* Full-measure prose lines below drop cap */}
              <g stroke={inkB} strokeLinecap="round" strokeWidth="1.5" strokeOpacity="0.64">
                <line x1="104" y1="170" x2="250" y2="170" />
                <line x1="104" y1="180" x2="244" y2="180" />
                <line x1="104" y1="190" x2="250" y2="190" />
                <line x1="104" y1="200" x2="234" y2="200" />
                <line x1="104" y1="210" x2="192" y2="210" strokeOpacity="0.45" />
              </g>

              {/* RECTO PAGE (Right) — Mini Print Plate, Caption & Footnote Rule */}
              <line x1="304" y1="92" x2="426" y2="92" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.65" />
              <text
                x="426"
                y="87"
                textAnchor="end"
                fill={inkB}
                fontSize="7.5"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="1.4"
              >
                NO. 07 · 05
              </text>

              {/* Framed Geometric Plate on Recto */}
              <rect x="304" y="102" width="114" height="58" fill="none" stroke={inkB} strokeWidth="1.3" />
              <path
                d="M 316 148 L 348 116 L 374 142 L 390 126 L 408 148 Z"
                fill="none"
                stroke={inkB}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <line x1="304" y1="172" x2="394" y2="172" stroke={inkB} strokeWidth="1.6" strokeOpacity="0.82" />
              <line x1="304" y1="182" x2="418" y2="182" stroke={inkB} strokeWidth="1.4" strokeOpacity="0.6" />
              <line x1="304" y1="192" x2="382" y2="192" stroke={inkB} strokeWidth="1.4" strokeOpacity="0.55" />
              {/* Footnote hairline */}
              <line x1="304" y1="204" x2="346" y2="204" stroke={inkB} strokeWidth="0.9" strokeOpacity="0.6" />
              <line x1="304" y1="212" x2="404" y2="212" stroke={inkB} strokeWidth="1.1" strokeOpacity="0.45" />

              {/* ==============================================================
                  BOTANICAL INK BRANCH (Carved Linocut Linework over the Sun)
                 ============================================================== */}
              <path
                d="M 534 242 C 540 192, 562 142, 604 88"
                fill="none"
                stroke={inkB}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 552 184 C 534 162, 514 150, 492 142"
                fill="none"
                stroke={inkB}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 568 148 C 584 132, 602 120, 620 116"
                fill="none"
                stroke={inkB}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M 544 214 C 570 202, 598 192, 634 182"
                fill="none"
                stroke={inkB}
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Leaf Outlines & Fine Central Veins */}
              <path
                d="M 556 174 C 532 146, 528 106, 550 82 C 574 104, 582 142, 556 174 Z"
                fill="none"
                stroke={inkB}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="M 555 170 C 552 142, 550 114, 550 88" fill="none" stroke={inkB} strokeWidth="1" />

              <path
                d="M 526 196 C 488 182, 466 154, 474 124 C 504 132, 530 160, 526 196 Z"
                fill="none"
                stroke={inkB}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="M 522 192 C 506 168, 490 148, 478 130" fill="none" stroke={inkB} strokeWidth="1" />

              <path
                d="M 584 206 C 606 172, 638 156, 662 168 C 652 198, 618 214, 584 206 Z"
                fill="none"
                stroke={inkB}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="M 588 204 C 614 190, 636 178, 656 172" fill="none" stroke={inkB} strokeWidth="1" />

              {/* Top Carved Seed / Ink Blossom */}
              <circle cx="606" cy="112" r="10.5" fill="none" stroke={inkB} strokeWidth="1.6" />
              <circle cx="606" cy="112" r="3.2" fill={inkB} />

              {/* Ceramic Inkwell on Lower Right Desk */}
              <path
                d="M 544 268 L 594 268 L 588 238 L 550 238 Z"
                fill="var(--folio-surface)"
                stroke={inkB}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <rect
                x="558"
                y="226"
                width="22"
                height="12"
                fill="var(--folio-surface)"
                stroke={inkB}
                strokeWidth="1.6"
              />
              <rect
                x="554"
                y="247"
                width="30"
                height="13"
                fill={`url(#hatch-b-${uid})`}
                stroke={inkB}
                strokeWidth="0.9"
              />

              {/* Fountain Pen resting along lower margin */}
              <g transform="translate(152, 264) rotate(-2.2)">
                <path
                  d="M 0 5.5 L 18 0 L 18 11 Z"
                  fill="var(--folio-surface)"
                  stroke={inkB}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <line x1="2" y1="5.5" x2="12" y2="5.5" stroke={inkB} strokeWidth="1" />
                <circle cx="12" cy="5.5" r="1.4" fill={inkB} />
                <rect
                  x="18"
                  y="1.2"
                  width="154"
                  height="8.6"
                  rx="2"
                  fill="var(--folio-surface)"
                  stroke={inkB}
                  strokeWidth="1.6"
                />
                <line x1="42" y1="1.2" x2="42" y2="9.8" stroke={inkB} strokeWidth="1.4" />
                <line x1="47" y1="1.2" x2="47" y2="9.8" stroke={inkB} strokeWidth="1" />
                <line x1="116" y1="4.2" x2="162" y2="4.2" stroke={inkA} strokeWidth="1.8" />
              </g>
            </g>

            {/* Unblended Opaque Drop-Cap Glyph "F" — razor sharp on Light & Dark modes */}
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

            {/* Subtle Editorial Registration Crosshairs in Plate Corners */}
            <g stroke={inkB} strokeWidth="0.85" strokeOpacity="0.6">
              <circle cx="36" cy="32" r="4.5" fill="none" />
              <line x1="29" y1="32" x2="43" y2="32" />
              <line x1="36" y1="25" x2="36" y2="39" />

              <circle cx="684" cy="32" r="4.5" fill="none" />
              <line x1="677" y1="32" x2="691" y2="32" />
              <line x1="684" y1="25" x2="684" y2="39" />

              <circle cx="36" cy="266" r="4.5" fill="none" />
              <line x1="29" y1="266" x2="43" y2="266" />
              <line x1="36" y1="259" x2="36" y2="273" />

              <circle cx="684" cy="266" r="4.5" fill="none" />
              <line x1="677" y1="266" x2="691" y2="266" />
              <line x1="684" y1="259" x2="684" y2="273" />
            </g>
          </g>

          {/* Quiet Plate Colophon Margin Text */}
          <text
            x="22"
            y="298"
            fill="var(--folio-muted)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.1"
          >
            {plateLabel}
          </text>
          <text
            x="698"
            y="298"
            textAnchor="end"
            fill="var(--folio-muted)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1"
          >
            {activeTheme.toUpperCase()} · {mode.toUpperCase()}
          </text>
        </svg>
      </div>
    </figure>
  );
}
