import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@trungtien-org/folio-ui";
import { hrefForPath, isModifiedClick } from "../lib/router";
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
    version: "v2.2.0",
    date: "2026-12-29",
    tag: "LATEST",
    titleEn: "Production Distribution, 106 Detail Docs, Print Studio Template & Knowns UI Strict Audit",
    titleVi: "Chuẩn Hóa Phân Phối, 106 Trang Chi Tiết, Mẫu Xưởng In Riso & Đạt Chuẩn Knowns UI",
    summaryEn:
      "Complete Wave 4 production overhaul: scoped @trungtien-org/* packages, 100% working shadcn registry installs with rewritten @/ imports, standalone CLI/MCP outside the monorepo, dedicated /docs/:slug pages, Print Studio template, SEO/OG, and 0 issues across all 5 knu-* checkers.",
    summaryVi:
      "Nâng cấp toàn diện Wave 4: chuyển gói sang scope @trungtien-org/*, sửa registry shadcn chạy thật 100% với import @/ sạch, đóng gói sẵn CLI/MCP chạy ngoài repo, bổ sung 106 trang /docs/:slug, mẫu Xưởng In Riso, SEO/OG và kéo sạch 5 bộ kiểm tra knu-* về 0 lỗi.",
    highlightsEn: [
      "Added TemplatePrintStudioPortfolio (template-print-studio) with live 2-drum Risograph print proof & commission calculator.",
      "Switched to path-based SPA routing with 106 dedicated /docs/:slug pages (live 5-material preview + TS Props table), /blocks, /releases, and custom Editorial404.",
      "Promoted npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/<slug>.json as primary install; removed unscoped npm install folio-ui.",
      "Bundled registry + skills inside @trungtien-org/folio-ui-cli dist/assets/ + HTTPS fallback so CLI & MCP run from /tmp.",
      "Passed all 5 Knowns UI checks (surface-theming, alignment, accessibility, data-presentation, motion-choreography) with 0 issues.",
      "Upgraded all 10 material palettes so primary & muted text pass WCAG AAA (>= 7.9:1), lifted all text to >= 11px, synced <html lang> & prefers-reduced-motion.",
    ],
    highlightsVi: [
      "Thêm mẫu ứng dụng TemplatePrintStudioPortfolio (template-print-studio) có xem trước tách màu Riso 2 trục trực tiếp & báo giá đặt in.",
      "Chuyển sang SPA router theo đường dẫn thật với 106 trang /docs/:slug (xem trước 5 chất liệu + bảng Props TS), /blocks, /releases và trang 404 riêng Editorial404.",
      "Đưa lệnh npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/<slug>.json lên số 1; gỡ bỏ hoàn toàn npm install folio-ui gây cài nhầm gói lạ.",
      "Đóng gói sẵn registry + skills vào packages/cli/dist/assets/ kèm fallback HTTPS để CLI và MCP chạy độc lập ngoài repo.",
      "Đạt 0 lỗi trên cả 5 bộ kiểm tra Knowns UI (surface-theming, alignment, accessibility, data-presentation, motion-choreography).",
      "Nâng tương phản cả 10 bảng màu lên WCAG AAA (>= 7.9:1 cho chữ phụ), nâng cỡ chữ tối thiểu 11px, đồng bộ <html lang> và prefers-reduced-motion.",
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
      "Elevated Risograph, Broadsheet, Notebook, Blueprint, and Zine from color palettes into distinct tactile artifacts with dedicated borders, shadows, paper patterns, and press ornaments.",
    summaryVi:
      "Nâng cấp Risograph, Broadsheet, Notebook, Blueprint và Zine thành 5 ấn phẩm vật lý khác biệt rõ về đường viền, bóng đổ, họa tiết giấy và trang trí nhà in.",
    highlightsEn: [
      "Risograph: dual-drum soy-ink registration shadow & halftone strips.",
      "Broadsheet: zero-shadow archival newsprint with 4px double editorial rules.",
      "Notebook: 24px dot-grid, red vertical margin rule, stitched spine & translucent washi tape.",
      "Blueprint: Prussian cyanotype #0A3666 with 2-tier 16px/80px grid & 4 L-shaped corner crop marks.",
      "Zine: coarse recycled kraft paper, hard collage offset shadow, perforated tear seams & rubber stamps.",
    ],
    highlightsVi: [
      "Risograph: bóng lệch trục 2 lớp mực đậu nành & dải chấm halftone.",
      "Broadsheet: giấy báo không bóng đổ, góc sắc nét & đường kẻ đôi 4px.",
      "Notebook: lưới chấm 24px, lề đỏ dọc, gáy chỉ khâu & băng keo washi bán trong suốt.",
      "Blueprint: lam ấn xanh Phổ #0A3666 với lưới 2 tầng 16px/80px & 4 dấu cắt góc L-mark.",
      "Zine: giấy kraft tái chế, bóng cắt dán cứng, mép xé răng cưa & dấu mộc đỏ.",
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
      "Added 18 new accessible primitives (Calendar, DatePicker, Combobox, CommandMenu, Carousel, Drawer, FileDropzone, OTPInput, Resizable, TagInput, etc.).",
      "Added 29 interactive blocks (DataTable, KanbanBoard, EditorialChart, UptimeHeatmap, FullChat, PressTerminal, WeatherAlmanac, etc.).",
    ],
    highlightsVi: [
      "Thêm 18 thành phần nền tảng mới (Calendar, DatePicker, Combobox, CommandMenu, Carousel, Drawer, FileDropzone, OTPInput, Resizable, TagInput...).",
      "Thêm 29 khối tương tác (DataTable, KanbanBoard, EditorialChart, UptimeHeatmap, FullChat, PressTerminal, WeatherAlmanac...).",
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
      "Bilingual EN/VI editorial showcase with Vietnamese-verified Fraunces, Source Serif 4, Be Vietnam Pro & IBM Plex Mono stack.",
    ],
    highlightsVi: [
      "Hạt giấy SVG 180×180 lặp tile mượt 60fps và bộ tổng hợp âm thanh giấy/mộc Web Audio không cần tệp âm thanh ngoài.",
      "Trang trưng bày song ngữ EN/VI với bộ 4 phông chữ tối ưu dấu tiếng Việt.",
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
    <div className="space-y-8">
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
              ? "Đồng bộ phiên bản v2.2.0 xuyên suốt @trungtien-org/folio-ui, @trungtien-org/folio-ui-cli, máy chủ MCP, registry.json và CHANGELOG.md."
              : "Synchronized v2.2.0 versioning across @trungtien-org/folio-ui, @trungtien-org/folio-ui-cli, MCP server, registry.json, and CHANGELOG.md."}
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

      <div className="space-y-6">
        {RELEASES.map((rel) => (
          <Card key={rel.version}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant={rel.tag === "LATEST" ? "accent" : "outline"}>{rel.version}</Badge>
                  <Badge variant="outline">{rel.tag}</Badge>
                </div>
                <span className="folio-font-mono text-xs text-[var(--folio-muted)] tabular-nums">
                  {rel.date}
                </span>
              </div>
              <CardTitle className="mt-1">{isVi ? rel.titleVi : rel.titleEn}</CardTitle>
              <CardDescription>{isVi ? rel.summaryVi : rel.summaryEn}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-1.5 text-sm text-[var(--folio-fg)] list-disc pl-5 leading-relaxed">
                {(isVi ? rel.highlightsVi : rel.highlightsEn).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>

              {rel.featuredSlugs && (
                <div className="pt-3 border-t border-[var(--folio-rule)] flex flex-wrap items-center gap-2">
                  <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                    {isVi ? "Mục nổi bật:" : "Featured docs:"}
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
                      className="folio-focus folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] hover:underline"
                    >
                      /docs/{slug}
                    </a>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
