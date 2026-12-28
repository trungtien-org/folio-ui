import type { FolioSoundKind } from "./types";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const frameCount = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, frameCount, sampleRate);
  const data = buffer.getChannelData(0);
  // Pink-ish weighted noise for natural paper fiber texture
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < frameCount; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = (b0 + b1 + b2 + white * 0.18) * 0.65;
  }
  return buffer;
}

/**
 * Synthesizes subtle tactile print & paper sound effects via Web Audio API.
 * Zero external audio files. SSR-safe and silently no-ops when unavailable.
 */
export function playFolioSound(kind: FolioSoundKind, volume = 0.35): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const gainScale = Math.max(0, Math.min(1, volume));

  try {
    switch (kind) {
      case "page-turn": {
        const src = ctx.createBufferSource();
        src.buffer = createNoiseBuffer(ctx, 0.16);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1100, now);
        filter.frequency.exponentialRampToValueAtTime(2400, now + 0.12);
        filter.Q.value = 1.4;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.28 * gainScale, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.16);
        break;
      }

      case "stamp-thud": {
        // Low woody/rubber thump
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(155, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);

        const thumpGain = ctx.createGain();
        thumpGain.gain.setValueAtTime(0.55 * gainScale, now);
        thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

        osc.connect(thumpGain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);

        // Crisp paper contact transient
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, 0.05);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 1400;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.26 * gainScale, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

        noise.connect(lp).connect(nGain).connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.05);
        break;
      }

      case "paper-tear": {
        // Series of 5 micro-perforation snaps
        for (let i = 0; i < 5; i++) {
          const offset = now + i * 0.032;
          const src = ctx.createBufferSource();
          src.buffer = createNoiseBuffer(ctx, 0.038);
          const hp = ctx.createBiquadFilter();
          hp.type = "bandpass";
          hp.frequency.value = 1800 + i * 320;
          hp.Q.value = 2.0;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.24 * gainScale, offset);
          g.gain.exponentialRampToValueAtTime(0.001, offset + 0.034);
          src.connect(hp).connect(g).connect(ctx.destination);
          src.start(offset);
          src.stop(offset + 0.036);
        }
        break;
      }

      case "pencil-tick": {
        const src = ctx.createBufferSource();
        src.buffer = createNoiseBuffer(ctx, 0.045);
        const bp = ctx.createBiquadFilter();
        bp.type = "highpass";
        bp.frequency.value = 2200;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.18 * gainScale, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        src.connect(bp).connect(g).connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.045);
        break;
      }

      case "wax-seal": {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(76, now + 0.14);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.42 * gainScale, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(g).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
        break;
      }

      case "ink-click":
      default: {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.028);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.16 * gainScale, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        osc.connect(g).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.032);
        break;
      }
    }
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}
