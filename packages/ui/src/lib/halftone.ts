/**
 * Deterministic Risograph Spot-Ink & Halftone Screen Engine
 * Official soy-ink swatches + multi-layer halftone separation for Canvas 2D.
 */

export interface RisoInkSwatch {
  id: string;
  name: string;
  hex: string;
  pantone: string;
}

export const RISO_INKS: readonly RisoInkSwatch[] = [
  { id: "fluorescent-pink", name: "Fluorescent Pink", hex: "#FF48B0", pantone: "806 U" },
  { id: "medium-blue", name: "Medium Blue", hex: "#3255A4", pantone: "286 U" },
  { id: "sunflower", name: "Sunflower", hex: "#FFB511", pantone: "116 U" },
  { id: "hunter-green", name: "Hunter Green", hex: "#407060", pantone: "342 U" },
  { id: "bright-red", name: "Bright Red", hex: "#F15060", pantone: "185 U" },
  { id: "teal", name: "Teal", hex: "#00838A", pantone: "321 U" },
  { id: "cornflower", name: "Cornflower", hex: "#62A8E5", pantone: "292 U" },
  { id: "warm-black", name: "Warm Black", hex: "#1D1B18", pantone: "Black U" },
] as const;

export type RisoMotif = "botanical" | "editorial-sun" | "architecture" | "waves";
export type RisoLayerMode = "overprint" | "drum-a" | "drum-b";

export interface RisographRenderOptions {
  width: number;
  height: number;
  paperColor: string;
  inkA: string;
  inkB: string;
  inkC?: string;
  dotSpacing?: number;
  angleA?: number;
  angleB?: number;
  offsetX?: number;
  offsetY?: number;
  contrast?: number;
  motif?: RisoMotif;
  layerMode?: RisoLayerMode;
  showRegistrationMarks?: boolean;
  sourceImage?: HTMLImageElement | null;
}

function drawProceduralMotif(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  motif: RisoMotif,
) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  if (motif === "botanical") {
    // Radial warm backdrop gradient
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, "#d0d0d0");
    bg.addColorStop(1, "#f4f4f4");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Stem
    ctx.strokeStyle = "#181818";
    ctx.lineWidth = Math.max(4, w * 0.018);
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.92);
    ctx.quadraticCurveTo(w * 0.44, h * 0.55, w * 0.52, h * 0.16);
    ctx.stroke();

    // Organic leaves in alternating tonal values (maps to Ink A / Ink B separation)
    const leaves = [
      { x: 0.48, y: 0.72, rx: 0.16, ry: 0.07, rot: -0.55, shade: "#252525" },
      { x: 0.53, y: 0.62, rx: 0.17, ry: 0.075, rot: 0.5, shade: "#686868" },
      { x: 0.46, y: 0.48, rx: 0.15, ry: 0.068, rot: -0.62, shade: "#323232" },
      { x: 0.54, y: 0.38, rx: 0.14, ry: 0.065, rot: 0.58, shade: "#787878" },
      { x: 0.51, y: 0.21, rx: 0.11, ry: 0.08, rot: -0.1, shade: "#141414" },
    ];
    for (const leaf of leaves) {
      ctx.save();
      ctx.translate(w * leaf.x, h * leaf.y);
      ctx.rotate(leaf.rot);
      ctx.fillStyle = leaf.shade;
      ctx.beginPath();
      ctx.ellipse(leaf.rx * w * (leaf.rot > 0 ? 0.55 : -0.55), 0, w * leaf.rx, h * leaf.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Sun disc behind botanical
    ctx.fillStyle = "#929292";
    ctx.beginPath();
    ctx.arc(w * 0.28, h * 0.28, w * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === "editorial-sun") {
    // Horizon bands
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#ededed");
    grad.addColorStop(0.55, "#b6b6b6");
    grad.addColorStop(0.56, "#424242");
    grad.addColorStop(1, "#181818");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Rising sun disc
    ctx.fillStyle = "#525252";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.48, w * 0.24, 0, Math.PI * 2);
    ctx.fill();

    // Reflection bars
    ctx.fillStyle = "#dcdcdc";
    for (let i = 0; i < 6; i++) {
      const y = h * (0.62 + i * 0.055);
      const barW = w * (0.38 - i * 0.045);
      ctx.fillRect((w - barW) / 2, y, barW, h * 0.022);
    }
  } else if (motif === "architecture") {
    ctx.fillStyle = "#efefef";
    ctx.fillRect(0, 0, w, h);

    // Classical archways
    ctx.fillStyle = "#262626";
    ctx.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.68);
    ctx.fillStyle = "#cccccc";
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.28 + i * 0.22);
      ctx.beginPath();
      ctx.arc(cx, h * 0.45, w * 0.08, Math.PI, 0);
      ctx.lineTo(cx + w * 0.08, h * 0.82);
      ctx.lineTo(cx - w * 0.08, h * 0.82);
      ctx.closePath();
      ctx.fill();
    }
    // Pediment triangle
    ctx.fillStyle = "#5e5e5e";
    ctx.beginPath();
    ctx.moveTo(w * 0.1, h * 0.22);
    ctx.lineTo(w * 0.5, h * 0.08);
    ctx.lineTo(w * 0.9, h * 0.22);
    ctx.closePath();
    ctx.fill();
  } else {
    // Editorial waves
    ctx.fillStyle = "#f2f2f2";
    ctx.fillRect(0, 0, w, h);
    const tones = ["#b5b5b5", "#7a7a7a", "#484848", "#1d1d1d"];
    tones.forEach((tone, idx) => {
      ctx.fillStyle = tone;
      ctx.beginPath();
      const baseY = h * (0.28 + idx * 0.16);
      ctx.moveTo(0, h);
      ctx.lineTo(0, baseY);
      for (let x = 0; x <= w; x += 8) {
        const y = baseY + Math.sin((x / w) * Math.PI * 2.5 + idx * 1.1) * (h * 0.075);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    });
  }
}

