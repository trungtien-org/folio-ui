/**
 * @registry
 * name="audio-article-player"
 * type="block"
 * title="Audio Article Player"
 * description="Narrated editorial article & podcast player with interactive ink-bar waveform scrub, playback speed control, and chapters."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useFolio } from "../provider/FolioProvider";

export interface AudioArticlePlayerProps {
  title?: string;
  narrator?: string;
  durationSec?: number;
  className?: string;
}

const WAVEFORM = [
  26, 48, 34, 62, 78, 52, 40, 86, 94, 66, 44, 58, 72, 90, 64, 38,
  54, 82, 74, 48, 36, 68, 88, 60, 42, 76, 52, 44, 66, 84, 50, 32,
];

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function AudioArticlePlayer({
  title = "Listening Edition: The Craft of Uncoated Paper",
  narrator = "Read by Minh Anh · Meridian Audio",
  durationSec = 264,
  className,
}: AudioArticlePlayerProps) {
  const { playSound } = useFolio();
  const [playing, setPlaying] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(68);
  const [rate, setRate] = React.useState<1 | 1.25 | 1.5>(1);

  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setElapsed((prev) => {
        if (prev + rate >= durationSec) {
          setPlaying(false);
          return durationSec;
        }
        return prev + rate;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, rate, durationSec]);

  const progress = Math.min(1, elapsed / Math.max(1, durationSec));
  const activeBarCount = Math.round(progress * WAVEFORM.length);

  const cycleRate = () => {
    playSound("ink-click", 0.2);
    setRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1));
  };

  return (
    <div className={cn("folio-sheet p-5 space-y-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            AUDIO EDITION · ISSUE 14
          </span>
          <h3 className="folio-font-display text-base sm:text-lg font-bold text-[var(--folio-fg)] mt-0.5">
            {title}
          </h3>
          <p className="text-xs text-[var(--folio-muted)]">{narrator}</p>
        </div>

        <button
          type="button"
          onClick={cycleRate}
          className="folio-focus px-2.5 py-1 folio-font-mono text-xs font-semibold border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] cursor-pointer shrink-0"
        >
          {rate}×
        </button>
      </div>

      {/* Interactive Ink Waveform */}
      <div className="folio-inset p-3.5 flex items-center gap-3">
        <button
          type="button"
          aria-label={playing ? "Pause narration" : "Play narration"}
          onClick={() => {
            playSound("ink-click", 0.3);
            setPlaying((p) => !p);
          }}
          className="folio-focus folio-press h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-full bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] text-sm font-bold cursor-pointer"
        >
          {playing ? "❚❚" : "▶"}
        </button>

        <div className="flex-1 flex items-end gap-1 h-12" role="group" aria-label="Waveform scrub">
          {WAVEFORM.map((h, i) => {
            const passed = i < activeBarCount;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Jump to ${Math.round((i / WAVEFORM.length) * 100)}%`}
                onClick={() => {
                  playSound("pencil-tick", 0.15);
                  setElapsed(Math.round((i / WAVEFORM.length) * durationSec));
                }}
                style={{ height: `${h}%` }}
                className={cn(
                  "flex-1 rounded-full transition-colors cursor-pointer",
                  passed
                    ? "bg-[var(--folio-accent)]"
                    : "bg-[var(--folio-border)]/30 hover:bg-[var(--folio-accent-2)]/60",
                )}
              />
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between folio-font-mono text-[11px] tabular-nums text-[var(--folio-muted)]">
        <span>{fmtTime(elapsed)}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setElapsed((e) => Math.max(0, e - 15))}
            className="folio-focus hover:text-[var(--folio-fg)] cursor-pointer"
          >
            −15s
          </button>
          <button
            type="button"
            onClick={() => setElapsed((e) => Math.min(durationSec, e + 15))}
            className="folio-focus hover:text-[var(--folio-fg)] cursor-pointer"
          >
            +15s
          </button>
        </div>
        <span>{fmtTime(durationSec)}</span>
      </div>
    </div>
  );
}
