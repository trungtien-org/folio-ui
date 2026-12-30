import * as React from "react";
import {
  CodeBlock,
  FOLIO_ICON_NAMES,
  MarginCallout,
  MarginNote,
  MarginNoteContainer,
} from "@trungtien-org/folio-ui";
import { getCatalogBreakdown } from "../lib/catalog-search";
import { hrefForPath, isModifiedClick } from "../lib/router";
import { SHOWCASE_ITEMS } from "../showcase";
import type { Locale } from "../i18n/translations";

const FEATURED_SLUGS = [
  "button",
  "folio-provider",
  "article-header",
  "byline",
  "footnote",
  "page-spread",
  "issue-cover",
  "reading-progress",
  "print-preview",
  "segmented-control",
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
  const breakdown = React.useMemo(() => getCatalogBreakdown(SHOWCASE_ITEMS), []);

  const go = (target: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    onNavigatePath(target);
  };

  return (
    <div className="space-y-8 min-w-0">
      <header className="border-b border-[var(--folio-border)] pb-5 max-w-3xl space-y-2">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "TÀI LIỆU KỸ THUẬT & TRIẾT LÝ IN ẤN" : "DOCUMENTATION & PRINT MANIFESTO"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
          {isVi ? "Cài đặt, Tailwind v4, Token, SSR & Truy cập" : "Installation, Tailwind v4, Tokens, SSR & A11y"}
        </h1>
        <p className="text-base text-[var(--folio-muted)] leading-relaxed">
          {isVi
            ? "Hướng dẫn đọc gọn gàng, tách bạch hoàn toàn khỏi họa tiết halftone trang trí để bạn cài đặt và tùy biến nhanh."
            : "Calm, readable documentation separated from decorative halftone patterns so you can install, theme, and ship cleanly."}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-10 max-w-[68ch]">
          {/* 1. Manifesto */}
          <section className="space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "1. Triết lý giấy & tách lớp trình bày" : "1. Paper Craft & Calm Reading Surfaces"}
            </h2>
            <MarginNoteContainer>
              <div className="folio-font-serif text-[16px] leading-[1.8] space-y-4 text-[var(--folio-fg)]">
                <p>
                  {isVi
                    ? "Folio UI được xây dựng từ vật lý của giấy không tráng phủ, mực đậu nành bán trong suốt (multiply blend), đường kẻ mảnh báo in và bản vẽ kiến trúc xanh Phổ cyanotype — tuyệt đối không dùng thẩm mỹ pixel art."
                    : "Folio UI distills real printmaking craft — uncoated cotton reflectance, translucent soy-ink overprint, broadsheet hairline rules, Midori dot-grid stationery, and Prussian cyanotype blueprints — with zero pixel art."}
                  <MarginNote number={1}>
                    {isVi
                      ? "Tỷ lệ tương phản các cặp token nền/chữ trên 10 bảng màu (5 chất liệu × Sáng/Tối) được đo tự động trong Vitest: fg/muted ≥ 7:1 và accent ≥ 4.5:1."
                      : "Token contrast across all 10 palettes (5 materials × Light/Dark) is automatically measured in Vitest: fg/muted ≥ 7:1 and accent ≥ 4.5:1."}
                  </MarginNote>
                </p>
                <p>
                  {isVi
                    ? "Họa tiết halftone, lưới tọa độ và hạt giấy được thiết kế bằng SVG feTurbulence 180×180 lặp tile siêu nhẹ và chỉ kích hoạt đậm trong khung demo (folio-paper), giữ trang tài liệu luôn thoáng mắt khi đọc dài."
                    : "Halftone dot screens, coordinate grids, and tiled 180×180 SVG paper grain stay focused inside interactive demo stages (.folio-paper), keeping long-form documentation crisp and restful."}
                </p>
              </div>
            </MarginNoteContainer>
          </section>

          {/* 2. Honest Registry Taxonomy */}
          <section className="folio-section-rule pt-8 space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "2. Cấu trúc Registry thực tế" : "2. Registry Taxonomy (Real Counts)"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? `Thay vì gọi gộp mọi mục là "component", registry.json hiện chứa đúng ${breakdown.total} mục phân tách minh bạch theo vai trò:`
                : `Rather than calling every entry a generic "component", registry.json exposes ${breakdown.total} distinct items organized by role:`}
            </p>
            <div className="border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                    <th className="py-2.5 px-4 whitespace-nowrap">{isVi ? "Nhóm" : "Layer"}</th>
                    <th className="py-2.5 px-4 whitespace-nowrap">{isVi ? "Số lượng" : "Count"}</th>
                    <th className="py-2.5 px-4 whitespace-nowrap">{isVi ? "Mô tả" : "Scope"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--folio-rule)]">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[var(--folio-fg)]">Foundation</td>
                    <td className="py-2.5 px-4 folio-font-mono folio-num font-semibold text-[var(--folio-accent)]">{breakdown.foundation}</td>
                    <td className="py-2.5 px-4 text-[var(--folio-muted)]">
                      {isVi ? "folio-styles (CSS tokens + 5 chất liệu), folio-provider, folio-icons" : "folio-styles (CSS tokens + 5 materials), folio-provider, folio-icons"}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[var(--folio-fg)]">{isVi ? "Thành phần UI" : "UI Components"}</td>
                    <td className="py-2.5 px-4 folio-font-mono folio-num font-semibold text-[var(--folio-accent)]">{breakdown.ui}</td>
                    <td className="py-2.5 px-4 text-[var(--folio-muted)]">
                      {isVi ? "Base UI primitives, Micro-Craft & biên tập (Byline, Footnote, ReadingProgress)" : "Base UI primitives, Micro-Craft & editorial primitives (Byline, Footnote, ReadingProgress)"}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[var(--folio-fg)]">{isVi ? "Khối biên tập & in ấn" : "Editorial & Print Blocks"}</td>
                    <td className="py-2.5 px-4 folio-font-mono folio-num font-semibold text-[var(--folio-accent)]">{breakdown.blocks}</td>
                    <td className="py-2.5 px-4 text-[var(--folio-muted)]">
                      {isVi ? "ArticleHeader, PageSpread, IssueCover, PrintPreview, StampButton, MarginNote, Data/Workspace" : "ArticleHeader, PageSpread, IssueCover, PrintPreview, StampButton, MarginNote, Data/Workspace"}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[var(--folio-fg)]">{isVi ? "Xưởng & Mẫu App" : "Studios & Templates"}</td>
                    <td className="py-2.5 px-4 folio-font-mono folio-num font-semibold text-[var(--folio-accent)]">{breakdown.studiosTemplates}</td>
                    <td className="py-2.5 px-4 text-[var(--folio-muted)]">
                      {isVi ? "3 xưởng tương tác + 4 mẫu ứng dụng hoàn chỉnh" : "3 interactive print studios + 4 complete full-app templates"}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[var(--folio-fg)]">{isVi ? "Biểu tượng nét mực" : "Editorial Ink Icons"}</td>
                    <td className="py-2.5 px-4 folio-font-mono folio-num text-[var(--folio-muted)]">{FOLIO_ICON_NAMES.length} SVG</td>
                    <td className="py-2.5 px-4 text-[var(--folio-muted)]">
                      {isVi ? "Đóng gói trong mục nền tảng folio-icons (không đếm trùng vào tổng registry)" : "Bundled inside the folio-icons foundation item (not double-counted in registry total)"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Installation */}
          <section className="folio-section-rule pt-8 space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "3. Cài đặt qua shadcn Registry (Khuyên dùng)" : "3. Installation via shadcn Registry (Recommended)"}
            </h2>
            <MarginCallout
              variant="correction"
              kicker={isVi ? "LƯU Ý PHÂN PHỐI" : "DISTRIBUTION NOTE"}
            >
              {isVi
                ? "Không chạy npm install folio-ui không scope — tên không scope trên npmjs.org thuộc dự án khác. Dùng shadcn Registry JSON bên dưới hoặc gói @trungtien-org/folio-ui từ GitHub/tarball."
                : "Do not run unscoped npm install folio-ui — that npmjs.org name belongs to an unrelated project. Use shadcn Registry JSON URLs below or @trungtien-org/folio-ui from GitHub/tarball."}
            </MarginCallout>
            <CodeBlock
              filename="install.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`npx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/folio-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/button.json\nnpx shadcn@latest add https://trungtien-org.github.io/folio-ui/r/article-header.json`}
            />
          </section>

          {/* 4. Tailwind CSS v4 Setup */}
          <section className="folio-section-rule pt-8 space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "4. Cấu hình Tailwind CSS v4 & Token" : "4. Tailwind CSS v4 Setup & Tokens"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "Nhập src/styles/folio/index.css ngay sau @import \"tailwindcss\". Mọi token màu, đường kẻ và kiểu chữ đều dùng tiền tố --folio-*."
                : "Import src/styles/folio/index.css immediately after @import \"tailwindcss\". All color, rule, motion, and typography tokens use the --folio-* prefix."}
            </p>
            <CodeBlock
              filename="src/index.css"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`@import "tailwindcss";\n@import "./styles/folio/index.css";\n\n/* Optional: override spot accent */\n[data-folio-theme="risograph"] {\n  --folio-accent: #c41874;\n}`}
            />
          </section>

          {/* 5. React 19 + SSR + Audio & Reduced Motion */}
          <section className="folio-section-rule pt-8 space-y-4">
            <h2 className="folio-font-display text-2xl font-bold text-[var(--folio-fg)]">
              {isVi ? "5. Next.js / SSR, Âm thanh & Giảm chuyển động" : "5. Next.js / SSR, Audio & Reduced Motion"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "FolioProvider tương thích SSR, hỗ trợ defaultMode=\"system\", tôn trọng prefers-reduced-motion và giữ âm thanh tắt mặc định (defaultSound={false})."
                : "FolioProvider is SSR-safe, supports defaultMode=\"system\", honors prefers-reduced-motion automatically, and keeps audio muted by default (defaultSound={false})."}
            </p>
            <CodeBlock
              filename="App.tsx"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={`"use client";\nimport { FolioProvider } from "@/components/ui/folio/folio-provider";\nimport { Button } from "@/components/ui/folio/button";\n\nexport function App() {\n  return (\n    <FolioProvider defaultTheme="broadsheet" defaultMode="system" defaultSound={false}>\n      <main className="folio-reading-surface min-h-dvh p-8">\n        <Button>Publish Issue</Button>\n      </main>\n    </FolioProvider>\n  );\n}`}
            />
          </section>
        </div>

        {/* Calm Right Rail */}
        <aside className="lg:col-span-4 min-w-0">
          <div className="folio-well p-5 space-y-6">
            <div className="space-y-3">
              <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
                {isVi ? "Trang chi tiết tiêu biểu" : "Featured /docs/:slug Pages"}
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
                {isVi ? "Endpoints AI & Registry" : "Machine-Readable Endpoints"}
              </h3>
              <a
                href={`${baseUrl}r/registry.json`}
                target="_blank"
                rel="noreferrer"
                className="folio-focus folio-num block py-1.5 border-b border-[var(--folio-rule)] text-[var(--folio-accent)] hover:underline"
              >
                /r/registry.json ({breakdown.total} items) →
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

            <div className="pt-4 border-t border-[var(--folio-rule)] space-y-1.5 text-xs folio-font-mono text-[var(--folio-muted)]">
              <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)] mb-2">
                {isVi ? "Thuộc tính HTML" : "HTML Data Attributes"}
              </h3>
              <div><code className="text-[var(--folio-fg)]">data-folio-theme</code> · 5 materials</div>
              <div><code className="text-[var(--folio-fg)]">data-folio-mode</code> · light | dark</div>
              <div><code className="text-[var(--folio-fg)]">data-folio-grain</code> · true | false</div>
              <div><code className="text-[var(--folio-fg)]">data-folio-bleed</code> · true | false</div>
              <div><code className="text-[var(--folio-fg)]">data-folio-reduced-motion</code> · true | false</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
