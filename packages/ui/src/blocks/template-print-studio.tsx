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
import { SegmentedControl } from "../components/segmented-control";
import { EditionStepper } from "../components/number-stepper";
import { InkStatusDot } from "../components/status-dot";
import { useFolio } from "../provider/FolioProvider";
import type { RisoLayerMode } from "../lib/halftone";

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

const DOT_PITCHES = [
  { px: 5, lpi: "85 LPI", labelEn: "Fine", labelVi: "Mịn" },
  { px: 7, lpi: "65 LPI", labelEn: "Classic", labelVi: "Chuẩn" },
  { px: 10, lpi: "45 LPI", labelEn: "Poster", labelVi: "Áp phích" },
] as const;

type PaperStockId = "150gsm" | "240gsm" | "300gsm-kraft";

const PAPER_STOCKS: readonly {
  id: PaperStockId;
  code: string;
  multiplier: number;
  labelEn: string;
  labelVi: string;
}[] = [
  { id: "150gsm", code: "150gsm", multiplier: 1, labelEn: "Munken Poster", labelVi: "Áp phích Munken" },
  { id: "240gsm", code: "240gsm", multiplier: 1.25, labelEn: "Cotton Card", labelVi: "Bìa thiệp Cotton" },
  { id: "300gsm-kraft", code: "300gsm", multiplier: 1.38, labelEn: "Kraft Folded", labelVi: "Thiệp Kraft gập" },
];

