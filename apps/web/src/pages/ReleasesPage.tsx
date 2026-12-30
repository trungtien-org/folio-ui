import { Badge, InkStatusDot } from "@trungtien-org/folio-ui";
import { hrefForPath, isModifiedClick } from "../lib/router";
import { SHOWCASE_ITEMS } from "../showcase";
import type { Locale } from "../i18n/translations";

interface ReleaseEntry {
  version: string;
  date: string;
  tag: string;
  titleEn: string;
  titleVi: string;
  summaryEn: string;
  summaryVi: string;
  highlightsEn: string[];
  highlightsVi: string[];
  featuredSlugs?: string[];
}

const RELEASES: readonly ReleaseEntry[] = [
  {
    version: "v2.4.0",
    date: "2026-12-30",
    tag: "LATEST",
    titleEn: "12 Tactile Micro-Craft Components, Motion Tokens & Full Strict UI Audit",
    titleVi: "12 Micro-Components In Ấn, Hệ Token Chuyển Động & Đại Tu Thẩm Mỹ Toàn Diện",
    summaryEn:
      "Wave 6 milestone: added 12 new editorial micro-components (106 → 118 registry items), unified motion choreography tokens, flattened nested card frames across hero/studios/templates, fixed mobile touch targets & iOS input zoom, and passed 6/6 strict visual-craft checks with 0 issues.",
    summaryVi:
      "Cột mốc Wave 6: bổ sung 12 micro-components vi tương tác (106 → 118 registry items), chuẩn hóa motion tokens, phá vỡ tình trạng lồng hộp 3–4 lớp ở Hero/Studios/Templates, nâng vùng chạm mobile ≥ 44px và đạt 0 lỗi trên cả 6/6 checker strict.",
    highlightsEn: [
      "12 new micro-craft components (category: micro-craft): SegmentedControl, EditionStepper, InkStatusDot, MarginCallout, CopyField, InlineEdit, AvatarGroup, EditorialRating, InkSparkline, InkMeter, EmptyState, and FloatingActionBar.",
      "Editorial Micro-Craft Workbench on HomePage demonstrating all 12 new components working together across all 5 print materials × Light/Dark.",
      "Unified motion choreography tokens (--folio-dur-fast / --folio-dur / --folio-dur-slow / --folio-dur-glide), zero-FOUC boot script, .folio-switching transition guard, .folio-fold height reveals, and asymmetric overlay animations.",
      "Flattened nested surface frames (max 2 bordered layers) in Blueprint Hero, Notebook (removed duplicate red margin line), Risograph Specimen, Print Studio, Docs, and Component Detail pages.",
      "Mobile polish: body overflow-x: clip, min-h-dvh, text-base sm:text-sm inputs (prevents iOS zoom), single-row horizontal filter strips on Catalog & Templates, and .folio-touch-target (≥ 44px) on coarse pointers.",
    ],
    highlightsVi: [
      "12 micro-components mới (danh mục Vi Tương Tác): SegmentedControl, EditionStepper, InkStatusDot, MarginCallout, CopyField, InlineEdit, AvatarGroup, EditorialRating, InkSparkline, InkMeter, EmptyState và FloatingActionBar.",
      "Bàn Biên Tập Vi Tương Tác (Editorial Micro-Craft Workbench) ngay trên Trang Nhất cho phép bấm thử phối hợp cả 12 component mới trên 5 chất liệu × Sáng/Tối.",
      "Chuẩn hóa hệ motion tokens (--folio-dur-fast / --folio-dur / --folio-dur-slow / --folio-dur-glide), Zero-FOUC boot script, guard .folio-switching, hiệu ứng mở .folio-fold và đóng/mở bất đối xứng.",
      "Tinh gọn tối đa 2 lớp bề mặt có viền: gỡ khung dư Blueprint Hero, bỏ đường đỏ trùng trên Notebook, làm phẳng Print Studio / Docs / Component Detail.",
      "Tối ưu mobile: body overflow-x: clip, min-h-dvh, mọi input text-base sm:text-sm chống tự zoom iOS, dải lọc cuộn ngang 1 hàng trên Catalog & Templates và vùng chạm ≥ 44px.",
    ],
    featuredSlugs: [
      "segmented-control",
      "number-stepper",
      "status-dot",
      "callout",
      "copy-field",
      "inline-edit",
      "avatar-group",
      "rating",
      "sparkline",
      "meter",
      "empty-state",
      "floating-action-bar",
    ],
  },
  {
    version: "v2.3.0",
    date: "2026-12-29",
    tag: "CRAFT",
    titleEn: "Live Competitor Field Study, Stationery/Blueprint/Risograph Craft Polish & Flagship README",
    titleVi: "Khảo Sát Đối Thủ Trực Tiếp, Tinh Chỉnh Chất Liệu Giấy/In & Viết Lại README Đẳng Cấp",
    summaryEn:
      "Wave 5 craft & documentation milestone: direct visual study distilled into tactile stationery, CAD reticle, and 2-drum Risograph overprint upgrades plus a complete flagship README overhaul.",
    summaryVi:
      "Cột mốc Wave 5: khảo sát trực tiếp bằng ảnh chụp thật, chắt lọc tinh chỉnh chất liệu Sổ Tay / Zine / Blueprint / Xưởng In Riso 2 trục và viết lại toàn diện README.md chuẩn mực.",
    highlightsEn: [
      "Notebook & Zine craft: flush Hobonichi-style right-edge color index tabs, metallic paperclip & pageNo on FieldNotebookEntry / WashiNote, and photocopy corner tape strips on Zine cards.",
      "Blueprint drafting precision: inner dotted datum guide, axis coordinate ticks (A · B · C · D), datum reticle marker, and dimensions/datumLabel props.",
      "Risograph 2-drum overprint craft: layerMode (overprint | drum-a | drum-b) and corner registration crosshair marks in Canvas 2D halftone engine.",
    ],
    highlightsVi: [
      "Chất liệu Notebook & Zine: nhãn lề màu kiểu sổ Hobonichi gọn mép phải, ghim giấy kim loại & đánh số trang (pageNo), miếng băng keo cắt dán góc trên thẻ Zine.",
      "Độ sắc kỹ thuật Blueprint: khung datum nét đứt, trục tọa độ A · B · C · D, dấu tâm ngắm và thuộc tính dimensions/datumLabel.",
      "Độ đắt xưởng in Riso 2 trục: layerMode (overprint | drum-a | drum-b) và dấu đăng ký góc trong bộ dựng halftone Canvas.",
    ],
    featuredSlugs: ["template-print-studio", "risograph-duotone-canvas", "blueprint-frame", "field-notebook-entry"],
  },
  {
    version: "v2.2.0",
    date: "2026-12-29",
    tag: "OVERHAUL",
    titleEn: "Production Distribution, 106 Detail Docs, Print Studio Template & Strict Audit",
    titleVi: "Chuẩn Hóa Phân Phối, 106 Trang Chi Tiết, Mẫu Xưởng In Riso & Đạt Chuẩn Strict",
    summaryEn:
      "Wave 4 production overhaul: scoped @trungtien-org/* packages, 100% working shadcn registry installs with rewritten @/ imports, standalone CLI/MCP outside the monorepo, dedicated /docs/:slug pages, Print Studio template, and SEO/OG.",
    summaryVi:
      "Nâng cấp toàn diện Wave 4: chuyển gói sang scope @trungtien-org/*, sửa registry shadcn chạy thật 100% với import @/ sạch, đóng gói sẵn CLI/MCP chạy ngoài repo, bổ sung 106 trang /docs/:slug, mẫu Xưởng In Riso và SEO/OG.",
    highlightsEn: [
      "Added TemplatePrintStudioPortfolio (template-print-studio) with live 2-drum Risograph print proof & commission calculator.",
      "Switched to path-based SPA routing with dedicated /docs/:slug pages, /blocks, /releases, and custom Editorial404.",
      "Upgraded all 10 material palettes so primary & muted text pass WCAG AAA.",
    ],
    highlightsVi: [
      "Thêm mẫu ứng dụng TemplatePrintStudioPortfolio (template-print-studio) có xem trước tách màu Riso 2 trục trực tiếp & báo giá đặt in.",
      "Chuyển sang SPA router theo đường dẫn thật với các trang /docs/:slug, /blocks, /releases và trang 404 riêng Editorial404.",
      "Nâng tương phản cả 10 bảng màu lên WCAG AAA cho chữ chính và chữ phụ.",
    ],
    featuredSlugs: ["template-print-studio", "stamp-button", "perforated-ticket", "folio-provider"],
  },
  {
    version: "v2.1.0",
    date: "2026-12-29",
    tag: "MATERIALS",
    titleEn: "Five Distinct Physical Print Materials Overhaul",
    titleVi: "Đại Tu 5 Ấn Phẩm Vật Lý Tách Biệt Toàn Diện",
    summaryEn:
      "Elevated Risograph, Broadsheet, Notebook, Blueprint, and Zine from color palettes into distinct tactile artifacts.",
    summaryVi:
      "Nâng cấp Risograph, Broadsheet, Notebook, Blueprint và Zine thành 5 ấn phẩm vật lý khác biệt rõ về đường viền, bóng đổ, họa tiết giấy và trang trí nhà in.",
    highlightsEn: [
      "Risograph soy-ink registration shadow, Broadsheet zero-shadow double rules, Notebook 24px dot-grid & washi tape, Blueprint #0A3666 cyanotype, and Zine recycled kraft collage.",
    ],
    highlightsVi: [
      "Risograph lệch bản in 2 lớp mực, Broadsheet kẻ đôi không bóng đổ, Notebook lưới chấm 24px & băng keo washi, Blueprint xanh Phổ #0A3666 và Zine kraft cắt dán.",
    ],
  },
  {
    version: "v2.0.0",
    date: "2026-12-28",
    tag: "PARITY",
    titleEn: "105 Live Registry Items & 100% Showcase Coverage",
    titleVi: "105 Thành Phần Registry & 100% Trình Diễn Trực Tiếp",
    summaryEn:
      "Expanded the component library to 53 base primitives and 49 tactile print/application blocks with automated coverage verification.",
    summaryVi:
      "Mở rộng thư viện lên 53 primitive nền tảng và 49 khối in ấn / ứng dụng kèm kịch bản kiểm chứng phủ 100% showcase.",
    highlightsEn: [
      "Added 18 new accessible primitives and 29 interactive app blocks.",
    ],
    highlightsVi: [
      "Thêm 18 thành phần nền tảng mới và 29 khối tương tác.",
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-12-28",
    tag: "INITIAL",
    titleEn: "Initial Tactile Print & Editorial Library Release",
    titleVi: "Phát Hành Đầu Tiên Thư Viện Giấy & In Ấn Folio UI",
    summaryEn:
      "Foundational release featuring 5 print materials × Light/Dark modes, 52 editorial ink SVG icons, 3 print studios, 3 full-app templates, CLI, stdio MCP server, and 8 AI skills.",
    summaryVi:
      "Phiên bản nền tảng với 5 chất liệu in × Sáng/Tối, 52 biểu tượng nét mực, 3 xưởng in tương tác, 3 mẫu ứng dụng, CLI, máy chủ MCP và 8 kỹ năng AI.",
    highlightsEn: [
      "GPU-safe 180×180 tiled SVG feTurbulence paper grain and zero-asset Web Audio paper/stamp synthesizer.",
    ],
    highlightsVi: [
      "Hạt giấy SVG 180×180 lặp tile mượt 60fps và bộ tổng hợp âm thanh giấy/mộc Web Audio không cần tệp âm thanh ngoài.",
    ],
  },
];

export function ReleasesPage({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath: (path: string) => void;
}) {
  const isVi = locale === "vi";

  return (
    <div className="space-y-8 min-w-0">
      <div className="border-b-2 border-[var(--folio-border)] pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
            {isVi ? "LỊCH SỬ PHÁT HÀNH · KEEP A CHANGELOG" : "RELEASE LEDGER · KEEP A CHANGELOG"}
          </span>
          <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
            {isVi ? "Phiên Bản & Nhật Ký Thay Đổi" : "Releases & Changelog"}
          </h1>
          <p className="text-sm text-[var(--folio-muted)] mt-1.5 max-w-2xl">
            {isVi
              ? `Đồng bộ xuyên suốt @trungtien-org/folio-ui, @trungtien-org/folio-ui-cli, máy chủ MCP, registry.json (${SHOWCASE_ITEMS.length} mục) và CHANGELOG.md.`
              : `Synchronized versioning across @trungtien-org/folio-ui, @trungtien-org/folio-ui-cli, MCP server, registry.json (${SHOWCASE_ITEMS.length} items), and CHANGELOG.md.`}
          </p>
        </div>
        <a
          href="https://github.com/trungtien-org/folio-ui/blob/main/CHANGELOG.md"
          target="_blank"
          rel="noreferrer"
          className="folio-focus folio-font-mono text-xs px-3 py-1.5 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-accent)] hover:underline"
        >
          CHANGELOG.md ↗
        </a>
      </div>

      {/* Editorial hairline timeline */}
      <div className="border-l-2 border-[var(--folio-rule)] pl-5 sm:pl-7 space-y-10">
        {RELEASES.map((rel) => (
          <article key={rel.version} className="relative space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                {rel.tag === "LATEST" ? (
                  <InkStatusDot status="published" appearance="stamp-pulse" label={rel.version} className="folio-font-mono font-bold text-[var(--folio-accent)]" />
                ) : (
                  <Badge variant="outline">{rel.version}</Badge>
                )}
                <Badge variant={rel.tag === "LATEST" ? "accent" : "outline"}>{rel.tag}</Badge>
              </div>
              <span className="folio-num folio-font-mono text-xs text-[var(--folio-muted)]">
                {rel.date}
              </span>
            </div>

            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)] leading-snug">
              {isVi ? rel.titleVi : rel.titleEn}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed max-w-3xl">
              {isVi ? rel.summaryVi : rel.summaryEn}
            </p>

            <ul className="space-y-1.5 text-sm text-[var(--folio-fg)] list-disc pl-5 leading-relaxed">
              {(isVi ? rel.highlightsVi : rel.highlightsEn).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            {rel.featuredSlugs && (
              <div className="pt-2 flex flex-wrap items-center gap-1.5">
                <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] mr-1">
                  {isVi ? "Mục nổi bật:" : "Featured:"}
                </span>
                {rel.featuredSlugs.map((slug) => (
                  <a
                    key={slug}
                    href={hrefForPath(`/docs/${slug}`)}
                    onClick={(e) => {
                      if (isModifiedClick(e)) return;
                      e.preventDefault();
                      onNavigatePath(`/docs/${slug}`);
                    }}
                    className="folio-focus folio-font-mono text-[11px] px-2 py-0.5 border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface)] text-[var(--folio-accent)] hover:border-[var(--folio-accent)] hover:underline no-underline"
                  >
                    /docs/{slug}
                  </a>
                ))}
              </div>
            )}

            <div className="pt-3 border-b border-[var(--folio-rule)]" />
          </article>
        ))}
      </div>
    </div>
  );
}
