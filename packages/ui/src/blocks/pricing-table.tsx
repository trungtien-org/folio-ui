/**
 * @registry
 * name="pricing-table"
 * type="block"
 * title="Pricing Table"
 * description="Print & SaaS subscription tiers with Monthly/Annual billing toggle, savings stamp, editorial feature list, and highlighted patron tier."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface PricingTier {
  id: string;
  name: string;
  edition: string;
  monthly: number;
  annual: number;
  summary: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface PricingTableProps {
  tiers?: PricingTier[];
  onSelectTier?: (tier: PricingTier, billing: "monthly" | "annual") => void;
  className?: string;
}

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: "reader",
    name: "Reader Pass",
    edition: "DIGITAL EDITION",
    monthly: 9,
    annual: 7,
    summary: "Full web archive access with calm bilingual typography and audio articles.",
    features: ["All essays & Tufte sidenotes", "Audio article editions", "Weekly press digest"],
    cta: "Subscribe Reader",
  },
  {
    id: "patron",
    name: "Print & Press Patron",
    edition: "MOST COLLECTED",
    monthly: 24,
    annual: 19,
    summary: "Quarterly Risograph print issues shipped worldwide plus full digital archive.",
    features: [
      "4 numbered 140gsm print issues/yr",
      "Signed Risograph duotone poster",
      "Full digital + audio archive",
      "Early invitation to press salons",
    ],
    highlighted: true,
    cta: "Become a Patron",
  },
  {
    id: "studio",
    name: "Newsroom Studio",
    edition: "TEAM · UP TO 10 SEATS",
    monthly: 68,
    annual: 54,
    summary: "Shared editorial desk seats, brand print kits, and priority archival licensing.",
    features: [
      "10 team reader & desk seats",
      "Custom colophon & PDF/X-4 exports",
      "Archival bulk print discounts",
    ],
    cta: "Open Studio Plan",
  },
];

export function PricingTable({
  tiers = DEFAULT_TIERS,
  onSelectTier,
  className,
}: PricingTableProps) {
  const { playSound } = useFolio();
  const [billing, setBilling] = React.useState<"monthly" | "annual">("annual");
  const [pickedId, setPickedId] = React.useState<string | null>(null);

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--folio-border)] pb-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            SUBSCRIPTION LEDGER
          </span>
          <h3 className="folio-font-display text-xl sm:text-2xl font-bold text-[var(--folio-fg)]">
            Choose Your Edition Membership
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 p-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)]">
          {(["monthly", "annual"] as const).map((cycle) => (
            <button
              key={cycle}
              type="button"
              onClick={() => {
                playSound("page-turn", 0.2);
                setBilling(cycle);
              }}
              className={cn(
                "folio-focus px-3 py-1 folio-font-mono text-xs rounded-[var(--folio-radius-sm)] cursor-pointer",
                billing === cycle
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                  : "text-[var(--folio-muted)] hover:text-[var(--folio-fg)]",
              )}
            >
              {cycle === "monthly" ? "Monthly" : "Annual · Save 20%"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((tier) => {
          const price = billing === "annual" ? tier.annual : tier.monthly;
          const isPicked = pickedId === tier.id;
          return (
            <div
              key={tier.id}
              className={cn(
                "folio-sheet p-5 flex flex-col justify-between gap-4 relative",
                tier.highlighted && "border-2 border-[var(--folio-accent)] shadow-[var(--folio-shadow-elevated)]",
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-bold">
                    {tier.edition}
                  </span>
                  {isPicked && (
                    <span className="folio-font-mono text-[11px] uppercase px-1.5 py-0.5 border border-[var(--folio-success)] text-[var(--folio-success)] font-bold">
                      SELECTED
                    </span>
                  )}
                </div>

                <h4 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
                  {tier.name}
                </h4>

                <div className="flex items-baseline gap-1">
                  <span className="folio-font-display text-3xl font-bold tabular-nums text-[var(--folio-fg)]">
                    ${price}
                  </span>
                  <span className="folio-font-mono text-xs text-[var(--folio-muted)]">
                    / month {billing === "annual" ? "(billed yearly)" : ""}
                  </span>
                </div>

                <p className="text-xs text-[var(--folio-muted)] leading-relaxed">{tier.summary}</p>

                <ul className="space-y-1.5 pt-2 border-t border-[var(--folio-rule)] text-xs text-[var(--folio-fg)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-[var(--folio-accent)] font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound("stamp-thud", 0.35);
                  setPickedId(tier.id);
                  onSelectTier?.(tier, billing);
                }}
                className={cn(
                  "folio-focus folio-press w-full py-2 text-xs font-semibold border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] cursor-pointer",
                  tier.highlighted
                    ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)]"
                    : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] hover:bg-[var(--folio-surface)]",
                )}
              >
                {isPicked ? "✓ Plan Selected" : tier.cta}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