export function TemplatePrintStudioPortfolio({
  locale = "en",
  className,
}: {
  locale?: "en" | "vi";
  className?: string;
}) {
  const isVi = locale === "vi";
  const localeTag = isVi ? "vi-VN" : "en-US";
  const { playSound } = useFolio();
  const [selectedId, setSelectedId] = React.useState<string>(STUDIO_WORKS[0].id);
  const [quantity, setQuantity] = React.useState<number>(100);
  const [offsetX, setOffsetX] = React.useState<number>(3);
  const [dotSpacing, setDotSpacing] = React.useState<number>(7);
  const [layerMode, setLayerMode] = React.useState<RisoLayerMode>("overprint");
  const [paperWeight, setPaperWeight] = React.useState<PaperStockId>("240gsm");
  const [proofApproved, setProofApproved] = React.useState<boolean>(false);

  const usd = React.useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [localeTag],
  );
  const usdRound = React.useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }),
    [localeTag],
  );

  const selected = STUDIO_WORKS.find((w) => w.id === selectedId) ?? STUDIO_WORKS[0];
  const stockSpec = PAPER_STOCKS.find((s) => s.id === paperWeight) ?? PAPER_STOCKS[1];
  const pitchSpec = DOT_PITCHES.find((p) => p.px === dotSpacing) ?? DOT_PITCHES[1];
  const volumeDiscount = quantity >= 500 ? 0.72 : quantity >= 250 ? 0.82 : quantity >= 100 ? 0.92 : 1;
  const setupFee = 28;
  const estimatedTotal = Math.round(
    setupFee + selected.unitPrice * quantity * stockSpec.multiplier * volumeDiscount,
  );
  const effectiveUnit = estimatedTotal / Math.max(1, quantity);

  return (
    <div className={cn("folio-sheet p-4 sm:p-6 space-y-6", className)}>
      {/* Studio Masthead Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[var(--folio-rule)]">
        <div className="space-y-1 min-w-0">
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
              ? "Chọn ấn phẩm trong hồ sơ xưởng để tách riêng từng trục mực (Trục 1 · Trục 2 · Chồng Overprint), chỉnh mật độ chấm halftone, độ lệch đăng ký và tính báo giá in thiệp/áp phích."
              : "Inspect live 2-drum halftone passes (Drum 1 · Drum 2 · Multiply Overprint), tune screen pitch and misregistration, and price a greeting card or poster run."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="outline">RZ 390 · 2-DRUM</Badge>
          <InkStatusDot
            status="approved"
            appearance="stamp-pulse"
            size="sm"
            label={isVi ? "Mở nhận in" : "Press open"}
          />
        </div>
      </div>

      {/* Main Split — flat hairline divider inside single outer sheet (max 2 surface layers) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 lg:divide-x lg:divide-[var(--folio-rule)] items-start">
        {/* Left: Live Interactive 2-Color Risograph Print Proof */}
        <div className="lg:col-span-7 lg:pr-6 min-w-0 space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--folio-rule)]">
              <div className="flex flex-wrap items-center gap-2 folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                <span className="inline-flex items-center" aria-hidden="true">
                  <span
                    className="inline-block h-3.5 w-3.5 rounded-full border border-[var(--folio-border)]/40"
                    style={{ backgroundColor: selected.inkA }}
                  />
                  <span
                    className="inline-block h-3.5 w-3.5 -ml-1.5 rounded-full border border-[var(--folio-border)]/40 mix-blend-multiply"
                    style={{ backgroundColor: selected.inkB }}
                  />
                </span>
                <span>{selected.inkALabel}</span>
                <span>×</span>
                <span>{selected.inkBLabel}</span>
              </div>
              <span className="folio-num folio-font-mono text-[11px] text-[var(--folio-muted)]">
                {selected.year} · ED. {selected.runSize} · {pitchSpec.lpi}
              </span>
            </div>

            {/* 2-Drum Pass Inspector Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <SegmentedControl<RisoLayerMode>
                size="sm"
                value={layerMode}
                onValueChange={(next) => setLayerMode(next)}
                ariaLabel={isVi ? "Chọn trục mực hiển thị" : "Select ink drum pass"}
                options={[
                  { value: "overprint", label: isVi ? "Chồng 2 trục" : "Overprint" },
                  { value: "drum-a", label: isVi ? "Trục 1" : "Pass 1" },
                  { value: "drum-b", label: isVi ? "Trục 2" : "Pass 2" },
                ]}
              />

              <SegmentedControl<string>
                size="sm"
                value={String(dotSpacing)}
                onValueChange={(next) => setDotSpacing(Number(next))}
                ariaLabel={isVi ? "Mật độ chấm halftone" : "Halftone dot pitch"}
                options={DOT_PITCHES.map((pitch) => ({
                  value: String(pitch.px),
                  label: isVi ? pitch.labelVi : pitch.labelEn,
                }))}
              />
            </div>

            <RisographDuotoneCanvas
              motif={selected.motif}
              paperColor={selected.paper}
              inkA={selected.inkA}
              inkB={selected.inkB}
              dotSpacing={dotSpacing}
              layerMode={layerMode}
              offsetX={offsetX}
              offsetY={Math.max(1, Math.round(offsetX * 0.65))}
              caption={`${selected.inkALabel} × ${selected.inkBLabel} · ${pitchSpec.lpi} · REG (${offsetX}px)`}
              showExport
              frameless
              className="w-full"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--folio-rule)]">
              <div className="space-y-0.5 min-w-0">
                <h4 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                  {isVi ? selected.titleVi : selected.titleEn}
                </h4>
                <p className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  {isVi ? selected.formatVi : selected.formatEn}
                </p>
              </div>
              <label className="inline-flex items-center gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)] folio-num">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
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
                    "folio-focus text-left p-3 border rounded-[var(--folio-radius-inner)] transition-colors cursor-pointer space-y-1.5",
                    active
                      ? "bg-[var(--folio-surface-alt)] border-[var(--folio-accent)]"
                      : "bg-[var(--folio-surface)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center" aria-hidden="true">
                      <span
                        className="h-3 w-3 rounded-full border border-[var(--folio-border)]/40"
                        style={{ backgroundColor: work.inkA }}
                      />
                      <span
                        className="h-3 w-3 -ml-1 rounded-full border border-[var(--folio-border)]/40 mix-blend-multiply"
                        style={{ backgroundColor: work.inkB }}
                      />
                    </span>
                    <span className="folio-num folio-font-mono text-[11px] text-[var(--folio-muted)]">
                      {usd.format(work.unitPrice)}/{isVi ? "bản" : "ea"}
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

        {/* Right: Print Run Commission Calculator & Press Dossier */}
        <div className="lg:col-span-5 lg:pl-6 min-w-0 space-y-5">
          <div className="space-y-1 pb-3 border-b border-[var(--folio-rule)]">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "ĐẶT IN ẤN PHẨM & THIỆP" : "COMMISSION & PRINT RUN DESK"}
            </span>
            <h4 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Báo giá in 2 trục màu" : "2-Drum Print Estimator"}
            </h4>
          </div>

          {/* 3-Tile Press Dossier KPI Strip */}
          <div className="grid grid-cols-3 gap-2 folio-num">
            <div className="folio-well p-3 text-center">
              <div className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                {quantity}
              </div>
              <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "BẢN IN" : "COPIES"}
              </div>
            </div>
            <div className="folio-well p-3 text-center">
              <div className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                {pitchSpec.lpi.split(" ")[0]}
              </div>
              <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                LPI
              </div>
            </div>
            <div className="folio-well p-3 text-center">
              <div className="folio-font-display text-lg font-bold text-[var(--folio-accent)]">
                {usd.format(effectiveUnit)}
              </div>
              <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "MỖI BẢN" : "UNIT"}
              </div>
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="space-y-2">
            <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] block">
              {isVi ? "Số lượng bản in" : "Edition Quantity"}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <EditionStepper
                value={quantity}
                min={25}
                max={1000}
                step={25}
                unit={isVi ? "bản" : "pcs"}
                label={isVi ? "Số lượng bản in" : "Edition quantity"}
                decrementLabel={isVi ? "Giảm số bản" : "Decrease copies"}
                incrementLabel={isVi ? "Tăng số bản" : "Increase copies"}
                onValueChange={(next) => {
                  setQuantity(next);
                  setProofApproved(false);
                }}
              />
            </div>
          </div>

          {/* Paper Stock Selector */}
          <div className="space-y-2">
            <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] block">
              {isVi ? "Định lượng & dòng giấy in" : "Uncoated Paper Stock"}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {PAPER_STOCKS.map((stock) => (
                <button
                  key={stock.id}
                  type="button"
                  onClick={() => {
                    playSound("ink-click", 0.2);
                    setPaperWeight(stock.id);
                    setProofApproved(false);
                  }}
                  aria-pressed={paperWeight === stock.id}
                  className={cn(
                    "folio-focus p-2.5 text-left border rounded-[var(--folio-radius-inner)] transition-colors cursor-pointer",
                    paperWeight === stock.id
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                      : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]",
                  )}
                >
                  <div className="folio-num folio-font-mono text-xs font-bold">{stock.code}</div>
                  <div className="text-[11px] opacity-90 leading-snug mt-0.5">
                    {isVi ? stock.labelVi : stock.labelEn}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Job Ticket Summary */}
          <dl className="folio-well p-4 space-y-2 folio-font-mono text-xs folio-num">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--folio-muted)]">{isVi ? "Mực 2 trục" : "2-Drum Inks"}</dt>
              <dd className="text-[var(--folio-fg)] text-right">
                {selected.inkALabel} × {selected.inkBLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--folio-muted)]">{isVi ? "Phí ra khuôn Master" : "Master Stencil Setup"}</dt>
              <dd className="text-[var(--folio-fg)]">{usd.format(setupFee)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--folio-muted)]">{isVi ? "Số lượng × Giấy" : "Run × Paper"}</dt>
              <dd className="text-[var(--folio-fg)]">
                {quantity} · {stockSpec.code}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-2 border-t border-[var(--folio-rule)] text-sm font-bold">
              <dt className="text-[var(--folio-fg)]">{isVi ? "Ước tính xưởng in" : "Estimated Press Total"}</dt>
              <dd className="text-[var(--folio-accent)]">{usdRound.format(estimatedTotal)}</dd>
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
                  ? `✓ Đã ghi phiếu xưởng #RISO-${quantity} (${selected.inkALabel} × ${selected.inkBLabel} · ${stockSpec.code}).`
                  : `✓ Job ticket #RISO-${quantity} queued (${selected.inkALabel} × ${selected.inkBLabel} · ${stockSpec.code}).`}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
