import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CodeBlock,
  DropCapArticle,
  MarginNote,
  MarginNoteContainer,
} from "@trungtien-org/folio-ui";
import { hrefForPath, isModifiedClick } from "../lib/router";
import type { Locale } from "../i18n/translations";

const FEATURED_SLUGS = [
  "folio-provider",
  "stamp-button",
  "perforated-ticket",
  "risograph-duotone-canvas",
  "margin-note",
  "template-print-studio",
  "data-table",
  "kanban-board",
] as const;

export function DocsPage({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath: (path: string) => void;
}) {
  const isVi = locale === "vi";
  const baseUrl = import.meta.env.BASE_URL || "/";
  const copyLabel = isVi ? "Sao chép" : "Copy";
  const copiedLabel = isVi ? "Đã chép ✓" : "Copied ✓";
  const wrapLabel = isVi ? "Xuống dòng" : "Wrap";

  const go = (target: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    onNavigatePath(target);
  };

  return (
    <div className="space-y-10">
      <div className="border-b-2 border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "TÀI LIỆU KỸ THUẬT V2.2 & TUYÊN NGÔN IN ẤN" : "DOCUMENTATION V2.2 & PRINT MANIFESTO"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Cài Đặt, Tailwind v4, Tokens, SSR & Truy Cập" : "Installation, Tailwind v4, Tokens, SSR & A11y"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          {/* 1. Manifesto */}
          <div className="folio-sheet p-6">
            <MarginNoteContainer>
              <DropCapArticle
                kicker={isVi ? "01 · NGHIÊN CỨU NỀN TẢNG" : "01 · RESEARCH FOUNDATIONS"}
                headline={
                  isVi
                    ? "Từ xưởng in Riso đến báo in Broadsheet & sổ tay Midori"
                    : "Distilled from Risograph Presses, Tufte Essays & Midori Paper"
                }
              >
                <p>
                  {isVi
                    ? "Folio UI không mô phỏng đồ họa game cổ điển hay pixel art. Toàn bộ hệ thống token --folio-* được xây dựng từ vật lý của giấy không tráng phủ, mực đậu nành bán trong suốt (multiply blend), đường kẻ mảnh báo in và bản vẽ kiến trúc xanh Phổ cyanotype."
                    : "Folio UI intentionally rejects pixel-art nostalgia in favor of real printmaking craft: uncoated cotton paper reflectance, translucent soy-ink multiply overprints, editorial hairline rules, Japanese dot-grid stationery, and Prussian cyanotype blueprints."}
                  <MarginNote number={1}>
                    {isVi
                      ? "Tất cả 10 bảng màu (5 chất liệu × Sáng/Tối) đều được kiểm thử tự động đạt WCAG AAA cho cả chữ chính (≥9.7:1) lẫn chữ phụ (≥7.9:1)."
                      : "All 10 palettes (5 materials × Light/Dark) are automatically tested to pass WCAG AAA for both primary ink (≥9.7:1) and muted ink (≥7.9:1)."}
                  </MarginNote>
                </p>
                <p>
                  {isVi
                    ? "Hạt giấy sử dụng SVG feTurbulence kích thước nhỏ 180×180 (numOctaves=2, stitchTiles=stitch) mã hóa dạng CSS Data URI lặp tile, loại bỏ hoàn toàn hiện tượng giật khung hình GPU khi cuộn trang."
                    : "Paper grain relies on a tiny 180×180 tiled SVG feTurbulence Data URI (numOctaves=2, stitchTiles=stitch) rather than expensive full-viewport CSS filter graphs, keeping scrolling silky at 60fps."}
                </p>
              </DropCapArticle>
            </MarginNoteContainer>
          </div>

          {/* 2. Installation (shadcn primary + scoped package note) */}
          <section className="folio-sheet p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
                {isVi ? "02 · Cài Đặt Qua shadcn Registry (Khuyên Dùng)" : "02 · Installation via shadcn Registry (Recommended)"}
              </h2>
              <Badge variant="success">{isVi ? "CHẠY THẬT 100%" : "VERIFIED LIVE"}</Badge>
            </div>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "Mọi file JSON trong /r/*.json đều có đường dẫn target chuẩn, dependency URL đầy đủ và tự động viết lại import sang @/lib/folio/* & @/components/ui/folio/*. Lưu ý: gói @trungtien-org/folio-ui và @trungtien-org/folio-ui-cli hiện phân phối qua GitHub/tarball (chưa publish lên npmjs.org — không chạy npm install folio-ui vì tên không scope thuộc gói khác)."
                : "Every JSON file in /r/*.json ships explicit targets, full HTTPS registryDependencies, and rewritten @/lib/folio/* & @/components/ui/folio/* imports. Note: @trungtien-org/folio-ui and @trungtien-org/folio-ui-cli are distributed via GitHub/local tarball and are not yet published on npmjs.org (do not run unscoped npm install folio-ui)."}
            </p>
            <CodeBlock
              filename="install.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/perforated-ticket.json`}
            />
          </section>

          {/* 3. Tailwind CSS v4 Setup */}
          <section className="folio-sheet p-6 space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "03 · Tích Hợp Tailwind CSS v4 & Tùy Biến Token" : "03 · Tailwind CSS v4 Setup & Custom Tokens"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "Nhập tệp src/styles/folio/index.css vào tệp CSS chính ngay sau @import \"tailwindcss\". Bạn có thể ghi đè bất kỳ biến --folio-* nào hoặc tự định nghĩa chất liệu giấy thứ 6 bằng selector [data-folio-theme=\"custom\"]."
                : "Import src/styles/folio/index.css right after @import \"tailwindcss\". Override any --folio-* variable or author a 6th custom paper theme with a [data-folio-theme=\"custom\"] block."}
            </p>
            <CodeBlock
              filename="src/index.css"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`@import "tailwindcss";\n@import "./styles/folio/index.css";\n\n/* Optional: override spot accent or create a custom material */\n[data-folio-theme="risograph"] {\n  --folio-accent: #c41874;\n}`}
            />
          </section>

          {/* 4. React 19 + Next.js / SSR + Audio & Reduced Motion */}
          <section className="folio-sheet p-6 space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "04 · Next.js / SSR, Âm Thanh Giấy & Giảm Chuyển Động" : "04 · Next.js / SSR, Paper Audio & Reduced Motion"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "FolioProvider tương thích SSR (tự kiểm tra typeof window, không lỗi hydration), tự lắng nghe prefers-color-scheme khi đặt defaultMode=\"system\", tự động tắt hiệu ứng khi bật prefers-reduced-motion: reduce, và mặc định tắt âm thanh (defaultSound={false}) để tôn trọng người dùng."
                : "FolioProvider is SSR-safe (guards window/matchMedia access), supports defaultMode=\"system\" for OS color-scheme sync, automatically honors prefers-reduced-motion: reduce, and keeps Web Audio off by default (defaultSound={false}) until opted in."}
            </p>
            <CodeBlock
              filename="App.tsx"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`"use client";\nimport { FolioProvider } from "@/components/ui/folio/folio-provider";\nimport { StampButton } from "@/components/ui/folio/stamp-button";\n\nexport function App() {\n  return (\n    <FolioProvider defaultTheme="risograph" defaultMode="system" defaultSound={false}>\n      <main className="folio-paper min-h-screen p-8">\n        <StampButton stampText="APPROVED">Approve Proof</StampButton>\n      </main>\n    </FolioProvider>\n  );\n}`}
            />
          </section>
        </div>

        {/* Right Aside */}
        <aside className="lg:col-span-4 space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>{isVi ? "Trang Chi Tiết Tiêu Biểu (/docs/:slug)" : "Component Detail Pages (/docs/:slug)"}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5">
              {FEATURED_SLUGS.map((slug) => (
                <a
                  key={slug}
                  href={hrefForPath(`/docs/${slug}`)}
                  onClick={go(`/docs/${slug}`)}
                  className="folio-focus folio-font-mono text-xs px-2.5 py-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] hover:underline no-underline"
                >
                  {slug}
                </a>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{isVi ? "Chỉ Mục AI & Registry" : "Machine-Readable Endpoints"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs folio-font-mono">
              <a
                href={`${baseUrl}r/registry.json`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /r/registry.json (106 items) →
              </a>
              <a
                href={`${baseUrl}llms.txt`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /llms.txt →
              </a>
              <a
                href={`${baseUrl}llms-full.txt`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /llms-full.txt →
              </a>
              <a
                href={`${baseUrl}skills/catalog.json`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /skills/catalog.json →
              </a>
              <a
                href={`${baseUrl}sitemap.xml`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /sitemap.xml →
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{isVi ? "Thuộc Tính HTML" : "HTML Data Attributes"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs folio-font-mono">
              <div><Badge variant="outline">data-folio-theme</Badge> risograph | broadsheet | notebook | blueprint | zine</div>
              <div><Badge variant="outline">data-folio-mode</Badge> light | dark</div>
              <div><Badge variant="outline">data-folio-grain</Badge> true | false</div>
              <div><Badge variant="outline">data-folio-bleed</Badge> true | false</div>
              <div><Badge variant="outline">data-folio-reduced-motion</Badge> true | false</div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
