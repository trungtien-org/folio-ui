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
} from "folio-ui";
import type { Locale } from "../i18n/translations";

export function DocsPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const baseUrl = import.meta.env.BASE_URL || "/";

  return (
    <div className="space-y-10">
      <div className="border-b border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "TÀI LIỆU KỸ THUẬT & TUYÊN NGÔN THIẾT KẾ" : "DOCUMENTATION & PRINT MANIFESTO"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {isVi ? "Kiến Trúc Folio UI & Hướng Dẫn Tích Hợp" : "Architecture, Tokens & Integration Guide"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="folio-sheet p-6">
            <MarginNoteContainer>
              <DropCapArticle
                kicker={isVi ? "NGHIÊN CỨU NỀN TẢNG" : "RESEARCH FOUNDATIONS"}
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
                      ? "Tất cả 10 bảng màu (5 chất liệu × Sáng/Tối) đều đạt tương phản chữ AAA (>13:1) theo chuẩn WCAG."
                      : "All 10 material palettes (5 materials × Light/Dark) pass WCAG AAA body contrast (>13:1)."}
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

          <CodeBlock
            filename="App.tsx"
            code={`import {
  FolioProvider,
  FolioThemeSwitcher,
  EditorialMasthead,
  DropCapArticle,
  MarginNote,
  MarginNoteContainer,
  StampButton,
} from "folio-ui";
import "folio-ui/styles.css";

export function App() {
  return (
    <FolioProvider defaultTheme="risograph" defaultMode="light" defaultPaperGrain>
      <main className="folio-paper min-h-screen p-8 space-y-6">
        <FolioThemeSwitcher />
        <EditorialMasthead publication="THE MERIDIAN PRESS" />
        <MarginNoteContainer>
          <DropCapArticle headline="Crafted for Deep Reading">
            <p>
              Tactile digital publishing begins with calm paper contrast.
              <MarginNote number={1}>Sidenotes appear in the wide margin.</MarginNote>
            </p>
          </DropCapArticle>
        </MarginNoteContainer>
        <StampButton stampText="APPROVED">Approve Proof</StampButton>
      </main>
    </FolioProvider>
  );
}`}
          />
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>{isVi ? "Chỉ mục AI & Registry" : "Machine-Readable Endpoints"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs folio-font-mono">
              <a
                href={`${baseUrl}r/registry.json`}
                target="_blank"
                rel="noreferrer"
                className="block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /r/registry.json →
              </a>
              <a
                href={`${baseUrl}llms.txt`}
                target="_blank"
                rel="noreferrer"
                className="block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /llms.txt →
              </a>
              <a
                href={`${baseUrl}r/stamp-button.json`}
                target="_blank"
                rel="noreferrer"
                className="block p-2.5 folio-inset hover:border-[var(--folio-accent)] text-[var(--folio-accent)]"
              >
                /r/stamp-button.json →
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{isVi ? "Thuộc tính HTML" : "HTML Data Attributes"}</CardTitle>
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
