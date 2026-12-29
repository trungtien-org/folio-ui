/**
 * @registry
 * name="studio-stamp-seal"
 * type="block"
 * title="Stamp & Wax Seal Maker"
 * description="Interactive studio to design custom rubber ink stamps and embossed wax seals, test-stamp onto a live paper sheet, and copy JSX."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { WaxSeal, type WaxPigment } from "./wax-seal";
import { Button } from "../components/button";
import { CodeBlock } from "../components/code-block";
import { useFolio } from "../provider/FolioProvider";

interface PaperImprint {
  id: number;
  x: number;
  y: number;
  rot: number;
  kind: "rubber" | "wax";
  text: string;
  color: string;
  pigment: WaxPigment;
  shape: "rect" | "round";
}

const STAMP_INKS = [
  { id: "vermilion", label: "Vermilion", hex: "#C42F26" },
  { id: "riso-pink", label: "Riso Pink", hex: "#D82482" },
  { id: "prussian", label: "Prussian", hex: "#144B7A" },
  { id: "hunter", label: "Hunter", hex: "#2F6C58" },
  { id: "carbon", label: "Carbon", hex: "#1D1B18" },
] as const;

const WAX_PIGMENTS: readonly WaxPigment[] = [
  "vermilion",
  "burgundy",
  "forest",
  "prussian",
  "ochre",
];

export function StampAndSealStudio({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [tool, setTool] = React.useState<"rubber" | "wax">("rubber");
  const [stampText, setStampText] = React.useState(isVi ? "BẢN IN ĐẦU" : "FIRST EDITION");
  const [stampShape, setStampShape] = React.useState<"rect" | "round">("rect");
  const [inkHex, setInkHex] = React.useState<string>(STAMP_INKS[0].hex);
  const [monogram, setMonogram] = React.useState("FP");
  const [sealSubtitle, setSealSubtitle] = React.useState("FOLIO PRESS");
  const [pigment, setPigment] = React.useState<WaxPigment>("vermilion");
  const [imprints, setImprints] = React.useState<PaperImprint[]>([
    {
      id: 1,
      x: 28,
      y: 38,
      rot: -8,
      kind: "rubber",
      text: "ARCHIVED",
      color: "#C42F26",
      pigment: "vermilion",
      shape: "rect",
    },
    {
      id: 2,
      x: 72,
      y: 58,
      rot: 4,
      kind: "wax",
      text: "FP",
      color: "#C42F26",
      pigment: "burgundy",
      shape: "round",
    },
  ]);

  const handlePadClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(15, Math.min(85, ((e.clientY - rect.top) / rect.height) * 100));
    const nextId = Date.now();
    const rot = ((nextId % 17) - 8) * 1.4;

    playSound(tool === "wax" ? "wax-seal" : "stamp-thud", 0.42);
    setImprints((prev) => [
      ...prev.slice(-11),
      {
        id: nextId,
        x,
        y,
        rot,
        kind: tool,
        text: tool === "wax" ? monogram : stampText,
        color: inkHex,
        pigment,
        shape: stampShape,
      },
    ]);
  };

  const jsxSnippet =
    tool === "wax"
      ? `<WaxSeal monogram="${monogram}" subtitle="${sealSubtitle}" pigment="${pigment}" size={92} />`
      : `<StampButton stampText="${stampText}" inkColor="accent">Press Stamp</StampButton>`;

  return (
    <section className={cn("folio-sheet p-5 sm:p-6 space-y-6", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[var(--folio-rule)]">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "XƯỞNG KHẮC DẤU & SÁP NIÊM PHONG" : "SIGNATURE STUDIO 03"}
          </span>
          <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Chế Tác Dấu Mộc & Con Dấu Sáp" : "Stamp & Wax Seal Maker"}
          </h3>
        </div>
        <div className="inline-flex gap-1.5">
          <button
            type="button"
            onClick={() => setTool("rubber")}
            className={cn(
              "folio-focus folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer",
              tool === "rubber"
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
            )}
          >
            {isVi ? "Dấu mộc mực" : "Rubber Ink Stamp"}
          </button>
          <button
            type="button"
            onClick={() => setTool("wax")}
            className={cn(
              "folio-focus folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer",
              tool === "wax"
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
            )}
          >
            {isVi ? "Con dấu sáp" : "Embossed Wax Seal"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Paper Test Pad */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between text-xs folio-font-mono text-[var(--folio-muted)]">
            <span>
              {isVi
                ? "Nhấn vào bất kỳ vị trí nào trên tờ giấy để đóng dấu thử"
                : "Click anywhere on the archival sheet below to press an imprint"}
            </span>
            <Button size="sm" variant="ghost" onClick={() => setImprints([])}>
              {isVi ? "Xóa giấy" : "Clear Sheet"}
            </Button>
          </div>

          <div
            role="button"
            tabIndex={0}
            aria-label={isVi ? "Bề mặt giấy đóng dấu thử" : "Interactive stamping paper sheet"}
            onClick={handlePadClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const id = Date.now();
                playSound(tool === "wax" ? "wax-seal" : "stamp-thud", 0.4);
                setImprints((prev) => [
                  ...prev.slice(-11),
                  {
                    id,
                    x: 30 + ((id * 17) % 45),
                    y: 30 + ((id * 29) % 45),
                    rot: ((id % 15) - 7) * 1.5,
                    kind: tool,
                    text: tool === "wax" ? monogram : stampText,
                    color: inkHex,
                    pigment,
                    shape: stampShape,
                  },
                ]);
              }
            }}
            className="folio-sheet relative h-72 w-full overflow-hidden bg-[var(--folio-bg)] cursor-crosshair select-none border-dashed"
          >
            <div className="pointer-events-none absolute inset-4 border border-[var(--folio-rule)] flex items-end justify-between p-3 folio-font-mono text-[11px] uppercase tracking-widest text-[var(--folio-muted)]/70">
              <span>ARCHIVE SPECIMEN SHEET</span>
              <span>{imprints.length} IMPRINTS</span>
            </div>

            {imprints.map((imp) => (
              <div
                key={imp.id}
                style={{
                  left: `calc(${imp.x}% - 44px)`,
                  top: `calc(${imp.y}% - 44px)`,
                  ["--folio-stamp-rot" as string]: `${imp.rot}deg`,
                }}
                className="pointer-events-none absolute flex min-h-22 min-w-22 items-center justify-center folio-animate-stamp"
              >
                {imp.kind === "wax" ? (
                  <WaxSeal
                    monogram={imp.text}
                    subtitle={sealSubtitle}
                    pigment={imp.pigment}
                    size={76}
                    interactive={false}
                  />
                ) : imp.shape === "round" ? (
                  <div
                    style={{ color: imp.color, borderColor: imp.color }}
                    className="folio-overprint h-20 w-20 rounded-full border-2 border-dashed flex items-center justify-center text-center p-2 folio-font-mono text-[11px] font-bold uppercase tracking-widest leading-tight"
                  >
                    {imp.text}
                  </div>
                ) : (
                  <div
                    style={{ color: imp.color, borderColor: imp.color }}
                    className="folio-overprint px-3 py-1 border-2 border-dashed rounded-[2px] folio-font-mono text-xs font-bold uppercase tracking-[0.18em] whitespace-nowrap"
                  >
                    {imp.text}
                  </div>
                )}
              </div>
            ))}
          </div>

          <CodeBlock code={jsxSnippet} filename="StampSpecimen.tsx" />
        </div>

        {/* Customization Controls */}
        <div className="lg:col-span-5 space-y-5">
          {tool === "rubber" ? (
            <>
              <label className="block text-xs space-y-1.5">
                <span className="folio-font-mono uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Nội dung dấu mộc" : "Stamp Text"}
                </span>
                <input
                  value={stampText}
                  onChange={(e) => setStampText(e.target.value.toUpperCase())}
                  maxLength={22}
                  className="w-full h-10 px-3 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] folio-font-mono text-sm text-[var(--folio-fg)]"
                />
              </label>

              <div>
                <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
                  {isVi ? "Kiểu khung dấu" : "Stamp Geometry"}
                </div>
                <div className="flex gap-2">
                  {(["rect", "round"] as const).map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => setStampShape(shape)}
                      className={cn(
                        "folio-focus px-3 py-1.5 text-xs folio-font-mono border rounded-[var(--folio-radius-sm)] cursor-pointer",
                        stampShape === shape
                          ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                          : "bg-[var(--folio-surface-alt)] border-[var(--folio-rule)]",
                      )}
                    >
                      {shape === "rect"
                        ? isVi
                          ? "Hình chữ nhật"
                          : "Rectangular"
                        : isVi
                          ? "Con dấu tròn"
                          : "Postal Round"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
                  {isVi ? "Màu mực dấu" : "Ink Pad Pigment"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {STAMP_INKS.map((ink) => (
                    <button
                      key={ink.id}
                      type="button"
                      onClick={() => setInkHex(ink.hex)}
                      className={cn(
                        "h-8 w-8 rounded-full border-2 cursor-pointer",
                        inkHex === ink.hex ? "border-[var(--folio-fg)] scale-110" : "border-black/20",
                      )}
                      style={{ backgroundColor: ink.hex }}
                      aria-label={ink.label}
                      title={ink.label}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-center py-2">
                <WaxSeal
                  monogram={monogram}
                  subtitle={sealSubtitle}
                  pigment={pigment}
                  size={112}
                />
              </div>

              <label className="block text-xs space-y-1.5">
                <span className="folio-font-mono uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Ký tự trung tâm (1–2 chữ)" : "Monogram (1–2 chars)"}
                </span>
                <input
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value.toUpperCase().slice(0, 2))}
                  maxLength={2}
                  className="w-full h-10 px-3 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] folio-font-display text-base text-[var(--folio-fg)]"
                />
              </label>

              <label className="block text-xs space-y-1.5">
                <span className="folio-font-mono uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Chữ viền dưới" : "Rim Engraving"}
                </span>
                <input
                  value={sealSubtitle}
                  onChange={(e) => setSealSubtitle(e.target.value.toUpperCase().slice(0, 14))}
                  maxLength={14}
                  className="w-full h-10 px-3 bg-[var(--folio-surface)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] folio-font-mono text-xs text-[var(--folio-fg)]"
                />
              </label>

              <div>
                <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mb-2">
                  {isVi ? "Màu sáp niêm phong" : "Sealing Wax Pigment"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {WAX_PIGMENTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPigment(p)}
                      className={cn(
                        "folio-focus px-2.5 py-1 text-xs folio-font-mono capitalize border rounded-[var(--folio-radius-sm)] cursor-pointer",
                        pigment === p
                          ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)]"
                          : "bg-[var(--folio-surface-alt)] border-[var(--folio-rule)]",
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
