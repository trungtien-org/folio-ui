import * as React from "react";
import {
  AvatarGroup,
  Button,
  CopyField,
  EditionStepper,
  EditorialRating,
  EmptyState,
  FloatingActionBar,
  InkMeter,
  InkSparkline,
  InkStatusDot,
  InlineEdit,
  MarginCallout,
  SegmentedControl,
  MagnifierIcon,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";
import type { ShowcaseEntry } from "./types";

function SegmentedDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [drum, setDrum] = React.useState<"overprint" | "drum-a" | "drum-b">("overprint");
  return (
    <div className="space-y-3">
      <SegmentedControl
        ariaLabel={isVi ? "Chế độ trục in" : "Ink drum mode"}
        value={drum}
        onValueChange={setDrum}
        options={[
          { value: "overprint", label: isVi ? "Chồng 2 trục" : "Overprint" },
          { value: "drum-a", label: isVi ? "Trục Hồng" : "Drum 1" },
          { value: "drum-b", label: isVi ? "Trục Xanh" : "Drum 2", count: 2 },
        ]}
      />
      <div className="folio-well px-3 py-2 text-xs folio-font-mono text-[var(--folio-muted)]">
        {isVi
          ? `Đang hiển thị: ${drum === "overprint" ? "Chồng 2 lớp mực đậu nành" : drum === "drum-a" ? "Chỉ trục mực Hồng huỳnh quang" : "Chỉ trục mực Xanh Medium Blue"}`
          : `Active preview: ${drum === "overprint" ? "2-drum multiply overprint" : drum === "drum-a" ? "Fluorescent Pink pass only" : "Medium Blue pass only"}`}
      </div>
    </div>
  );
}

function StepperDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [qty, setQty] = React.useState(150);
  const tag = isVi ? "vi-VN" : "en-US";
  const usd = new Intl.NumberFormat(tag, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const estimate = Math.round(28 + qty * 3.8);
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <EditionStepper
        value={qty}
        min={25}
        max={1000}
        step={25}
        unit={isVi ? "bản" : "copies"}
        label={isVi ? "Số lượng bản in" : "Print run quantity"}
        decrementLabel={isVi ? "Giảm số bản" : "Decrease copies"}
        incrementLabel={isVi ? "Tăng số bản" : "Increase copies"}
        onValueChange={setQty}
      />
      <div className="folio-well px-3 py-2 text-right folio-num">
        <div className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
          {isVi ? "Ước tính lô in" : "Estimated run"}
        </div>
        <div className="folio-font-display text-lg font-bold text-[var(--folio-accent)]">
          {usd.format(estimate)}
        </div>
      </div>
    </div>
  );
}

function CalloutDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [resetKey, setResetKey] = React.useState(0);
  return (
    <div key={resetKey} className="space-y-2.5">
      <MarginCallout
        variant="editorial"
        kicker={isVi ? "BIÊN TẬP" : "EDITORIAL"}
        title={isVi ? "Ghi chú typography" : "Typography remark"}
      >
        {isVi
          ? "Source Serif 4 giữ khoảng thở dấu tiếng Việt rõ nét ở cỡ chữ 15px."
          : "Source Serif 4 preserves stacked diacritic clarity down to 15px."}
      </MarginCallout>
      <MarginCallout
        variant="correction"
        kicker={isVi ? "ĐÍNH CHÍNH" : "ERRATA"}
        title={isVi ? "Bản v2.4.0" : "Revision 2.4.0"}
      >
        {isVi
          ? "Cài đặt qua shadcn Registry — không chạy npm install folio-ui không scope."
          : "Install via shadcn Registry — avoid unscoped npm install folio-ui."}
      </MarginCallout>
      <MarginCallout
        variant="printer"
        kicker={isVi ? "THỢ IN" : "PRINTER'S PROOF"}
        dismissible
        dismissLabel={isVi ? "Ẩn ghi chú" : "Dismiss note"}
        action={
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="folio-focus folio-font-mono text-[11px] text-[var(--folio-accent)] underline cursor-pointer bg-transparent border-0 p-0"
          >
            {isVi ? "Hiện lại mẫu" : "Restore note"}
          </button>
        }
      >
        {isVi
          ? "Độ lệch đăng ký trục mực khuyến nghị: 2–3px."
          : "Recommended soy-ink registration shift: 2–3px."}
      </MarginCallout>
    </div>
  );
}

function InlineEditDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [title, setTitle] = React.useState(
    isVi ? "Số Báo 24 — Nghệ Thuật Vi Tương Tác" : "Issue No. 24 — Tactile Micro-Craft",
  );
  const [savedAt, setSavedAt] = React.useState<string | null>(null);
  return (
    <div className="space-y-2">
      <InlineEdit
        value={title}
        label={isVi ? "Tiêu đề số báo" : "Issue headline"}
        editHint={isVi ? "Nhấn để sửa" : "Click to edit"}
        saveLabel={isVi ? "Lưu" : "Save"}
        cancelLabel={isVi ? "Hủy" : "Cancel"}
        onSave={(next) => {
          setTitle(next);
          setSavedAt(
            new Date().toLocaleTimeString(isVi ? "vi-VN" : "en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          );
        }}
      />
      <p className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
        {savedAt
          ? isVi
            ? `Đã lưu lúc ${savedAt}`
            : `Saved at ${savedAt}`
          : isVi
            ? "Nhấn vào tiêu đề để chỉnh sửa tại chỗ (Enter lưu · Esc hủy)."
            : "Click the headline to edit inline (Enter saves · Esc cancels)."}
      </p>
    </div>
  );
}

function AvatarGroupDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [max, setMax] = React.useState<string>("4");
  const editors = [
    { id: "1", name: "Minh Anh", role: "Art Dir", tone: "accent" as const },
    { id: "2", name: "Quốc Bảo", role: "Press", tone: "ink2" as const },
    { id: "3", name: "Lan Chi", role: "Type", tone: "ink3" as const },
    { id: "4", name: "Hải Đăng", role: "Ink", tone: "neutral" as const },
    { id: "5", name: "Thu Hà", role: "Copy", tone: "accent" as const },
    { id: "6", name: "Đức Huy", role: "Bindery", tone: "ink2" as const },
  ];
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <AvatarGroup
        items={editors}
        max={Number(max)}
        ariaLabel={isVi ? "Ban biên tập" : "Editorial team"}
      />
      <SegmentedControl
        size="sm"
        value={max}
        onValueChange={setMax}
        ariaLabel={isVi ? "Giới hạn hiển thị" : "Visible limit"}
        options={[
          { value: "3", label: "3" },
          { value: "4", label: "4" },
          { value: "6", label: "6" },
        ]}
      />
    </div>
  );
}

function RatingDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [score, setScore] = React.useState(4.5);
  const [glyph, setGlyph] = React.useState<"star" | "seal" | "nib">("star");
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <EditorialRating
        value={score}
        onValueChange={setScore}
        allowHalf
        glyph={glyph}
        label={isVi ? "Chấm điểm bản in thử" : "Proof quality rating"}
      />
      <SegmentedControl
        size="sm"
        value={glyph}
        onValueChange={setGlyph}
        ariaLabel={isVi ? "Chọn biểu tượng chấm điểm" : "Rating glyph"}
        options={[
          { value: "star", label: isVi ? "Sao" : "Star" },
          { value: "seal", label: isVi ? "Ấn" : "Seal" },
          { value: "nib", label: isVi ? "Ngòi" : "Nib" },
        ]}
      />
    </div>
  );
}

function SparklineDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [variant, setVariant] = React.useState<"area" | "line" | "step">("area");
  const data = [
    { label: isVi ? "Ngày 1" : "Day 1", value: 120 },
    { label: isVi ? "Ngày 2" : "Day 2", value: 145 },
    { label: isVi ? "Ngày 3" : "Day 3", value: 132 },
    { label: isVi ? "Ngày 4" : "Day 4", value: 190 },
    { label: isVi ? "Ngày 5" : "Day 5", value: 215 },
    { label: isVi ? "Ngày 6" : "Day 6", value: 260 },
    { label: isVi ? "Ngày 7" : "Day 7", value: 340 },
  ];
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <SegmentedControl
          size="sm"
          value={variant}
          onValueChange={setVariant}
          ariaLabel={isVi ? "Kiểu biểu đồ" : "Chart style"}
          options={[
            { value: "area", label: isVi ? "Vùng" : "Area" },
            { value: "line", label: isVi ? "Nét" : "Line" },
            { value: "step", label: isVi ? "Bậc" : "Step" },
          ]}
        />
      </div>
      <InkSparkline
        data={data}
        variant={variant}
        tone="accent"
        unit={isVi ? "bản" : "sheets"}
        label={isVi ? "Sản lượng 7 ngày" : "7-day output"}
      />
    </div>
  );
}

function MeterDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [ink, setInk] = React.useState(82);
  const [paper, setPaper] = React.useState(44);
  const [master, setMaster] = React.useState(18);
  const runBatch = () => {
    setInk((v) => (v <= 16 ? 90 : v - 14));
    setPaper((v) => (v <= 16 ? 92 : v - 12));
    setMaster((v) => (v <= 10 ? 85 : v - 8));
  };
  return (
    <div className="space-y-3">
      <InkMeter label={isVi ? "Mực Đậu Nành Hồng" : "Fluorescent Pink Ink"} value={ink} low={25} high={60} optimum={90} />
      <InkMeter label={isVi ? "Giấy Cotton 140gsm" : "Cotton Stock 140gsm"} value={paper} low={25} high={60} optimum={90} />
      <InkMeter label={isVi ? "Bản kẽm Master" : "Master Stencil Roll"} value={master} low={25} high={60} optimum={90} />
      <div className="pt-1">
        <Button size="sm" variant="outline" onClick={runBatch}>
          {isVi ? "Mô phỏng chạy 1 mẻ in" : "Simulate press batch"}
        </Button>
      </div>
    </div>
  );
}

function FloatingActionBarDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const rows = [
    { id: "p1", name: isVi ? "Bản in số 24 — Bìa Hồng" : "Proof #24 — Pink Cover" },
    { id: "p2", name: isVi ? "Phụ trương Báo In — Tufte" : "Broadsheet Insert — Tufte" },
    { id: "p3", name: isVi ? "Áp phích Lam Ấn 1:1" : "Cyanotype Poster 1:1" },
  ];
  const [selected, setSelected] = React.useState<string[]>(["p1", "p2"]);
  const [statusMsg, setStatusMsg] = React.useState<string>("");

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="space-y-3">
      <div className="divide-y divide-[var(--folio-rule)] border-y border-[var(--folio-rule)]">
        {rows.map((row) => (
          <label
            key={row.id}
            className="flex items-center gap-2.5 py-2 text-sm text-[var(--folio-fg)] cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={selected.includes(row.id)}
              onChange={() => toggle(row.id)}
              className="h-4 w-4 accent-[var(--folio-accent)]"
            />
            <span>{row.name}</span>
          </label>
        ))}
      </div>
      <FloatingActionBar
        open={selected.length > 0}
        count={selected.length}
        position="inline"
        onClear={() => setSelected([])}
        clearLabel={isVi ? "Bỏ chọn" : "Clear selection"}
        countLabel={(n) => (isVi ? `Đã chọn ${n}` : `${n} selected`)}
        actions={[
          {
            id: "export",
            label: isVi ? "Xuất PDF" : "Export PDF",
            onSelect: () =>
              setStatusMsg(isVi ? `Đã xuất ${selected.length} bản in.` : `Exported ${selected.length} proofs.`),
          },
          {
            id: "approve",
            label: isVi ? "Đóng dấu duyệt" : "Approve",
            variant: "accent",
            onSelect: () =>
              setStatusMsg(isVi ? `Đã duyệt ${selected.length} bản in.` : `Approved ${selected.length} proofs.`),
          },
        ]}
      />
      {statusMsg && (
        <p role="status" className="folio-font-mono text-[11px] text-[var(--folio-success)]">
          ✓ {statusMsg}
        </p>
      )}
    </div>
  );
}

