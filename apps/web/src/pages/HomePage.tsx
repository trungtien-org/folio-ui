import * as React from "react";
import {
  AvatarGroup,
  Badge,
  BlueprintFrame,
  Button,
  CodeBlock,
  CopyField,
  DropCapArticle,
  EditionStepper,
  EditorialColumn,
  EditorialGrid,
  EditorialMasthead,
  EditorialRating,
  FieldNotebookEntry,
  FloatingActionBar,
  FolioProvider,
  InkMeter,
  InkSparkline,
  InkStatusDot,
  InlineEdit,
  MarginCallout,
  MarginNote,
  MarginNoteContainer,
  PerforatedTicket,
  ReceiptSlip,
  RisographDuotoneCanvas,
  SegmentedControl,
  StampButton,
  WashiNote,
  WaxSeal,
  ArrowRightIcon,
  useFolio,
  type FolioTheme,
} from "@trungtien-org/folio-ui";
import { COPY, type Locale, type RouteId } from "../i18n/translations";

function EditorialMicroCraftWorkbench({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [stage, setStage] = React.useState<"draft" | "proofing" | "press">("proofing");
  const [issueTitle, setIssueTitle] = React.useState(
    isVi ? "Số 24 — Nghệ Thuật Vi Tương Tác In Ấn" : "Issue 24 — Tactile Micro-Craft Press",
  );
  const [copies, setCopies] = React.useState(150);
  const [rating, setRating] = React.useState(4.5);
  const [checkedIds, setCheckedIds] = React.useState<string[]>([]);
  const [actionMsg, setActionMsg] = React.useState("");

  const proofRows = [
    { id: "r1", title: isVi ? "Trang bìa Riso Hồng × Xanh" : "Cover proof — Pink × Blue" },
    { id: "r2", title: isVi ? "Chuyên mục chữ Việt Newsreader" : "Vietnamese serif feature spread" },
    { id: "r3", title: isVi ? "Phụ trương bản vẽ Cyanotype 1:1" : "Cyanotype drafting insert 1:1" },
  ];

  const toggleRow = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setActionMsg("");
  };

  const tag = isVi ? "vi-VN" : "en-US";
  const usd = new Intl.NumberFormat(tag, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const runEstimate = Math.round(28 + copies * 3.6);

  return (
    <section id="micro-craft-workbench" className="space-y-5">
      <div className="border-b-2 border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "01B · BÀN BIÊN TẬP VI TƯƠNG TÁC (V2.4)" : "01B · EDITORIAL MICRO-CRAFT WORKBENCH (V2.4)"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "12 Micro-Components In Ấn Chạy Phối Hợp" : "12 Tactile Micro-Components Working Together"}
          </h2>
        </div>
        <Badge variant="accent">{isVi ? "MỚI V2.4 · 12 MỤC" : "NEW V2.4 · 12 ITEMS"}</Badge>
      </div>

      <div className="folio-sheet p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 lg:divide-x lg:divide-[var(--folio-rule)]">
          {/* Left editorial desk */}
          <div className="lg:col-span-7 lg:pr-6 min-w-0 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedControl
                size="sm"
                value={stage}
                onValueChange={setStage}
                ariaLabel={isVi ? "Giai đoạn chế bản" : "Edition stage"}
                options={[
                  { value: "draft", label: isVi ? "Bản thảo" : "Draft" },
                  { value: "proofing", label: isVi ? "Hiệu đính" : "Proofing" },
                  { value: "press", label: isVi ? "Chế bản" : "Ready" },
                ]}
              />
              <InkStatusDot
                status={stage === "draft" ? "draft" : stage === "proofing" ? "proofing" : "approved"}
                label={
                  stage === "draft"
                    ? isVi ? "Đang soạn" : "Drafting"
                    : stage === "proofing"
                      ? isVi ? "Đang hiệu đính" : "Proofing live"
                      : isVi ? "Sẵn sàng lên máy" : "Ready for press"
                }
              />
            </div>

            <div className="space-y-1.5">
              <span className="block mb-1 folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "Nhấn tiêu đề để sửa tại chỗ" : "Click headline to edit inline"}
              </span>
              <InlineEdit
                as="h2"
                value={issueTitle}
                label={isVi ? "Tiêu đề số báo" : "Issue headline"}
                editHint={isVi ? "Nhấn để sửa" : "Click to edit"}
                saveLabel={isVi ? "Lưu" : "Save"}
                cancelLabel={isVi ? "Hủy" : "Cancel"}
                onSave={setIssueTitle}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-[var(--folio-rule)]">
              <div className="space-y-1">
                <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Ban biên tập" : "Editorial desk"}
                </span>
                <AvatarGroup
                  max={4}
                  ariaLabel={isVi ? "Ban biên tập" : "Editorial desk"}
                  items={[
                    { id: "a", name: "Minh Anh", role: "Art Dir", tone: "accent" },
                    { id: "b", name: "Quốc Bảo", role: "Press", tone: "ink2" },
                    { id: "c", name: "Lan Chi", role: "Type", tone: "ink3" },
                    { id: "d", name: "Hải Đăng", role: "Ink", tone: "neutral" },
                    { id: "e", name: "Thu Hà", role: "Copy" },
                    { id: "f", name: "Đức Huy", role: "Bindery" },
                    { id: "g", name: "Khánh Vy", role: "Proof" },
                  ]}
                />
              </div>

              <div className="space-y-1">
                <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Điểm bản in thử" : "Proof rating"}
                </span>
                <EditorialRating
                  value={rating}
                  onValueChange={setRating}
                  allowHalf
                  glyph="seal"
                  label={isVi ? "Điểm bản in thử" : "Proof rating"}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <EditionStepper
                value={copies}
                min={25}
                max={1000}
                step={25}
                unit={isVi ? "bản" : "pcs"}
                label={isVi ? "Số lượng bản in" : "Print run"}
                decrementLabel={isVi ? "Giảm số bản" : "Decrease copies"}
                incrementLabel={isVi ? "Tăng số bản" : "Increase copies"}
                onValueChange={setCopies}
              />
              <div className="folio-well px-3 py-2 text-right folio-num">
                <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  {isVi ? "Ước tính lô in" : "Run estimate"}
                </div>
                <div className="folio-font-display text-lg font-bold text-[var(--folio-accent)]">
                  {usd.format(runEstimate)}
                </div>
              </div>
            </div>

            <MarginCallout
              variant="editorial"
              kicker={isVi ? "GHI CHÚ HIỆU ĐÍNH" : "PROOF NOTE"}
            >
              {isVi
                ? "Chọn các dòng mục lục bên phải để kích hoạt thanh thao tác hàng loạt FloatingActionBar."
                : "Tick proof sheets on the right to summon the FloatingActionBar bulk toolbar."}
            </MarginCallout>
          </div>

          {/* Right metrics & batch actions */}
          <div className="lg:col-span-5 lg:pl-6 min-w-0 space-y-5">
            <InkSparkline
              label={isVi ? "Sản lượng 7 ngày" : "7-day press output"}
              unit={isVi ? "bản" : "sheets"}
              tone="accent"
              data={[
                { label: isVi ? "T2" : "Mon", value: 120 },
                { label: isVi ? "T3" : "Tue", value: 148 },
                { label: isVi ? "T4" : "Wed", value: 136 },
                { label: isVi ? "T5" : "Thu", value: 185 },
                { label: isVi ? "T6" : "Fri", value: 210 },
                { label: isVi ? "T7" : "Sat", value: 242 },
                { label: isVi ? "CN" : "Sun", value: 310 },
              ]}
            />

            <div className="space-y-3 pt-1 border-t border-[var(--folio-rule)]">
              <InkMeter
                size="sm"
                label={isVi ? "Mực Đậu Nành Hồng" : "Fluorescent Pink Ink"}
                value={82}
                low={25}
                high={60}
                optimum={90}
              />
              <InkMeter
                size="sm"
                label={isVi ? "Giấy Cotton 140gsm" : "Cotton Paper 140gsm"}
                value={42}
                low={25}
                high={60}
                optimum={90}
              />
            </div>

            <CopyField
              compact
              prefix="$"
              label={isVi ? "Lệnh cài nhanh" : "Quick add command"}
              value="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/segmented-control.json"
              copyLabel={isVi ? "Chép" : "Copy"}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
            />

            <div className="pt-2 border-t border-[var(--folio-rule)] space-y-1.5">
              <span className="block folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                {isVi ? "Mục lục kiểm duyệt" : "Proof checklist"}
              </span>
              {proofRows.map((row) => (
                <label
                  key={row.id}
                  className="flex items-center gap-2.5 py-1 text-sm text-[var(--folio-fg)] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={checkedIds.includes(row.id)}
                    onChange={() => toggleRow(row.id)}
                    className="h-4 w-4 accent-[var(--folio-accent)]"
                  />
                  <span>{row.title}</span>
                </label>
              ))}
              {actionMsg && (
                <p role="status" className="folio-font-mono text-[11px] text-[var(--folio-success)] pt-1">
                  ✓ {actionMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <FloatingActionBar
        open={checkedIds.length > 0}
        count={checkedIds.length}
        position="fixed"
        onClear={() => setCheckedIds([])}
        clearLabel={isVi ? "Bỏ chọn" : "Clear selection"}
        countLabel={(n) => (isVi ? `Đã chọn ${n} tờ` : `${n} sheets selected`)}
        actions={[
          {
            id: "pdf",
            label: isVi ? "Xuất PDF" : "Export PDF",
            onSelect: () => {
              setActionMsg(isVi ? `Đã xuất ${checkedIds.length} tờ in.` : `Exported ${checkedIds.length} sheets.`);
              setCheckedIds([]);
            },
          },
          {
            id: "approve",
            label: isVi ? "Đóng dấu duyệt" : "Approve",
            variant: "accent",
            onSelect: () => {
              setActionMsg(isVi ? `Đã duyệt ${checkedIds.length} tờ in.` : `Approved ${checkedIds.length} sheets.`);
              setCheckedIds([]);
            },
          },
        ]}
      />
    </section>
  );
}

function HeroMaterialPlate({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { theme } = useFolio();

  if (theme === "broadsheet") {
    return (
      <div className="space-y-4">
        <div className="folio-sheet p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--folio-border)] pb-2 folio-font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--folio-accent)] font-semibold">
            <span>{isVi ? "CHUYÊN MỤC · ẤN BẢN ĐẶC BIỆT" : "FRONT PAGE · SPECIAL EDITION"}</span>
            <span>NO. 22</span>
          </div>
          <DropCapArticle
            kicker={isVi ? "BÁO IN EDITORIAL · KHÔNG BÓNG ĐỔ · KẺ ĐÔI" : "ARCHIVAL NEWSPRINT · ZERO SHADOW · DOUBLE RULES"}
            headline={
              isVi
                ? "Sự tĩnh tại của con chữ Serif trên nền giấy báo không tráng phủ"
                : "The quiet authority of broadsheet typography on archival stock"
            }
            byline={isVi ? "Ban Biên Tập Folio · Sài Gòn & London" : "Folio Press Desk · Saigon & London"}
            readingTime="0px radius"
          >
            <p className="text-sm leading-relaxed">
              {isVi
                ? "Mọi hộp thoại và nút bấm đều tuân thủ kỷ luật lưới báo in: kẻ đôi 4px double phía trên, đường kẻ mảnh hairline chia cột và hoàn toàn không đổ bóng."
                : "Every surface obeys print broadsheet discipline: double-rule top headers, hairline column dividers, generous serif leading, and strictly zero drop shadows."}
            </p>
          </DropCapArticle>
        </div>
        <div className="border-t-2 border-b border-[var(--folio-border)] py-3 px-1 flex items-center justify-between folio-font-serif italic text-xs text-[var(--folio-muted)]">
          <span>{isVi ? "“Bố cục báo chí, không phải thẻ SaaS.”" : "“Editorial newspaper columns, never generic SaaS boxes.”"}</span>
          <span className="folio-font-mono not-italic text-[11px] uppercase tracking-widest">90 GSM</span>
        </div>
      </div>
    );
  }

  if (theme === "notebook") {
    return (
      <div className="space-y-5">
        <FieldNotebookEntry
          date="29 DEC"
          weekday="TUE"
          location="MIDORI MD · 24PX GRID"
          pageNo="no. 0029 · p. 1"
          title={isVi ? "Ghi chép xưởng giấy Nhật Bản" : "Japanese Stationery Field Entry"}
          highlight={isVi ? "Lưới chấm 24px · Lề đỏ dọc · Gáy khâu chỉ" : "24px Dot-Grid · Red Margin Rule · Stitched Spine"}
          tags={["dot-grid", "washi", "margin-rule"]}
        >
          {isVi
            ? "Trang giấy kem với lưới chấm 24px, đường kẻ lề đỏ dọc bên trái, gáy khâu chỉ và vệt bút dạ quang dịu mắt giúp ghi chú kỹ thuật ấm áp như sổ tay Hobonichi."
            : "Warm cream stock with a true 24px dot-grid, vertical red margin rule, stitched spine seam, and translucent highlighter sweeps inspired by Midori MD & Hobonichi Techo."}
        </FieldNotebookEntry>
        <WashiNote
          label={isVi ? "BĂNG KEO WASHI THỦ CÔNG" : "TRANSLUCENT WASHI TAPE"}
          tapeColor="ink2"
          tilt="right"
        >
          <span className="folio-highlight font-semibold">
            {isVi ? "Bút dạ quang + băng keo sọc chéo" : "Highlighter sweep + diagonal washi tape"}
          </span>{" "}
          {isVi
            ? "được tích hợp trực tiếp vào hệ thống thẻ và tiêu đề của chế độ Notebook."
            : "are woven natively into every card, badge, and masthead across Notebook mode."}
        </WashiNote>
      </div>
    );
  }

  if (theme === "blueprint") {
    return (
      <BlueprintFrame
        drawingNo="DWG-001"
        title={isVi ? "BẢN VẼ KỸ THUẬT FOLIO SYSTEM" : "FOLIO COMPONENT ARCHITECTURE SHEET"}
        scale="1:1"
        revision="REV 2.4"
        architect="CYANOTYPE LAB"
      >
        <div className="space-y-4">
          <div className="folio-well p-3 bg-[var(--folio-bg)]/45">
            <svg
              viewBox="0 0 360 165"
              className="w-full h-auto text-[var(--folio-fg)]"
              role="img"
              aria-label="Blueprint architectural drafting diagram"
            >
              <line x1="24" y1="22" x2="336" y2="22" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 3" />
              <line x1="24" y1="16" x2="24" y2="28" stroke="currentColor" strokeWidth="1.5" />
              <line x1="336" y1="16" x2="336" y2="28" stroke="currentColor" strokeWidth="1.5" />
              <text x="180" y="17" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                312.0 MM · 2-TIER GRID (16PX / 80PX)
              </text>

              <rect x="24" y="36" width="312" height="106" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <rect x="44" y="54" width="118" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <line x1="44" y1="74" x2="162" y2="74" stroke="currentColor" strokeOpacity="0.6" />
              <circle cx="103" cy="99" r="18" fill="none" stroke="var(--folio-accent)" strokeWidth="1.5" />
              <line x1="80" y1="99" x2="126" y2="99" stroke="var(--folio-accent)" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="103" y1="76" x2="103" y2="122" stroke="var(--folio-accent)" strokeWidth="1" strokeDasharray="3 2" />

              <rect x="180" y="54" width="136" height="30" fill="none" stroke="currentColor" strokeOpacity="0.8" />
              <text x="188" y="73" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                4× L-CORNER CROP
              </text>
              <rect x="180" y="94" width="136" height="30" fill="none" stroke="var(--folio-accent)" strokeWidth="1.2" />
              <text x="188" y="113" fill="var(--folio-accent)" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                0PX · 100% MONO
              </text>

              <text x="24" y="156" fill="currentColor" fillOpacity="0.7" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                PROJ: FOLIO-UI V2.4
              </text>
              <text x="336" y="156" textAnchor="end" fill="var(--folio-accent)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                PRUSSIAN CYANOTYPE #0A3666
              </text>
            </svg>
          </div>
          <p className="folio-font-mono text-xs leading-relaxed text-[var(--folio-muted)]">
            {isVi
              ? "Lưới tọa độ kiến trúc 2 tầng (16px + 80px), 4 dấu cắt góc L-mark ở mọi thẻ và 100% chữ kỹ thuật monospace IBM Plex Mono."
              : "Two-tier architectural drafting grid (16px + 80px), 4 L-shaped corner crop marks on every card, and 100% IBM Plex Mono drafting typography."}
          </p>
        </div>
      </BlueprintFrame>
    );
  }

  if (theme === "zine") {
    return (
      <div className="space-y-5">
        <div className="folio-sheet folio-zine-tilt-right p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block bg-[var(--folio-fg)] text-[var(--folio-surface)] px-2 py-0.5 folio-font-mono text-[11px] font-bold uppercase tracking-widest">
                {isVi ? "PHOTOCOPY CUT & PASTE" : "DIY PHOTOCOPY COLLAGE"}
              </span>
              <h3 className="folio-font-display text-2xl font-extrabold uppercase mt-2 leading-tight">
                {isVi ? "Xưởng In Zine Thủ Công #05" : "Underground Kraft Press #05"}
              </h3>
            </div>
            <span className="folio-rubber-stamp text-[11px] text-[var(--folio-accent)] rotate-6 shrink-0">
              STAMP · OK
            </span>
          </div>

          <div className="folio-perforated-line" />

          <p className="text-xs leading-relaxed text-[var(--folio-muted)]">
            {isVi
              ? "Giấy kraft tái chế có hạt thô, viền mực đen dày 2px, bóng cắt dán cứng offset 5px, độ nghiêng thủ công nhẹ và dấu mộc cao su đỏ."
              : "Coarse recycled kraft stock, thick 2px black photocopy ink borders, hard 5px offset shadows, subtle hand-cut tilt, perforated tear seams, and vermilion rubber stamps."}
          </p>
        </div>

        <ReceiptSlip
          storeName="FOLIO DIY ZINE DISTRO"
          items={[
            { label: "Kraft Cover 160gsm", qty: 1, amount: "$4.00" },
            { label: "Perforated Ticket Stub", qty: 2, amount: "$2.50" },
          ]}
          total="$6.50"
          paidStamp="ZINE STAMP"
          className="w-full"
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <RisographDuotoneCanvas
        width={460}
        height={340}
        motif="botanical"
        inkA="#FF48B0"
        inkB="#3255A4"
        inkC="#FFB511"
        dotSpacing={7}
        offsetX={4}
        offsetY={2}
        caption={
          isVi
            ? "Bản tách 3 trục mực Riso (Hồng #FF48B0 × Xanh #3255A4 × Vàng #FFB511)"
            : "Live 3-Drum Risograph Halftone (Pink #FF48B0 × Blue #3255A4 × Sunflower)"
        }
        showExport
        frameless
        className="w-full"
      />
      <WashiNote
        label={isVi ? "NGUYÊN LÝ IN LỤA RISO" : "RISOGRAPH REGISTRATION CRAFT"}
        tapeColor="accent"
        tilt="right"
      >
        {isVi
          ? "Bóng lệch bản in 2 lớp thật (Xanh +5px / Hồng -2px), dải chấm bi halftone và hạt giấy SVG 180×180 siêu nhẹ không lag GPU."
          : "True dual-layer soy-ink registration offset (+5px Medium Blue / -2px Fluorescent Pink), halftone screens, and GPU-safe 180×180 tiled SVG paper grain."}
      </WashiNote>
    </div>
  );
}

export function HomePage({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (route: RouteId) => void;
}) {
  const c = COPY[locale];
  const isVi = locale === "vi";
  const { theme, setTheme, mode, setMode, playSound } = useFolio();

  const copyLabel = isVi ? "Sao chép" : "Copy";
  const copiedLabel = isVi ? "Đã chép ✓" : "Copied ✓";
  const wrapLabel = isVi ? "Xuống dòng" : "Wrap";

  const applyMaterial = (next: FolioTheme, preferredMode?: "light" | "dark") => {
    setTheme(next);
    if (preferredMode) {
      setMode(preferredMode);
    }
    playSound("page-turn", 0.3);
  };

  return (
    <div className="space-y-14">
      {/* Editorial Hero Press Front — layout structure adapts authentically per material */}
      <section className="space-y-8">
        <EditorialMasthead
          publication={
            theme === "blueprint"
              ? isVi
                ? "FOLIO UI · BẢN VẼ KỸ THUẬT"
                : "FOLIO UI · TECHNICAL DRAFTING"
              : theme === "broadsheet"
                ? isVi
                  ? "NHẬT BÁO FOLIO · ẤN BẢN IN"
                  : "THE FOLIO BROADSHEET"
                : theme === "notebook"
                  ? isVi
                    ? "SỔ TAY FOLIO · MIDORI STUDIO"
                    : "FOLIO FIELD NOTEBOOK"
                  : theme === "zine"
                    ? isVi
                      ? "TẠP CHÍ ZINE FOLIO · DIY PRESS"
                      : "FOLIO DIY KRAFT ZINE"
                    : isVi
                      ? "FOLIO UI · XƯỞNG IN RISO"
                      : "FOLIO UI · RISOGRAPH PRESS"
          }
          issue={c.editionTag}
          dateline={isVi ? "5 ẤN PHẨM GIẤY × SÁNG / TỐI" : "5 PRINT ARTIFACTS × LIGHT / DARK"}
          edition="MIT OPEN SOURCE"
        />

        {/* Material-Specific Hero Layout Wrapper (max 2 bordered surface layers) */}
        <div
          className={
            theme === "broadsheet"
              ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--folio-border)] items-start border-b border-[var(--folio-border)] pb-8"
              : "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          }
        >
          {/* Left Hero Column */}
          <div
            className={
              theme === "broadsheet"
                ? "lg:col-span-7 lg:pr-8 min-w-0 space-y-6"
                : theme === "zine"
                  ? "lg:col-span-7 lg:order-2 min-w-0 space-y-6"
                  : "lg:col-span-7 min-w-0 space-y-6"
            }
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-3 border-b border-[var(--folio-rule)] folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
              <span className="text-[var(--folio-accent)] font-semibold">
                {isVi ? "KHÔNG PIXEL ART" : "ZERO PIXEL ART"}
              </span>
              <span className="folio-num">{isVi ? "118 MỤC CHẠY THẬT" : "118 LIVE ITEMS"}</span>
              <span>{isVi ? "5 CHẤT LIỆU GIẤY" : "5 ARTIFACTS"}</span>
              <span className="folio-num">{isVi ? "52 BIỂU TƯỢNG MỰC" : "52 INK ICONS"}</span>
            </div>

            <h1
              className={`folio-font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.08] tracking-tight text-[var(--folio-fg)] ${
                theme === "blueprint"
                  ? "uppercase tracking-wider text-3xl sm:text-4xl"
                  : theme === "zine"
                    ? "uppercase font-extrabold"
                    : ""
              }`}
            >
              {c.heroTitle}
            </h1>

            <p className="folio-font-serif text-lg leading-relaxed text-[var(--folio-muted)] max-w-2xl">
              {c.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="md" onClick={() => onNavigate("components")}>
                {c.ctaCatalog} <ArrowRightIcon size={15} />
              </Button>
              <Button size="md" variant="secondary" onClick={() => onNavigate("studios")}>
                {c.ctaStudios}
              </Button>
              <Button size="md" variant="outline" onClick={() => onNavigate("templates")}>
                {c.ctaTemplates}
              </Button>
            </div>

            {/* Interactive Micro-Playground Right in Hero */}
            <div className="folio-well p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--folio-rule)] pb-2.5 gap-2">
                <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
                  {isVi ? "THỬ CHẠM CHẤT LIỆU NGAY" : "LIVE TACTILE SPECIMEN"}
                </span>
                <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  theme=&quot;{theme}&quot; · mode=&quot;{mode}&quot;
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <StampButton stampText={isVi ? "ĐÃ DUYỆT BẢN IN" : "PRESS APPROVED"}>
                  {isVi ? "Đóng dấu mộc thử" : "Press Rubber Stamp"}
                </StampButton>
                <WaxSeal monogram="FP" subtitle="EDITION 2.4" pigment="vermilion" size={68} />
              </div>
              <PerforatedTicket
                edition={isVi ? "VÉ XƯỞNG IN · XÉ THỬ CUỐNG VÉ" : "PRESS PASS · INTERACTIVE TEAR"}
                title={
                  isVi
                    ? "Triển Lãm Giấy & Chữ Biên Tập 2026"
                    : "Tactile Print & Editorial Craft Salon"
                }
                date="29 DEC · 19:00"
                seat="PRESS HALL A"
                price="OPEN"
                tearLabel={isVi ? "Xé cuống" : "Tear stub"}
                reattachLabel={isVi ? "Gắn lại" : "Re-attach"}
                className="w-full"
              />
            </div>
          </div>

          {/* Right Hero Material-Adaptive Specimen Plate */}
          <div
            className={
              theme === "broadsheet"
                ? "lg:col-span-5 lg:pl-8 min-w-0"
                : theme === "zine"
                  ? "lg:col-span-5 lg:order-1 min-w-0"
                  : "lg:col-span-5 min-w-0"
            }
          >
            <HeroMaterialPlate locale={locale} />
          </div>
        </div>
      </section>

      {/* ====================================================================
          01 · FIVE DISTINCT PHYSICAL MATERIAL CARDS (100% Semantic Tokens)
         ==================================================================== */}
      <section id="five-materials" className="space-y-6">
        <div className="border-b-2 border-[var(--folio-border)] pb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {isVi ? "01 · NĂM ẤN PHẨM GIẤY & IN ẤN ĐỘC BẢN" : "01 · FIVE PHYSICAL PRINT ARTIFACTS"}
            </span>
            <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
              {c.materialsTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--folio-muted)] max-w-xl">{c.materialsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 items-stretch pt-2">
          {/* CARD 01: RISOGRAPH */}
          <FolioProvider
            target="self"
            defaultTheme="risograph"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="h-5 w-full border-b-2 border-[var(--folio-border)]"
                style={{
                  backgroundColor: "var(--folio-bg)",
                  backgroundImage:
                    "radial-gradient(var(--folio-riso-pink) 2px, transparent 2px), radial-gradient(var(--folio-riso-blue) 1px, transparent 1px)",
                  backgroundSize: "8px 8px, 8px 8px",
                  backgroundPosition: "0 0, 4px 4px",
                }}
              />

              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="folio-font-mono text-[11px] font-bold uppercase tracking-[0.12em] px-1.5 py-0.5 bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)]">
                      01 · RISO
                    </span>
                    <span className="folio-font-mono text-[11px] text-[var(--folio-accent-2)] font-bold">
                      ⊕ +4PX
                    </span>
                  </div>

                  <div className="relative h-14 border border-[var(--folio-border)]/40 bg-[var(--folio-surface)] flex items-center justify-center overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="h-9 w-9 rounded-full bg-[var(--folio-riso-pink)]/80 -mr-3 mix-blend-multiply"
                    />
                    <span
                      aria-hidden="true"
                      className="h-9 w-9 rounded-full bg-[var(--folio-riso-blue)]/80 -mr-3 translate-y-1 mix-blend-multiply"
                    />
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 rounded-full bg-[var(--folio-riso-sun)]/85 -translate-y-1 mix-blend-multiply"
                    />
                  </div>

                  <div>
                    <h3
                      className="folio-font-display text-xl font-extrabold text-[var(--folio-fg)] leading-tight"
                      style={{
                        textShadow: "2px 2px 0 rgba(255, 72, 176, 0.35), -1px -1px 0 rgba(50, 85, 164, 0.25)",
                      }}
                    >
                      {isVi ? "In Lụa Riso" : "Risograph"}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--folio-muted)] mt-1">
                      {isVi
                        ? "Lệch bản in 2 lớp Hồng/Xanh thật, nền cotton kem & dải chấm halftone đậu nành."
                        : "True 2-layer Pink/Blue registration offset, cotton cream stock & soy-ink halftones."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2.5 border-t border-[var(--folio-rule)]">
                  <div className="flex items-center justify-between folio-font-mono text-[11px] text-[var(--folio-accent-2)] font-semibold">
                    <span>COTTON 140G</span>
                    <span>MULTIPLY</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => applyMaterial("risograph", "light")}
                    className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-mono font-bold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] cursor-pointer"
                  >
                    {theme === "risograph"
                      ? isVi
                        ? "✓ Đang dùng Riso"
                        : "✓ Active Riso"
                      : isVi
                        ? "Áp dụng Riso"
                        : "Apply Riso"}
                  </button>
                </div>
              </div>
            </div>
          </FolioProvider>

          {/* CARD 02: BROADSHEET */}
          <FolioProvider
            target="self"
            defaultTheme="broadsheet"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="border-b border-[var(--folio-border)] pb-1.5 flex items-center justify-between folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
                  <span className="text-[var(--folio-accent)] font-bold">02 · PRESS</span>
                  <span>NO. IV</span>
                </div>

                <div className="border-b border-[var(--folio-rule)] pb-2">
                  <h3 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] leading-none tracking-tight">
                    {isVi ? "Báo In Editorial" : "Broadsheet"}
                  </h3>
                  <div className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)] mt-1">
                    {isVi ? "0PX · KHÔNG BÓNG ĐỔ" : "0PX · ZERO SHADOW"}
                  </div>
                </div>

                <p className="folio-drop-cap folio-font-serif text-xs leading-[1.55] text-[var(--folio-fg)]">
                  {isVi
                    ? "Kẻ đôi trên-dưới chuẩn báo in NYT, cột chữ Serif trang trọng và ghi chú lề Tufte tĩnh tại."
                    : "Archival ivory newsprint, double-rule headers, hairline column dividers, and timeless serif prose."}
                </p>
              </div>

              <div className="space-y-2.5 pt-2.5 border-t-2 border-double border-[var(--folio-border)]">
                <div className="flex items-center justify-between folio-font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--folio-muted)]">
                  <span>NEWSPRINT 90G</span>
                  <span>SERIF</span>
                </div>
                <button
                  type="button"
                  onClick={() => applyMaterial("broadsheet", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-[11px] bg-[var(--folio-fg)] text-[var(--folio-surface)] border border-[var(--folio-border)] cursor-pointer"
                >
                  {theme === "broadsheet"
                    ? isVi
                      ? "✓ Đang dùng Báo In"
                      : "✓ Active Broadsheet"
                    : isVi
                      ? "Áp dụng Báo In"
                      : "Apply Broadsheet"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* CARD 03: NOTEBOOK */}
          <FolioProvider
            target="self"
            defaultTheme="notebook"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen w-full p-4 pl-7 flex flex-col justify-between gap-4 relative">
              <div
                aria-hidden="true"
                className="folio-washi-strip absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 h-5 w-24 z-10"
              />

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="folio-highlight folio-font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--folio-fg)]">
                    03 · NOTEBOOK
                  </span>
                  <span className="folio-font-mono text-[11px] text-[var(--folio-accent)] font-semibold">
                    24px
                  </span>
                </div>

                <div>
                  <h3 className="folio-font-display text-xl font-bold text-[var(--folio-fg)] leading-tight">
                    {isVi ? "Sổ Tay Midori" : "Midori Notebook"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--folio-muted)] mt-1">
                    {isVi
                      ? "Giấy kem chấm dot-grid 24px, lề đỏ dọc, gáy khâu chỉ, băng keo washi & bút dạ quang."
                      : "Midori cream 24px dot-grid, red vertical margin rule, stitched spine, washi tape & highlighter."}
                  </p>
                </div>

                <div className="space-y-1 pt-1 text-[11px] text-[var(--folio-fg)]">
                  <div className="flex items-center gap-1.5 border-b border-[var(--folio-rule)] pb-1">
                    <span className="text-[var(--folio-accent-2)] font-bold">✓</span>
                    <span className="folio-highlight">{isVi ? "Băng keo washi sọc chéo" : "Striped washi tape"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 border-b border-[var(--folio-rule)] pb-1">
                    <span className="text-[var(--folio-accent)] font-bold">│</span>
                    <span>{isVi ? "Lề đỏ + gáy chỉ khâu" : "Red margin + stitched spine"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-dashed border-[var(--folio-border)]">
                <div className="flex items-center justify-between folio-font-mono text-[11px] text-[var(--folio-muted)]">
                  <span>MIDORI 80G</span>
                  <span>6PX SOFT</span>
                </div>
                <button
                  type="button"
                  onClick={() => applyMaterial("notebook", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-sans font-semibold bg-[var(--folio-accent-2)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] cursor-pointer"
                >
                  {theme === "notebook"
                    ? isVi
                      ? "✓ Đang dùng Sổ Tay"
                      : "✓ Active Notebook"
                    : isVi
                      ? "Áp dụng Sổ Tay"
                      : "Apply Notebook"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* CARD 04: BLUEPRINT */}
          <FolioProvider
            target="self"
            defaultTheme="blueprint"
            defaultMode="dark"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen folio-blueprint-crops w-full p-4 flex flex-col justify-between gap-3.5 text-[var(--folio-fg)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-[var(--folio-rule)] pb-1.5 folio-font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[var(--folio-accent)] font-bold">04 · DWG</span>
                  <span className="text-[var(--folio-muted)]">#0A3666</span>
                </div>

                <div className="border border-[var(--folio-border)]/70 p-2 bg-[var(--folio-bg)]/75">
                  <svg
                    viewBox="0 0 180 56"
                    className="w-full h-11 text-[var(--folio-fg)]"
                    role="img"
                    aria-label="Cyanotype schematic preview"
                  >
                    <rect x="10" y="10" width="66" height="36" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="10" y1="28" x2="76" y2="28" stroke="var(--folio-accent)" strokeDasharray="3 2" />
                    <circle cx="43" cy="28" r="10" fill="none" stroke="var(--folio-accent)" strokeWidth="1.2" />
                    <line x1="88" y1="16" x2="170" y2="16" stroke="currentColor" strokeOpacity="0.65" />
                    <line x1="88" y1="30" x2="156" y2="30" stroke="currentColor" strokeOpacity="0.65" />
                    <text x="88" y="45" fill="var(--folio-accent)" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                      16PX / 80PX GRID
                    </text>
                  </svg>
                </div>

                <div>
                  <h3 className="folio-font-mono text-lg font-bold uppercase tracking-wider text-[var(--folio-fg)] leading-tight">
                    {isVi ? "BẢN VẼ CYANOTYPE" : "CYANOTYPE"}
                  </h3>
                  <p className="folio-font-mono text-[11px] leading-relaxed text-[var(--folio-muted)] mt-1">
                    {isVi
                      ? "Xanh Phổ sâu, lưới tọa độ 2 tầng, 4 dấu cắt góc L-mark & 100% monospace."
                      : "Prussian blue cyanotype, 2-tier drafting grid, 4 corner crop marks & 100% mono."}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-3 border border-[var(--folio-border)]/75 folio-font-mono text-[11px] uppercase text-center">
                  <div className="py-1 px-1 border-r border-[var(--folio-rule)]">
                    <div className="text-[var(--folio-muted)]">DWG</div>
                    <div className="font-bold text-[var(--folio-fg)]">04</div>
                  </div>
                  <div className="py-1 px-1 border-r border-[var(--folio-rule)]">
                    <div className="text-[var(--folio-muted)]">SCALE</div>
                    <div className="font-bold text-[var(--folio-accent)]">1:1</div>
                  </div>
                  <div className="py-1 px-1">
                    <div className="text-[var(--folio-muted)]">REV</div>
                    <div className="font-bold text-[var(--folio-fg)]">2.4</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => applyMaterial("blueprint", "dark")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-[11px] font-bold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)] cursor-pointer"
                >
                  {theme === "blueprint"
                    ? isVi
                      ? "✓ ĐANG DÙNG BLUEPRINT"
                      : "✓ ACTIVE BLUEPRINT"
                    : isVi
                      ? "ÁP DỤNG CYANOTYPE"
                      : "APPLY CYANOTYPE"}
                </button>
              </div>
            </div>
          </FolioProvider>

          {/* CARD 05: ZINE */}
          <FolioProvider
            target="self"
            defaultTheme="zine"
            defaultMode="light"
            defaultSound={false}
            className="flex"
          >
            <div className="folio-card folio-material-specimen folio-zine-tilt-left w-full p-4 flex flex-col justify-between gap-3.5 relative">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-block bg-[var(--folio-fg)] text-[var(--folio-surface)] px-2 py-0.5 folio-font-mono text-[11px] font-bold uppercase tracking-widest">
                    05 · ZINE
                  </span>
                  <span className="folio-rubber-stamp text-[11px] text-[var(--folio-accent)] rotate-6 shrink-0">
                    STAMP
                  </span>
                </div>

                <div>
                  <h3 className="folio-font-display text-2xl font-extrabold uppercase text-[var(--folio-fg)] leading-none tracking-tight">
                    {isVi ? "TẠP CHÍ ZINE" : "KRAFT ZINE"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--folio-muted)] mt-1.5">
                    {isVi
                      ? "Giấy kraft tái chế thô, viền đen dày 2px, bóng cắt dán cứng, nghiêng thủ công & dấu mộc đỏ."
                      : "Recycled kraft stock, thick 2px ink border, hard collage shadow, handmade tilt & red stamp."}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <span className="px-1.5 py-0.5 bg-[var(--folio-highlight)] text-[var(--folio-fg)] border border-[var(--folio-border)] folio-font-mono text-[11px] font-bold uppercase -rotate-1">
                    CUT &amp; PASTE
                  </span>
                  <span className="px-1.5 py-0.5 bg-[var(--folio-surface)] text-[var(--folio-accent)] border border-[var(--folio-accent)] folio-font-mono text-[11px] font-bold uppercase rotate-2">
                    PHOTOCOPY
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="folio-perforated-line" />
                <div className="flex items-center justify-between folio-font-mono text-[11px] font-bold text-[var(--folio-muted)]">
                  <span>✂ KRAFT 160G</span>
                  <span>2PX INK</span>
                </div>
                <button
                  type="button"
                  onClick={() => applyMaterial("zine", "light")}
                  className="folio-btn folio-focus folio-press w-full py-2 px-3 text-xs folio-font-mono font-bold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] cursor-pointer"
                >
                  {theme === "zine"
                    ? isVi
                      ? "✓ ĐANG DÙNG ZINE"
                      : "✓ ACTIVE ZINE"
                    : isVi
                      ? "ÁP DỤNG ZINE"
                      : "APPLY ZINE"}
                </button>
              </div>
            </div>
          </FolioProvider>
        </div>
      </section>

      {/* 01B · Editorial Micro-Craft Workbench (v2.4) */}
      <EditorialMicroCraftWorkbench locale={locale} />

      {/* Bilingual Vietnamese Editorial Typography Specimen */}
      <section className="folio-sheet p-6 sm:p-8 space-y-6">
        <div className="border-b border-[var(--folio-rule)] pb-4">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "02 · KIỂU CHỮ BIÊN TẬP TIẾNG VIỆT" : "02 · EDITORIAL TYPOGRAPHY SPECIMEN"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {c.typographyTitle}
          </h2>
          <p className="text-sm text-[var(--folio-muted)] mt-1.5 max-w-2xl">
            {c.typographySubtitle}
          </p>
        </div>

        <MarginNoteContainer>
          <DropCapArticle
            kicker={isVi ? "MẪU SẮP CHỮ · FRAUNCES + NEWSREADER + SOURCE SERIF 4" : "TYPE SPECIMEN · FRAUNCES + NEWSREADER + SOURCE SERIF 4"}
            headline={
              isVi
                ? "Nghệ thuật xếp chữ tiếng Việt trên nền giấy không tráng phủ"
                : "Tiếng Việt & English Literary Craft on Uncoated Stock"
            }
            byline="Fraunces · Newsreader · Source Serif 4 · Be Vietnam Pro · IBM Plex Mono"
            readingTime="65ch measure · 1.82 leading"
          >
            <p>
              Tiếng Việt mang những tổ hợp dấu thanh xếp tầng đầy nhạc tính như{" "}
              <span className="folio-highlight">tiếng nghiêng nắng chiều</span>,{" "}
              <em>chuyển nhịp giữa thớ giấy ấm</em> và những khoảng trắng lặng lẽ ở lề trang.
              <MarginNote number={1}>
                {isVi
                  ? "Source Serif 4 giữ khoảng thở giữa dấu mũ và dấu thanh sắc/hỏi/ngã rõ nét ngay cả ở cỡ chữ 15–16px."
                  : "Source Serif 4 preserves clear separation between circumflexes and tone marks even at 15–16px body sizes."}
              </MarginNote>
            </p>
            <p>
              {isVi
                ? "Song hành cùng nhịp văn biên tập tiếng Anh cổ điển, mọi tiêu đề, huy hiệu, bảng số liệu và chú thích lề đều giữ chung một nhịp đọc êm mắt và độ tương phản đạt chuẩn WCAG AAA trên cả 10 bảng màu."
                : "Alongside classical English book prose, every headline, badge, table numeral, and margin note shares one calm typographic rhythm verified at WCAG AAA text contrast across all ten material palettes."}
            </p>
          </DropCapArticle>
        </MarginNoteContainer>
      </section>

      {/* Distribution & AI-Native Strip (shadcn Registry Primary — zero unscoped npm install folio-ui) */}
      <section className="space-y-5">
        <div className="border-b border-[var(--folio-border)] pb-3">
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "03 · CÀI ĐẶT CHẠY THẬT & HỆ SINH THÁI AI-NATIVE" : "03 · REGISTRY-FIRST INSTALL & AI-NATIVE"}
          </span>
          <h2 className="folio-font-display text-2xl sm:text-3xl font-bold text-[var(--folio-fg)] mt-1">
            {c.distributionTitle}
          </h2>
          <p className="text-sm text-[var(--folio-muted)] mt-1 max-w-2xl">
            {c.distributionSubtitle}
          </p>
        </div>

        <EditorialGrid columns={3} divided>
          <EditorialColumn className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "1. shadcn Registry (Khuyên dùng)" : "1. shadcn Registry (Recommended)"}
              </h3>
              <Badge variant="success">{isVi ? "CHẠY NGAY" : "WORKS NOW"}</Badge>
            </div>
            <CodeBlock
              filename="shadcn-add.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "2. Gói Scope & CLI Nội Bộ" : "2. Scoped Package & Local CLI"}
              </h3>
              <Badge variant="outline">GITHUB / TARBALL</Badge>
            </div>
            <CodeBlock
              filename="scoped-package.tsx"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`// @trungtien-org/folio-ui (GitHub / local tarball)\nimport { FolioProvider, StampButton } from "@trungtien-org/folio-ui";\nimport "@trungtien-org/folio-ui/styles.css";`}
            />
          </EditorialColumn>

          <EditorialColumn className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="folio-font-display text-lg font-bold">
                {isVi ? "3. Máy Chủ stdio MCP Độc Lập" : "3. Standalone stdio MCP Server"}
              </h3>
              <Badge variant="ink2">8 TOOLS</Badge>
            </div>
            <CodeBlock
              filename="mcp.json"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`{\n  "mcpServers": {\n    "folio-ui": {\n      "command": "node",\n      "args": ["/path/to/folio-ui/packages/cli/dist/index.js", "mcp"]\n    }\n  }\n}`}
            />
          </EditorialColumn>
        </EditorialGrid>
      </section>
    </div>
  );
}