/**
 * Renders a 2- or 3-layer Risograph halftone separation onto a Canvas 2D context.
 */
export function renderRisographHalftone(
  canvas: HTMLCanvasElement,
  options: RisographRenderOptions,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const {
    width,
    height,
    paperColor,
    inkA,
    inkB,
    inkC,
    dotSpacing = 7,
    angleA = 15,
    angleB = 75,
    offsetX = 3,
    offsetY = 2,
    contrast = 1.15,
    motif = "botanical",
    layerMode = "overprint",
    showRegistrationMarks = true,
    sourceImage = null,
  } = options;

  canvas.width = width;
  canvas.height = height;

  // Offscreen luminance sampling canvas
  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = width;
  sampleCanvas.height = height;
  const sCtx = sampleCanvas.getContext("2d");
  if (!sCtx) return;

  if (sourceImage && sourceImage.complete && sourceImage.naturalWidth > 0) {
    // Cover-fit source image
    const scale = Math.max(width / sourceImage.naturalWidth, height / sourceImage.naturalHeight);
    const dw = sourceImage.naturalWidth * scale;
    const dh = sourceImage.naturalHeight * scale;
    sCtx.drawImage(sourceImage, (width - dw) / 2, (height - dh) / 2, dw, dh);
  } else {
    drawProceduralMotif(sCtx, width, height, motif);
  }

  const imgData = sCtx.getImageData(0, 0, width, height).data;

  // 1. Fill uncoated paper stock
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = paperColor;
  ctx.fillRect(0, 0, width, height);

  // Subtle paper fiber speckles (deterministic)
  ctx.fillStyle = "rgba(30, 24, 18, 0.04)";
  for (let i = 0; i < 420; i++) {
    const px = ((i * 733) % width);
    const py = ((i * 1297) % height);
    ctx.fillRect(px, py, 1.5, 1.5);
  }

  const step = Math.max(4, Math.min(18, dotSpacing));
  const diag = Math.hypot(width, height);

  const drawInkLayer = (
    color: string,
    angleDeg: number,
    dx: number,
    dy: number,
    densityFn: (lum: number, r: number, g: number, b: number) => number,
  ) => {
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = color;

    const rad = (angleDeg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const cx = width / 2;
    const cy = height / 2;

    for (let gy = -diag / 2; gy <= diag / 2; gy += step) {
      for (let gx = -diag / 2; gx <= diag / 2; gx += step) {
        const x = cx + gx * cos - gy * sin;
        const y = cy + gx * sin + gy * cos;
        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        const ix = Math.floor(x);
        const iy = Math.floor(y);
        const idx = (iy * width + ix) * 4;
        const r = imgData[idx] / 255;
        const g = imgData[idx + 1] / 255;
        const b = imgData[idx + 2] / 255;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;

        const raw = densityFn(lum, r, g, b);
        const clamped = Math.max(0, Math.min(1, (raw - 0.5) * contrast + 0.5));
        const radius = clamped * (step * 0.54);
        if (radius > 0.45) {
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  };

  // Drum 1: Midtones & Highlights (e.g. Fluorescent Pink / Sunflower)
  if (layerMode === "overprint" || layerMode === "drum-a") {
    drawInkLayer(inkA, angleA, -offsetX * 0.5, -offsetY * 0.5, (lum) => {
      // Peaks in midtones & warm tones
      return Math.max(0, 1 - lum * 1.05) * 0.92;
    });
  }

  // Drum 2: Shadows & Deep Structure (e.g. Medium Blue / Hunter Green)
  if (layerMode === "overprint" || layerMode === "drum-b") {
    drawInkLayer(inkB, angleB, offsetX, offsetY, (lum) => {
      return Math.max(0, (0.72 - lum) / 0.72);
    });
  }

  // Optional Drum 3: Highlight accent screen (e.g. Sunflower)
  if (inkC && layerMode === "overprint") {
    drawInkLayer(inkC, 45, offsetX * 0.4, -offsetY * 0.8, (lum) => {
      // Soft halo around mid-light tones
      return lum > 0.3 && lum < 0.82 ? (0.82 - lum) * 0.9 : 0;
    });
  }

  // Optional corner press registration marks (⊕) with subtle 2-drum shift
  if (showRegistrationMarks && width >= 180 && height >= 120) {
    const drawRegMark = (cx: number, cy: number, color: string) => {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.moveTo(cx - 8, cy);
      ctx.lineTo(cx + 8, cy);
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx, cy + 8);
      ctx.stroke();
      ctx.restore();
    };
    const m = 14;
    const corners: [number, number][] = [
      [m, m],
      [width - m, m],
      [m, height - m],
      [width - m, height - m],
    ];
    for (const [cx, cy] of corners) {
      if (layerMode === "overprint" || layerMode === "drum-a") {
        drawRegMark(cx - offsetX * 0.25, cy - offsetY * 0.25, inkA);
      }
      if (layerMode === "overprint" || layerMode === "drum-b") {
        drawRegMark(cx + offsetX * 0.25, cy + offsetY * 0.25, inkB);
      }
    }
  }
}
