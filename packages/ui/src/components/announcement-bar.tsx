/**
 * @registry
 * name="announcement-bar"
 * type="ui"
 * title="Announcement Bar"
 * description="Special-edition editorial ribbon banner with kicker badge, optional live countdown, CTA, and tear-off dismiss."
 * registryDependencies="countdown"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";
import { Countdown } from "./countdown";

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  message: React.ReactNode;
  ctaLabel?: string;
  onCtaClick?: () => void;
  ctaHref?: string;
  countdownSeconds?: number;
  dismissible?: boolean;
  onDismiss?: () => void;
  tone?: "accent" | "paper" | "ink2";
}

export function AnnouncementBar({
  badge = "SPECIAL EDITION",
  message,
  ctaLabel,
  onCtaClick,
  ctaHref,
  countdownSeconds,
  dismissible = true,
  onDismiss,
  tone = "paper",
  className,
  ...props
}: AnnouncementBarProps) {
  const { playSound } = useFolio();
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  const toneClass =
    tone === "accent"
      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
      : tone === "ink2"
        ? "bg-[var(--folio-accent-2)] text-white border-[var(--folio-border)]"
        : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)]";

  const handleDismiss = () => {
    playSound("paper-tear", 0.35);
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={cn(
        "relative flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-y sm:border rounded-[var(--folio-radius)] text-xs sm:text-sm",
        toneClass,
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {badge && (
          <span
            className={cn(
              "folio-font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 rounded-[var(--folio-radius-sm)] border",
              tone === "paper"
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                : "bg-black/15 text-current border-current/40",
            )}
          >
            {badge}
          </span>
        )}
        <span className="font-medium leading-snug">{message}</span>
        {countdownSeconds !== undefined && (
          <Countdown compact initialSeconds={countdownSeconds} />
        )}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {ctaLabel &&
          (ctaHref ? (
            <a
              href={ctaHref}
              className="folio-focus folio-font-mono text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4 hover:opacity-80"
            >
              {ctaLabel} →
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSound("ink-click", 0.25);
                onCtaClick?.();
              }}
              className="folio-focus folio-font-mono text-[11px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              {ctaLabel} →
            </button>
          ))}

        {dismissible && (
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            className="folio-focus inline-flex h-6 w-6 items-center justify-center rounded-[var(--folio-radius-sm)] opacity-75 hover:opacity-100 hover:bg-black/10 cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