function EmptyStateDemo({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const [restored, setRestored] = React.useState(false);

  if (restored) {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 folio-font-mono text-[11px] text-[var(--folio-muted)]">
          <span role="status">
            {isVi ? "Đã khôi phục 2 bản in mẫu" : "Restored 2 sample proofs"}
          </span>
          <Button size="sm" variant="outline" onClick={() => setRestored(false)}>
            {isVi ? "Xóa về trạng thái rỗng" : "Clear to empty"}
          </Button>
        </div>
        <ul className="divide-y divide-[var(--folio-rule)] border-y border-[var(--folio-rule)] text-xs list-none p-0 m-0">
          <li className="py-2 flex justify-between">
            <span className="font-medium text-[var(--folio-fg)]">Issue 07 · Risograph Cover</span>
            <span className="folio-font-mono text-[var(--folio-muted)]">140gsm</span>
          </li>
          <li className="py-2 flex justify-between">
            <span className="font-medium text-[var(--folio-fg)]">Broadsheet · Type Specimen</span>
            <span className="folio-font-mono text-[var(--folio-muted)]">90gsm</span>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <EmptyState
      compact
      icon={<MagnifierIcon size={20} />}
      kicker={isVi ? "FOLIO 00 · TRANG TRẮNG" : "FOLIO 00 · BLANK PROOF"}
      title={isVi ? "Chưa có bản in nào khớp bộ lọc" : "No print proofs match this filter"}
      description={
        isVi
          ? "Thử đặt lại từ khóa hoặc chọn lại chất liệu giấy."
          : "Reset your search terms or switch paper material."
      }
      action={
        <Button size="sm" variant="outline" onClick={() => setRestored(true)}>
          {isVi ? "Đặt lại bộ lọc" : "Reset filters"}
        </Button>
      }
    />
  );
}

export const MICRO_CRAFT_DEMOS: readonly ShowcaseEntry[] = [
  {
    slug: "segmented-control",
    title: "Segmented Control",
    titleVi: "Thanh Chọn Phân Đoạn (Segmented)",
    category: "micro-craft",
    description: "GPU transform sliding indicator with roving tabindex keyboard navigation.",
    descriptionVi: "Thanh gạt phân đoạn mượt bằng GPU transform và điều hướng phím mũi tên.",
    code: `<SegmentedControl
  ariaLabel="Ink drum mode"
  value={drum}
  onValueChange={setDrum}
  options={[
    { value: "overprint", label: "Overprint" },
    { value: "drum-a", label: "Drum 1" },
    { value: "drum-b", label: "Drum 2", count: 2 },
  ]}
/>`,
    render: (locale) => <SegmentedDemo locale={locale} />,
  },
  {
    slug: "number-stepper",
    title: "Edition Stepper",
    titleVi: "Bộ Chỉnh Số Lượng (Stepper)",
    category: "micro-craft",
    description: "Print-run numeric stepper with press-and-hold acceleration and spinbutton ARIA.",
    descriptionVi: "Bộ tăng giảm số bản in có nhấn giữ, số thẳng cột tabular-nums và chuẩn ARIA.",
    code: `<EditionStepper
  value={qty}
  min={25}
  max={1000}
  step={25}
  unit="copies"
  onValueChange={setQty}
/>`,
    render: (locale) => <StepperDemo locale={locale} />,
  },
  {
    slug: "status-dot",
    title: "Ink Status Dot",
    titleVi: "Chấm Trạng Thái Mực In",
    category: "micro-craft",
    description: "Distinct shapes & colors for press workflow states with reduced-motion-safe pulse.",
    descriptionVi: "Phân biệt trạng thái bằng cả hình dạng lẫn màu sắc, tôn trọng giảm chuyển động.",
    code: `<InkStatusDot status="draft" label="Draft" />
<InkStatusDot status="proofing" label="Proofing" />
<InkStatusDot status="approved" label="Approved" />
<InkStatusDot status="published" label="Published" />
<InkStatusDot status="halted" label="Halted" />`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <div className="flex flex-wrap items-center gap-4">
          <InkStatusDot status="draft" label={isVi ? "Bản thảo" : "Draft"} />
          <InkStatusDot status="proofing" label={isVi ? "Hiệu đính" : "Proofing"} />
          <InkStatusDot status="approved" label={isVi ? "Đã duyệt" : "Approved"} />
          <InkStatusDot status="published" label={isVi ? "Phát hành" : "Published"} />
          <InkStatusDot status="halted" label={isVi ? "Tạm dừng" : "Halted"} />
        </div>
      );
    },
  },
  {
    slug: "callout",
    title: "Margin Callout",
    titleVi: "Ghi Chú Lề (Callout)",
    category: "micro-craft",
    description: "Hairline editorial callout rail for corrections, printer's proofs, and archival notices.",
    descriptionVi: "Khung chú thích hairline 3px trái cho đính chính, ghi chú thợ in & lưu trữ.",
    code: `<MarginCallout variant="correction" kicker="ERRATA" title="Revision 2.4.0">
  Install via shadcn Registry — avoid unscoped npm install folio-ui.
</MarginCallout>`,
    render: (locale) => <CalloutDemo locale={locale} />,
  },
  {
    slug: "copy-field",
    title: "Copy Field",
    titleVi: "Trường Sao Chép 1 Chạm",
    category: "micro-craft",
    description: "Compact monospace command/reference copy field with fixed-width feedback.",
    descriptionVi: "Trường sao chép lệnh hoặc mã ISSN gọn gàng, nút cố định bề rộng chống giật layout.",
    code: `<CopyField label="Citation" value="ISSN 2026-4418 · FOLIO PRESS" />
<CopyField prefix="$" value="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/copy-field.json" />`,
    render: (locale) => {
      const isVi = locale === "vi";
      return (
        <div className="space-y-3">
          <CopyField
            label={isVi ? "Mã trích dẫn" : "Citation"}
            value="ISSN 2026-4418 · FOLIO PRESS"
            copyLabel={isVi ? "Chép" : "Copy"}
            copiedLabel={isVi ? "Đã chép" : "Copied"}
          />
          <CopyField
            prefix="$"
            compact
            value="npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/copy-field.json"
            copyLabel={isVi ? "Chép" : "Copy"}
            copiedLabel={isVi ? "Đã chép" : "Copied"}
          />
        </div>
      );
    },
  },
  {
    slug: "inline-edit",
    title: "Inline Edit",
    titleVi: "Chỉnh Sửa Tại Chỗ",
    category: "micro-craft",
    description: "Click-to-edit editorial headline with programmatic focus management.",
    descriptionVi: "Nhấn sửa tiêu đề trực tiếp tại chỗ, hỗ trợ Enter lưu & Esc hủy chuẩn A11y.",
    code: `<InlineEdit
  value={title}
  label="Issue headline"
  onSave={(next) => setTitle(next)}
/>`,
    render: (locale) => <InlineEditDemo locale={locale} />,
  },
  {
    slug: "avatar-group",
    title: "Avatar Group",
    titleVi: "Nhóm Tác Giả (Avatar Stack)",
    category: "micro-craft",
    description: "Overlapping monogram avatars with surface-matched rings and +N overflow.",
    descriptionVi: "Chồng monogram ban biên tập với viền vòng khớp màu nền và nhãn +N.",
    code: `<AvatarGroup items={editors} max={4} ariaLabel="Editorial team" />`,
    render: (locale) => <AvatarGroupDemo locale={locale} />,
  },
  {
    slug: "rating",
    title: "Editorial Rating",
    titleVi: "Chấm Điểm Biên Tập",
    category: "micro-craft",
    description: "Interactive half-step rating with star, seal, and fountain-nib glyphs.",
    descriptionVi: "Đánh giá điểm nửa bước với 3 biểu tượng: ngôi sao, dấu ấn và ngòi bút máy.",
    code: `<EditorialRating
  value={score}
  onValueChange={setScore}
  allowHalf
  glyph="star"
/>`,
    render: (locale) => <RatingDemo locale={locale} />,
  },
  {
    slug: "sparkline",
    title: "Ink Sparkline",
    titleVi: "Biểu Đồ Mini Nét Mực",
    category: "micro-craft",
    description: "Zero-dependency SVG sparkline with pointer and keyboard scrub readout.",
    descriptionVi: "Biểu đồ đường/vùng/bậc SVG gọn nhẹ, hỗ trợ rà chuột và phím mũi tên.",
    code: `<InkSparkline
  data={[{ label: "Day 1", value: 120 }, { label: "Day 2", value: 240 }]}
  variant="area"
  tone="accent"
  unit="sheets"
/>`,
    render: (locale) => <SparklineDemo locale={locale} />,
  },
  {
    slug: "meter",
    title: "Ink Meter",
    titleVi: "Thước Đo Mực & Giấy",
    category: "micro-craft",
    description: "HTML5 low/high/optimum threshold meter with GPU scaleX fill and ticks.",
    descriptionVi: "Thanh đo 3 ngưỡng (tối ưu/cảnh báo/thấp) có vạch chia thước kỹ thuật.",
    code: `<InkMeter label="Fluorescent Pink Ink" value={82} low={25} high={60} optimum={90} />`,
    render: (locale) => <MeterDemo locale={locale} />,
  },
  {
    slug: "empty-state",
    title: "Empty State",
    titleVi: "Trạng Thái Rỗng (Blank Proof)",
    category: "micro-craft",
    description: "Calm dashed blank-proof empty state with clear actions and role=status.",
    descriptionVi: "Trạng thái rỗng nhẹ nhàng kiểu tờ bông trắng kèm nút hành động rõ ràng.",
    code: `<EmptyState
  icon={<MagnifierIcon size={20} />}
  kicker="FOLIO 00 · BLANK PROOF"
  title="No print proofs match this filter"
  action={<Button size="sm">Reset filters</Button>}
/>`,
    render: (locale) => <EmptyStateDemo locale={locale} />,
  },
  {
    slug: "floating-action-bar",
    title: "Floating Action Bar",
    titleVi: "Thanh Hành Động Nổi",
    category: "micro-craft",
    description: "Bulk-selection toolbar with flex centering, safe-area padding, and Esc dismissal.",
    descriptionVi: "Thanh thao tác hàng loạt căn giữa bằng flex, hỗ trợ phím Esc và safe-area.",
    code: `<FloatingActionBar
  open={selected.length > 0}
  count={selected.length}
  onClear={() => setSelected([])}
  actions={[{ id: "approve", label: "Approve", variant: "accent", onSelect: approve }]}
/>`,
    render: (locale) => <FloatingActionBarDemo locale={locale} />,
  },
];
