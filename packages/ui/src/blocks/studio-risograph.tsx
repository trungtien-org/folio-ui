/**
 * @registry
 * name="studio-risograph"
 * type="block"
 * title="Risograph Layer & Halftone Studio"
 * description="Interactive 2-to-3 drum Risograph print studio with official soy inks, halftone screen controls, registration shift, image upload, and PNG/JSX export."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { RISO_INKS, type RisoMotif } from "../lib/halftone";
import { RisographDuotoneCanvas } from "./risograph-duotone-canvas";
import { Button } from "../components/button";
import { CodeBlock } from "../components/code-block";
import { useFolio } from "../provider/FolioProvider";

const PAPER_STOCKS = [
  { id: "cotton", label: "Warm Cotton", hex: "#FAF5EA" },
  { id: "newsprint", label: "Newsprint", hex: "#F2ECE0" },
  { id: "kraft", label: "Kraft Sand", hex: "#E8DAC0" },
  { id: "ice", label: "Vellum Ice", hex: "#EDF3F7" },
] as const;

const MOTIFS: readonly { id: RisoMotif; label: string; labelVi: string }[] = [
  { id: "botanical", label: "Botanical", labelVi: "Thực vật" },
  { id: "editorial-sun", label: "Horizon Sun", labelVi: "Mặt trời" },
  { id: "architecture", label: "Archways", labelVi: "Kiến trúc" },
  { id: "waves", label: "Tidal Waves", labelVi: "Sóng biển" },
];

export function RisographStudio({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const { playSound } = useFolio();
  const [inkA, setInkA] = React.useState(RISO_INKS[0].hex);
  const [inkB, setInkB] = React.useState(RISO_INKS[1].hex);
  const [useThirdDrum, setUseThirdDrum] = React.useState(false);
  const [inkC, setInkC] = React.useState(RISO_INKS[2].hex);
  const [paper, setPaper] = React.useState<string>(PAPER_STOCKS[0].hex);
  const [motif, setMotif] = React.useState<RisoMotif>("botanical");
  const [dotSpacing, setDotSpacing] = React.useState(7);
  const [offsetX, setOffsetX] = React.useState(4);
  const [offsetY, setOffsetY] = React.useState(3);
  const [contrast, setContrast] = React.useState(1.2);
  const [uploadedImg, setUploadedImg] = React.useState<HTMLImageElement | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setUploadedImg(img);
      playSound("page-turn", 0.3);
    };
    img.src = url;
  };

  const jsxSnippet = `<RisographDuotoneCanvas
  motif="${motif}"
  paperColor="${paper}"
  inkA="${inkA}"
  inkB="${inkB}"${useThirdDrum ? `\n  inkC="${inkC}"` : ""}
  dotSpacing={${dotSpacing}}
  offsetX={${offsetX}}
  offsetY={${offsetY}}
  contrast={${contrast.toFixed(2)}}
  showExport
/>`;

  const isVi = locale === "vi";

  return (
    <section className={cn("folio-sheet p-5 sm:p-6 space-y-6", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--folio-rule)]">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "XƯỞNG IN RISOGRAPH" : "SIGNATURE STUDIO 01"}
          </span>
          <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Phòng Tách Lớp Mực & Halftone Riso" : "Risograph Layer & Halftone Studio"}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <label className="folio-focus folio-font-mono text-xs px-3 py-1.5 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] cursor-pointer hover:border-[var(--folio-accent)]">
            {isVi ? "↑ Tải ảnh lên" : "↑ Upload Image"}
            <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
          </label>
          {uploadedImg && (
            <Button size="sm" variant="ghost" onClick={() => setUploadedImg(null)}>
              {isVi ? "Dùng tranh mẫu" : "Use Preset"}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Canvas Preview */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <RisographDuotoneCanvas
            width={540}
            height={390}
            paperColor={paper}
            inkA={inkA}
            inkB={inkB}
            inkC={useThirdDrum ? inkC : undefined}
            dotSpacing={dotSpacing}
            offsetX={offsetX}
            offsetY={offsetY}
            contrast={contrast}
            motif={motif}
            sourceImage={uploadedImg}
            caption={`${isVi ? "BẢN IN RISO" : "RISO PROOF"} · ${dotSpacing}px LPI · REG (${offsetX}, ${offsetY})`}
            showExport
            frameless
            className="w-full"
          />
          <CodeBlock code={jsxSnippet} filename="RisographProof.tsx" />
        </div>

        {/* Print Press Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Motif Presets */}
          <div>
            <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
              {isVi ? "Mẫu in minh họa" : "Editorial Print Motif"}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MOTIFS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setUploadedImg(null);
                    setMotif(m.id);
                    playSound("ink-click", 0.25);
                  }}
                  className={cn(
                    "folio-focus px-3 py-2 text-xs folio-font-mono border rounded-[var(--folio-radius-sm)] text-left cursor-pointer",
                    !uploadedImg && motif === m.id
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                      : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]",
                  )}
                >
                  {isVi ? m.labelVi : m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Drum 1 Ink */}
          <div>
            <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
              {isVi ? "Trục mực 1 (Midtone)" : "Drum 1 · Soy Ink (Midtone)"}
            </div>
            <div className="flex flex-wrap gap-2">
              {RISO_INKS.map((swatch) => (
                <button
                  key={swatch.id}
                  type="button"
                  title={`${swatch.name} (${swatch.pantone})`}
                  onClick={() => {
                    setInkA(swatch.hex);
                    playSound("ink-click", 0.2);
                  }}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 cursor-pointer transition-transform",
                    inkA === swatch.hex
                      ? "border-[var(--folio-fg)] scale-110"
                      : "border-black/20 hover:scale-105",
                  )}
                  style={{ backgroundColor: swatch.hex }}
                  aria-label={`Drum 1 ${swatch.name}`}
                />
              ))}
            </div>
          </div>

          {/* Drum 2 Ink */}
          <div>
            <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
              {isVi ? "Trục mực 2 (Shadow)" : "Drum 2 · Soy Ink (Shadow)"}
            </div>
            <div className="flex flex-wrap gap-2">
              {RISO_INKS.map((swatch) => (
                <button
                  key={swatch.id}
                  type="button"
                  title={`${swatch.name} (${swatch.pantone})`}
                  onClick={() => {
                    setInkB(swatch.hex);
                    playSound("ink-click", 0.2);
                  }}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 cursor-pointer transition-transform",
                    inkB === swatch.hex
                      ? "border-[var(--folio-fg)] scale-110"
                      : "border-black/20 hover:scale-105",
                  )}
                  style={{ backgroundColor: swatch.hex }}
                  aria-label={`Drum 2 ${swatch.name}`}
                />
              ))}
            </div>
          </div>

          {/* Optional Drum 3 */}
          <div className="space-y-2">
            <label className="inline-flex items-center gap-2 text-xs folio-font-mono text-[var(--folio-fg)] cursor-pointer">
              <input
                type="checkbox"
                checked={useThirdDrum}
                onChange={(e) => setUseThirdDrum(e.target.checked)}
                className="accent-[var(--folio-accent)]"
              />
              {isVi ? "Bật trục mực 3 (Overprint Accent)" : "Enable 3rd Ink Drum (Overprint)"}
            </label>
            {useThirdDrum && (
              <div className="flex flex-wrap gap-2">
                {RISO_INKS.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setInkC(swatch.hex)}
                    className={cn(
                      "h-6 w-6 rounded-full border-2 cursor-pointer",
                      inkC === swatch.hex ? "border-[var(--folio-fg)] scale-110" : "border-black/20",
                    )}
                    style={{ backgroundColor: swatch.hex }}
                    aria-label={`Drum 3 ${swatch.name}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Paper Stock */}
          <div>
            <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
              {isVi ? "Chất giấy nền" : "Uncoated Paper Stock"}
            </div>
            <div className="flex flex-wrap gap-2">
              {PAPER_STOCKS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaper(p.hex)}
                  className={cn(
                    "folio-focus inline-flex items-center gap-1.5 px-2.5 py-1 text-xs folio-font-mono border rounded-[var(--folio-radius-sm)] cursor-pointer",
                    paper === p.hex
                      ? "border-[var(--folio-accent)] font-semibold"
                      : "border-[var(--folio-rule)]",
                  )}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-black/25"
                    style={{ backgroundColor: p.hex }}
                  />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-3 pt-2 border-t border-[var(--folio-rule)]">
            <label className="block text-xs">
              <div className="flex justify-between folio-font-mono mb-1">
                <span>{isVi ? "Cỡ chấm Halftone" : "Halftone Dot Spacing"}</span>
                <span>{dotSpacing}px</span>
              </div>
              <input
                type="range"
                min={5}
                max={14}
                value={dotSpacing}
                onChange={(e) => setDotSpacing(Number(e.target.value))}
                className="w-full accent-[var(--folio-accent)]"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between folio-font-mono mb-1">
                <span>{isVi ? "Lệch bản in X" : "Registration Shift X"}</span>
                <span>{offsetX}px</span>
              </div>
              <input
                type="range"
                min={-10}
                max={10}
                value={offsetX}
                onChange={(e) => setOffsetX(Number(e.target.value))}
                className="w-full accent-[var(--folio-accent)]"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between folio-font-mono mb-1">
                <span>{isVi ? "Lệch bản in Y" : "Registration Shift Y"}</span>
                <span>{offsetY}px</span>
              </div>
              <input
                type="range"
                min={-10}
                max={10}
                value={offsetY}
                onChange={(e) => setOffsetY(Number(e.target.value))}
                className="w-full accent-[var(--folio-accent)]"
              />
            </label>

            <label className="block text-xs">
              <div className="flex justify-between folio-font-mono mb-1">
                <span>{isVi ? "Độ đậm mực" : "Ink Contrast"}</span>
                <span>{contrast.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={1.8}
                step={0.05}
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-[var(--folio-accent)]"
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
