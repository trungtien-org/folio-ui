/**
 * @registry
 * name="marketing-showcase"
 * type="block"
 * title="Marketing Showcase"
 * description="Broadsheet editorial feature spread with numbered feature columns, pull quote, specimen metrics, and press CTA bar."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface MarketingFeature {
  num: string;
  title: string;
  body: string;
}

export interface MarketingShowcaseProps {
  kicker?: string;
  headline?: string;
  pullQuote?: string;
  features?: MarketingFeature[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  className?: string;
}

const DEFAULT_FEATURES: MarketingFeature[] = [
  {
    num: "01",
    title: "Five Tactile Print Materials",
    body: "Switch one semantic React API between Risograph, Broadsheet, Notebook, Blueprint, and Zine in Light & Dark modes.",
  },
  {
    num: "02",
    title: "Zero Pixel Art, Pure Paper Craft",
    body: "Hairline editorial rules, soy-ink multiply overprints, and GPU-safe 180×180 tiled SVG paper grain.",
  },
  {
    num: "03",
    title: "Vietnamese & English Typography",
    body: "Verified Fraunces, Source Serif 4, Be Vietnam Pro, and IBM Plex Mono stack built for stacked diacritics.",
  },
];

export function MarketingShowcase({
  kicker = "SPECIAL FEATURE · PRESS SPECIMEN",
  headline = "Interfaces that read like a finely printed monograph.",
  pullQuote = "“Digital tools deserve the calm legibility and tactile warmth of uncoated cotton paper.”",
  features = DEFAULT_FEATURES,
  ctaLabel = "Install folio-ui",
  onCtaClick,
  className,
}: MarketingShowcaseProps) {
  const { playSound } = useFolio();
  const [clicked, setClicked] = React.useState(false);

  return (
    <section className={cn("folio-sheet p-5 sm:p-7 space-y-6", className)}>
      <div className="border-b-2 border-[var(--folio-border)] pb-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
        <div className="lg:col-span-8 space-y-2">
          <span className="folio-font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--folio-accent)] font-bold">
            {kicker}
          </span>
          <h3 className="folio-font-display text-2xl sm:text-3xl font-bold leading-tight text-[var(--folio-fg)]">
            {headline}
          </h3>
        </div>

        <blockquote className="lg:col-span-4 border-l-2 border-[var(--folio-accent)] pl-3.5 folio-font-serif italic text-sm text-[var(--folio-muted)]">
          {pullQuote}
        </blockquote>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 divide-y md:divide-y-0 md:divide-x divide-[var(--folio-rule)]">
        {features.map((feat) => (
          <div key={feat.num} className="pt-4 md:pt-0 md:pl-5 first:pt-0 first:pl-0 space-y-2">
            <span className="folio-font-mono text-xs font-bold text-[var(--folio-accent)]">
              {feat.num} —
            </span>
            <h4 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
              {feat.title}
            </h4>
            <p className="text-xs sm:text-sm text-[var(--folio-muted)] leading-relaxed">
              {feat.body}
            </p>
          </div>
        ))}
      </div>

      <div className="folio-inset px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <code className="folio-font-mono text-xs text-[var(--folio-fg)]">
          npm install folio-ui &nbsp;·&nbsp; npx @folio-ui/cli add
        </code>
        <button
          type="button"
          onClick={() => {
            playSound("stamp-thud", 0.35);
            setClicked(true);
            onCtaClick?.();
            setTimeout(() => setClicked(false), 1800);
          }}
          className="folio-focus folio-press px-4 py-1.5 text-xs font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer"
        >
          {clicked ? "✓ Press Kit Ready" : `${ctaLabel} →`}
        </button>
      </div>
    </section>
  );
}
