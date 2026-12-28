/**
 * @registry
 * name="action-button"
 * type="ui"
 * title="Action Button"
 * description="Stateful tactile button supporting idle, loading, success, and error states with async action handling and ink-stamp confirmation."
 * registryDependencies="spinner"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";
import { Spinner } from "./spinner";

export type ActionButtonStatus = "idle" | "loading" | "success" | "error";

export interface ActionButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  status?: ActionButtonStatus;
  onAction?: () => void | Promise<void>;
  loadingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  errorLabel?: React.ReactNode;
  resetAfterMs?: number;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export function ActionButton({
  children,
  status: controlledStatus,
  onAction,
  loadingLabel = "Pressing...",
  successLabel = "Stamped",
  errorLabel = "Errata",
  resetAfterMs = 2000,
  variant = "primary",
  size = "md",
  disabled,
  className,
  ...props
}: ActionButtonProps) {
  const { playSound } = useFolio();
  const [internalStatus, setInternalStatus] = React.useState<ActionButtonStatus>("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const status = controlledStatus ?? internalStatus;

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = async () => {
    if (status === "loading" || disabled) return;
    playSound("ink-click", 0.3);

    if (!onAction) {
      if (controlledStatus === undefined) {
        setInternalStatus("loading");
        timerRef.current = setTimeout(() => {
          setInternalStatus("success");
          playSound("stamp-thud", 0.35);
          if (resetAfterMs > 0) {
            timerRef.current = setTimeout(() => setInternalStatus("idle"), resetAfterMs);
          }
        }, 550);
      }
      return;
    }

    if (controlledStatus === undefined) {
      setInternalStatus("loading");
    }

    try {
      await onAction();
      if (controlledStatus === undefined) {
        setInternalStatus("success");
        playSound("stamp-thud", 0.35);
        if (resetAfterMs > 0) {
          timerRef.current = setTimeout(() => setInternalStatus("idle"), resetAfterMs);
        }
      }
    } catch {
      if (controlledStatus === undefined) {
        setInternalStatus("error");
        playSound("paper-tear", 0.3);
        if (resetAfterMs > 0) {
          timerRef.current = setTimeout(() => setInternalStatus("idle"), resetAfterMs);
        }
      }
    }
  };

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs"
      : size === "lg"
        ? "h-11 px-6 text-base"
        : "h-10 px-4 text-sm";

  const toneClass =
    status === "success"
      ? "bg-[var(--folio-success)] text-white border-[var(--folio-border)]"
      : status === "error"
        ? "bg-[var(--folio-danger)] text-white border-[var(--folio-border)]"
        : variant === "secondary"
          ? "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-border)] hover:bg-[var(--folio-surface)]"
          : variant === "outline"
            ? "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-border)] hover:bg-[var(--folio-surface-alt)]"
            : "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] hover:brightness-105";

  return (
    <button
      type="button"
      disabled={disabled || status === "loading"}
      data-status={status}
      aria-busy={status === "loading"}
      onClick={handleClick}
      className={cn(
        "folio-press folio-focus inline-flex items-center justify-center gap-2 font-medium border rounded-[var(--folio-radius)] shadow-[var(--folio-shadow)] cursor-pointer select-none transition-colors disabled:opacity-75 disabled:cursor-not-allowed",
        sizeClass,
        toneClass,
        className,
      )}
      {...props}
    >
      {status === "loading" && (
        <>
          <Spinner size={14} className="text-current" />
          <span>{loadingLabel}</span>
        </>
      )}
      {status === "success" && (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            aria-hidden="true"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
          <span>{successLabel}</span>
        </>
      )}
      {status === "error" && (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
          <span>{errorLabel}</span>
        </>
      )}
      {status === "idle" && children}
    </button>
  );
}
