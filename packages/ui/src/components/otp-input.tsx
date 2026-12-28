/**
 * @registry
 * name="otp-input"
 * type="ui"
 * title="OTP Input"
 * description="Six-cell publication verification and press code input with paste support, auto-advance, and backspace navigation."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface OtpInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (code: string) => void;
  disabled?: boolean;
  className?: string;
}

export function OtpInput({
  length = 6,
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  onComplete,
  disabled = false,
  className,
}: OtpInputProps) {
  const { playSound } = useFolio();
  const [internal, setInternal] = React.useState(defaultValue.slice(0, length));
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  const code = (controlledValue !== undefined ? controlledValue : internal).slice(0, length);

  const update = (next: string) => {
    const clean = next.replace(/[^0-9A-Za-z]/g, "").toUpperCase().slice(0, length);
    if (controlledValue === undefined) setInternal(clean);
    onValueChange?.(clean);
    if (clean.length === length) {
      playSound("stamp-thud", 0.3);
      onComplete?.(clean);
    }
  };

  const handleChange = (idx: number, raw: string) => {
    const ch = raw.replace(/[^0-9A-Za-z]/g, "").toUpperCase();
    if (!ch) {
      const chars = code.split("");
      chars[idx] = "";
      update(chars.join(""));
      return;
    }

    if (ch.length > 1) {
      update(ch);
      refs.current[Math.min(length - 1, ch.length - 1)]?.focus();
      return;
    }

    playSound("pencil-tick", 0.2);
    const chars = Array.from({ length }, (_, i) => code[i] ?? "");
    chars[idx] = ch;
    update(chars.join(""));
    if (idx < length - 1) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      refs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < length - 1) {
      refs.current[idx + 1]?.focus();
    }
  };

  return (
    <div
      role="group"
      aria-label="Verification code"
      className={cn("inline-flex items-center gap-2", className)}
    >
      {Array.from({ length }, (_, idx) => {
        const char = code[idx] ?? "";
        return (
          <React.Fragment key={idx}>
            <input
              ref={(el) => {
                refs.current[idx] = el;
              }}
              type="text"
              inputMode="text"
              maxLength={length}
              disabled={disabled}
              aria-label={`Code character ${idx + 1}`}
              value={char}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={(e) => {
                e.preventDefault();
                const pasted = e.clipboardData.getData("text");
                if (pasted) {
                  update(pasted);
                  refs.current[Math.min(length - 1, pasted.length - 1)]?.focus();
                }
              }}
              className={cn(
                "folio-focus h-11 w-10 text-center folio-font-mono text-base font-bold uppercase bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] shadow-[var(--folio-shadow)]",
                char && "border-[var(--folio-accent)] bg-[var(--folio-surface-alt)]",
              )}
            />
            {length === 6 && idx === 2 && (
              <span aria-hidden="true" className="folio-font-mono text-[var(--folio-muted)]">
                —
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
