/**
 * @registry
 * name="template-print-studio"
 * type="block"
 * title="Template: Print Studio & Risograph Portfolio"
 * description="Full Risograph print studio portfolio & greeting card press room with live 2-color halftone separation preview, print edition archive, and interactive commission order estimator."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { RisographDuotoneCanvas } from "./risograph-duotone-canvas";
import { StampButton } from "./stamp-button";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { useFolio } from "../provider/FolioProvider";

interface PrintEditionWork {
  id: string;
  year: string;
  titleEn: string;
  titleVi: string;
  formatEn: string;
  formatVi: string;
  motif: "botanical" | "editorial-sun" | "architecture" | "waves";
  inkA: string;
  inkB: string;
  inkALabel: string;
  inkBLabel: string;
  paper: string;
  runSize: number;
  unitPrice: number;
}

const STUDIO_WORKS: readonly PrintEditionWork[] = [
  {
    id: "ps-1",
    year: "2026",
    titleEn: "Saigon Botanical Greeting Card",
    titleVi: "Thiệp Thảo Mộc Sài Gòn (In 2 Trục)",
    formatEn: "A6 Folded Card · 240gsm Cotton",
    formatVi: "Thiệp gập A6 · Giấy Cotton 240gsm",
    motif: "botanical",
    inkA: "#FF48B0",
    inkB: "#3255A4",
    inkALabel: "Fluorescent Pink",
    inkBLabel: "Medium Blue",
    paper: "#FAF4E6",
    runSize: 150,
    unitPrice: 4.5,
  },
  {
    id: "ps-2",
    year: "2026",
    titleEn: "Solstice Press Exhibition Poster",
    titleVi: "Áp Phích Triển Lãm Hạ Chí",
    formatEn: "A3 Poster · Munken Pure 150gsm",
    formatVi: "Áp phích A3 · Munken Pure 150gsm",
    motif: "editorial-sun",
    inkA: "#FFB511",
    inkB: "#F15060",
    inkALabel: "Sunflower",
    inkBLabel: "Bright Red",
    paper: "#F5EFE0",
    runSize: 100,
    unitPrice: 12,
  },
  {
    id: "ps-3",
    year: "2025",
    titleEn: "Cyanotype Pavilion Monograph Cover",
    titleVi: "Bìa Chuyên Khảo Kiến Trúc Lam Ấn",
    formatEn: "B5 Jacket · Archival Laid 180gsm",
    formatVi: "Áo bìa B5 · Giấy Gân 180gsm",
    motif: "architecture",
    inkA: "#0078BF",
    inkB: "#3255A4",
    inkALabel: "Cornflower",
    inkBLabel: "Prussian Blue",
    paper: "#EDF3F7",
    runSize: 200,
    unitPrice: 9,
  },
  {
    id: "ps-4",
    year: "2025",
    titleEn: "Overprint Zine Postcard Pack",
    titleVi: "Bộ Bưu Thiếp Zine Chồng Lớp",
    formatEn: "Set of 4 · Recycled Kraft 220gsm",
    formatVi: "Bộ 4 tấm · Giấy Kraft Tái Chế 220gsm",
    motif: "waves",
    inkA: "#00A95C",
    inkB: "#FF48B0",
    inkALabel: "Kelly Green",
    inkBLabel: "Fluorescent Pink",
    paper: "#EFE6D4",
    runSize: 120,
    unitPrice: 8,
  },
];

const QUANTITY_TIERS = [50, 100, 250, 500] as const;

export function TemplatePrintStudioPortfolio({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [selectedId, setSelectedId] = React.useState<string>(STUDIO_WORKS[0].id);
  const [quantity, setQuantity] = React.useState<number>(100);
  const [offsetX, setOffsetX] = React.useState<number>(3);
  const [paperWeight, setPaperWeight] = React.useState<"150gsm" | "240gsm">("240gsm");
  const [proofApproved, setProofApproved] = React.useState<boolean>(false);

  const selected = STUDIO_WORKS.find((w) => w.id === selectedId) ?? STUDIO_WORKS[0];
  const weightMultiplier = paperWeight === "240gsm" ? 1.25 : 1;
  const volumeDiscount = quantity >= 500 ? 0.72 : quantity >= 250 ? 0.82 : quantity >= 100 ? 0.92 : 1;
  const setupFee = 28;
  const estimatedTotal = Math.round(
    setupFee + selected.unitPrice * quantity * weightMultiplier * volumeDiscount,
  );

  return (
    <div className={cn("folio-sheet p-5 sm:p-7 space-y-6", className)}>
      {/* Studio Masthead Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[var(--folio-rule)]">
        <div className="space-y-1">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi
              ? "MẪU ỨNG DỤNG · XƯỞNG IN RISOGRAPH & THIỆP THỦ CÔNG"
              : "TEMPLATE · RISOGRAPH PRINT STUDIO & GREETING CARDS"}
          </span>
          <h3 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)]">
            {isVi ? "Xưởng In Hai Trục — Studio Mực Đậu Nành" : "Two-Drum Atelier — Risograph Press & Cards"}
          </h3>
          <p className="text-sm text-[var(--folio-muted)] max-w-2xl">
            {isVi
              ? "Chọn ấn phẩm trong hồ sơ xưởng để xem trước bản tách màu halftone 2 trục trực tiếp, chỉnh độ lệch đăng ký mực và tính báo giá đặt in thiệp/áp phích."
              : "Select an edition from the studio archive to inspect its live 2-drum halftone separation, tune registration shift, and estimate a print run."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">RZ 390 · 2-DRUM</Badge>
          <Badge variant="accent">{isVi ? "MỞ NHẬN IN" : "PRESS OPEN"}</Badge>
        </div>
      </div>

      {/* Main Split: Live 2-Color Print Proof + Portfolio Archive & Order Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live Interactive 2-Color Risograph Print Proof */}
        <div className="lg:col-span-7 space-y-4">
          <div className="folio-sheet p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--folio-rule)]">
              <div className="flex items-center gap-2 folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                <span
                  className="inline-block h-3 w-3 rounded-full border border-black/25"
                  style={{ backgroundColor: selected.inkA }}
                  aria-hidden="true"
                />
                <span>{selected.inkALabel}</span>
                <span>+</span>
                <span
                  className="inline-block h-3 w-3 rounded-full border border-black/25"
                  style={{ backgroundColor: selected.inkB }}
                  aria-hidden="true"
                />
                <span>{selected.inkBLabel}</span>
              </div>
              <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] tabular-nums">
                {selected.year} · ED. {selected.runSize}
              </span>
            </div>

            <RisographDuotoneCanvas
              motif={selected.motif}
              paperColor={selected.paper}
              inkA={selected.inkA}
              inkB={selected.inkB}
              dotSpacing={7}
              offsetX={offsetX}
              offsetY={Math.max(1, Math.round(offsetX * 0.65))}
              showExport
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--folio-rule)]">
              <div className="space-y-0.5">
                <h4 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                  {isVi ? selected.titleVi : selected.titleEn}
                </h4>
                <p className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  {isVi ? selected.formatVi : selected.formatEn}
                </p>
              </div>
              <label className="inline-flex items-center gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
                <span>{isVi ? "Lệch trục" : "Misregister"}: {offsetX}px</span>
                <input
                  type="range"
                  min={0}
                  max={8}
                  value={offsetX}
                  onChange={(e) => {
                    setOffsetX(Number(e.target.value));
                    setProofApproved(false);
                  }}
                  aria-label={isVi ? "Độ lệch đăng ký trục mực" : "Ink drum registration shift"}
                  className="w-24 accent-[var(--folio-accent)] cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Selected Works Archive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STUDIO_WORKS.map((work) => {
              const active = work.id === selected.id;
              return (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => {
                    playSound("page-turn", 0.22);
                    setSelectedId(work.id);
                    setProofApproved(false);
                  }}
                  aria-pressed={active}
                  className={cn(
                    "folio-focus text-left p-3.5 border rounded-[var(--folio-radius-sm)] transition-colors cursor-pointer space-y-2",
                    active
                      ? "bg-[var(--folio-surface-alt)] border-[var(--folio-accent)]"
                      : "bg-[var(--folio-surface)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-3 w-3 rounded-full border border-black/25"
                        style={{ backgroundColor: work.inkA }}
                        aria-hidden="true"
                      />
                      <span
                        className="h-3 w-3 rounded-full border border-black/25"
                        style={{ backgroundColor: work.inkB }}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] tabular-nums">
                      ${work.unitPrice.toFixed(2)}/{isVi ? "bản" : "ea"}
                    </span>
                  </div>
                  <div className="folio-font-display text-sm font-bold text-[var(--folio-fg)] leading-snug">
                    {isVi ? work.titleVi : work.titleEn}
                  </div>
                  <div className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                    {isVi ? work.formatVi : work.formatEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Print Run Commission Calculator & Proof Approval */}
        <div className="lg:col-span-5 folio-sheet p-5 space-y-5">
          <div className="space-y-1 pb-3 border-b border-[var(--folio-rule)]">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "ĐẶT IN ẤN PHẨM & THIỆP" : "COMMISSION & PRINT RUN DESK"}
            </span>
            <h4 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Báo giá in 2 trục màu" : "2-Drum Print Estimator"}
            </h4>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-2">
            <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] block">
              {isVi ? "Số lượng bản in" : "Edition Quantity"}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {QUANTITY_TIERS.map((tier) => (
                <Button
                  key={tier}
                  size="sm"
                  variant={quantity === tier ? "primary" : "outline"}
                  onClick={() => {
                    playSound("ink-click", 0.2);
                    setQuantity(tier);
                    setProofApproved(false);
                  }}
                >
                  {tier}
                </Button>
              ))}
            </div>
          </div>

          {/* Paper Weight Selector */}
          <div className="space-y-2">
            <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] block">
              {isVi ? "Định lượng giấy cotton" : "Uncoated Paper Stock"}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(["150gsm", "240gsm"] as const).map((weight) => (
                <button
                  key={weight}
                  type="button"
                  onClick={() => {
                    playSound("ink-click", 0.2);
                    setPaperWeight(weight);
                    setProofApproved(false);
                  }}
                  aria-pressed={paperWeight === weight}
                  className={cn(
                    "folio-focus p-2.5 text-left border rounded-[var(--folio-radius-sm)] transition-colors cursor-pointer",
                    paperWeight === weight
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                      : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
                  )}
                >
                  <div className="folio-font-mono text-xs font-bold">{weight}</div>
                  <div className="text-[11px] opacity-90">
                    {weight === "240gsm"
                      ? isVi
                        ? "Bìa thiệp dày"
                        : "Heavy Card Stock"
                      : isVi
                        ? "Áp phích / Tờ rơi"
                        : "Poster / Zine Sheet"}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Job Ticket Summary */}
          <dl className="folio-inset p-4 space-y-2 folio-font-mono text-xs tabular-nums">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--folio-muted)]">{isVi ? "Mực 2 trục" : "2-Drum Inks"}</dt>
              <dd className="text-[var(--folio-fg)] text-right">
                {selected.inkALabel} + {selected.inkBLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--folio-muted)]">{isVi ? "Phí ra khuôn Master" : "Master Stencil Setup"}</dt>
              <dd className="text-[var(--folio-fg)]">${setupFee.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--folio-muted)]">{isVi ? "Số lượng × Giấy" : "Run × Paper"}</dt>
              <dd className="text-[var(--folio-fg)]">
                {quantity} · {paperWeight}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-2 border-t border-[var(--folio-rule)] text-sm font-bold">
              <dt className="text-[var(--folio-fg)]">{isVi ? "Ước tính xưởng in" : "Estimated Press Total"}</dt>
              <dd className="text-[var(--folio-accent)]">${estimatedTotal.toLocaleString("en-US")}</dd>
            </div>
          </dl>

          <div className="flex flex-col items-start gap-3">
            <StampButton
              stampText={isVi ? "ĐÃ DUYỆT BẢN IN" : "PROOF APPROVED"}
              inkColor="success"
              stamped={proofApproved}
              onStamp={() => setProofApproved(true)}
            >
              {isVi ? "Đóng dấu duyệt bản in thử" : "Approve & Queue Press Run"}
            </StampButton>
            {proofApproved && (
              <p
                role="status"
                className="folio-font-mono text-[11px] text-[var(--folio-success)]"
              >
                {isVi
                  ? `✓ Đã ghi phiếu xưởng #RISO-${quantity} (${selected.inkALabel} + ${selected.inkBLabel}).`
                  : `✓ Job ticket #RISO-${quantity} queued (${selected.inkALabel} + ${selected.inkBLabel}).`}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
