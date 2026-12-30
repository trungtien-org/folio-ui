import {
  Badge,
  CodeBlock,
  DropCapArticle,
  MarginCallout,
  MarginNote,
  MarginNoteContainer,
} from "@trungtien-org/folio-ui";
import { hrefForPath, isModifiedClick } from "../lib/router";
import type { Locale } from "../i18n/translations";

const FEATURED_SLUGS = [
  "folio-provider",
  "segmented-control",
  "number-stepper",
  "callout",
  "copy-field",
  "inline-edit",
  "sparkline",
  "floating-action-bar",
  "stamp-button",
  "template-print-studio",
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
    <div className="space-y-10 min-w-0">
      <div className="border-b-2 border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "TÀI LIỆU KỸ THUẬT V2.4 & TUYÊN NGÔN IN ẤN" : "DOCUMENTATION V2.4 & PRINT MANIFESTO"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Cài Đặt, Tailwind v4, Tokens, SSR & Truy Cập" : "Installation, Tailwind v4, Tokens, SSR & A11y"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-8">
          {/* 1. Manifesto (sole anchor sheet) */}
          <div className="folio-sheet p-5 sm:p-6">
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
                      ? "Tất cả 10 bảng màu (5 chất liệu × Sáng/Tối) đều được kiểm thử tự động đạt WCAG AAA cho cả chữ chính lẫn chữ phụ."
                      : "All 10 palettes (5 materials × Light/Dark) are automatically tested to pass WCAG AAA for both primary and muted ink."}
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

          {/* 2. Installation (editorial hairline section, no extra box) */}
          <section className="folio-section-rule pt-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
                {isVi ? "02 · Cài Đặt Qua shadcn Registry (Khuyên Dùng)" : "02 · Installation via shadcn Registry (Recommended)"}
              </h2>
              <Badge variant="success">{isVi ? "CHẠY THẬT 100%" : "VERIFIED LIVE"}</Badge>
            </div>
            <MarginCallout
              variant="correction"
              kicker={isVi ? "LƯU Ý PHÂN PHỐI" : "DISTRIBUTION NOTE"}
            >
              {isVi
                ? "Không chạy lệnh npm install folio-ui không scope — tên gói không scope trên npmjs.org thuộc dự án khác. Hãy dùng shadcn Registry JSON bên dưới hoặc gói @trungtien-org/folio-ui từ GitHub/tarball."
                : "Do not run unscoped npm install folio-ui — that npmjs.org name belongs to an unrelated project. Use the shadcn Registry JSON URLs below or @trungtien-org/folio-ui from GitHub/tarball."}
            </MarginCallout>
            <CodeBlock
              filename="install.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/segmented-control.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/stamp-button.json`}
            />
          </section>

          {/* 3. Tailwind CSS v4 Setup */}
          <section className="folio-section-rule pt-8 space-y-4">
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
          <section className="folio-section-rule pt-8 space-y-4">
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
              code={`"use client";\nimport { FolioProvider } from "@/components/ui/folio/folio-provider";\nimport { StampButton } from "@/components/ui/folio/stamp-button";\n\nexport function App() {\n  return (\n    <FolioProvider defaultTheme="risograph" defaultMode="system" defaultSound={false}>\n      <main className="folio-paper min-h-screen min-h-dvh p-8">\n        <StampButton stampText="APPROVED">Approve Proof</StampButton>\n      </main>\n    </FolioProvider>\n  );\n}`}
            />
          </section>
        </div>

        {/* Right Colophon Rail — single calm surface with hairline dividers */}
        <aside className="lg:col-span-4 min-w-0">
          <div className="folio-well p-5 space-y-6">
            <div className="space-y-3">
              <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                {isVi ? "Trang Chi Tiết Tiêu Biểu" : "Featured /docs/:slug Pages"}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {FEATURED_SLUGS.map((slug) => (
                  <a
                    key={slug}
                    href={hrefForPath(`/docs/${slug}`)}
                    onClick={go(`/docs/${slug}`)}
                    className="folio-focus folio-font-mono text-xs px-2 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface)] text-[var(--folio-accent)] hover:border-[var(--folio-accent)] hover:underline no-underline"
                  >
                    {slug}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--folio-rule)] space-y-2 text-xs folio-font-mono">
              <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)] mb-2">
                {isVi ? "Chỉ Mục AI & Registry" : "Machine-Readable Endpoints"}
              </h3>
              <a
                href={`${baseUrl}r/registry.json`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus folio-num block py-1.5 border-b border-[var(--folio-rule)] text-[var(--folio-accent)] hover:underline"
              >
                /r/registry.json (118 items) →
              </a>
              <a
                href={`${baseUrl}llms.txt`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block py-1.5 border-b border-[var(--folio-rule)] text-[var(--folio-accent)] hover:underline"
              >
                /llms.txt →
              </a>
              <a
                href={`${baseUrl}llms-full.txt`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block py-1.5 border-b border-[var(--folio-rule)] text-[var(--folio-accent)] hover:underline"
              >
                /llms-full.txt →
              </a>
              <a
                href={`${baseUrl}skills/catalog.json`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block py-1.5 border-b border-[var(--folio-rule)] text-[var(--folio-accent)] hover:underline"
              >
                /skills/catalog.json →
              </a>
              <a
                href={`${baseUrl}sitemap.xml`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus block py-1.5 text-[var(--folio-accent)] hover:underline"
              >
                /sitemap.xml →
              </a>
            </div>

            <div className="pt-4 border-t border-[var(--folio-rule)] space-y-2 text-xs folio-font-mono">
              <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)] mb-2">
                {isVi ? "Thuộc Tính HTML" : "HTML Data Attributes"}
              </h3>
              <div><Badge variant="outline">data-folio-theme</Badge> 5 materials</div>
              <div><Badge variant="outline">data-folio-mode</Badge> light | dark</div>
              <div><Badge variant="outline">data-folio-grain</Badge> true | false</div>
              <div><Badge variant="outline">data-folio-bleed</Badge> true | false</div>
              <div><Badge variant="outline">data-folio-reduced-motion</Badge> true | false</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
