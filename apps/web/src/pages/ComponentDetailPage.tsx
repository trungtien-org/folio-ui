import * as React from "react";
import {
  Badge,
  Button,
  CodeBlock,
  FOLIO_THEMES,
  FolioProvider,
  useFolio,
  type FolioMode,
  type FolioTheme,
} from "@trungtien-org/folio-ui";
import registryMetaRaw from "../generated/registry-meta.json";
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS } from "../showcase";
import { hrefForPath, isModifiedClick } from "../lib/router";
import type { Locale } from "../i18n/translations";

interface PropRow {
  interfaceName: string;
  name: string;
  required: boolean;
  type: string;
}

interface RegistryItemMeta {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  targets: string[];
  props: PropRow[];
}

const REGISTRY_META = registryMetaRaw as Record<string, RegistryItemMeta>;
const REGISTRY_BASE = "https://trungtien-org.github.io/folio-ui/r";

function slugFromDepUrl(url: string): string {
  const m = url.match(/\/r\/([^/]+?)\.json$/);
  return m ? m[1] : url;
}

export function ComponentDetailPage({
  slug,
  locale,
  onNavigatePath,
}: {
  slug: string;
  locale: Locale;
  onNavigatePath: (path: string) => void;
}) {
  const isVi = locale === "vi";
  const { theme: globalTheme, mode: globalMode, playSound } = useFolio();
  const [previewTheme, setPreviewTheme] = React.useState<FolioTheme>(globalTheme);
  const [previewMode, setPreviewMode] = React.useState<FolioMode>(globalMode);

  React.useEffect(() => {
    setPreviewTheme(globalTheme);
    setPreviewMode(globalMode);
  }, [globalTheme, globalMode, slug]);

  const index = SHOWCASE_ITEMS.findIndex((i) => i.slug === slug);
  const item = index >= 0 ? SHOWCASE_ITEMS[index] : undefined;
  const meta = REGISTRY_META[slug];

  if (!item || !meta) {
    return (
      <div className="folio-sheet p-8 space-y-4 text-center">
        <span className="folio-font-mono text-xs uppercase tracking-widest text-[var(--folio-accent)]">
          404 · REGISTRY ITEM NOT FOUND
        </span>
        <h1 className="folio-font-display text-3xl font-bold text-[var(--folio-fg)]">
          {isVi ? `Không tìm thấy mục "${slug}"` : `Component "${slug}" not found`}
        </h1>
        <p className="text-sm text-[var(--folio-muted)]">
          {isVi
            ? "Mục này không có trong registry.json hiện tại. Hãy duyệt danh mục 106 thành phần."
            : "This slug is not present in registry.json. Browse all 106 live components and blocks."}
        </p>
        <div>
          <a
            href={hrefForPath("/components")}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onNavigatePath("/components");
            }}
            className="folio-btn folio-focus inline-flex items-center px-4 py-2 text-xs folio-font-mono font-semibold bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border border-[var(--folio-border)]"
          >
            {isVi ? "← Về danh mục thành phần" : "← Browse Components"}
          </a>
        </div>
      </div>
    );
  }

  const prev = index > 0 ? SHOWCASE_ITEMS[index - 1] : null;
  const next = index < SHOWCASE_ITEMS.length - 1 ? SHOWCASE_ITEMS[index + 1] : null;
  const catMeta = SHOWCASE_CATEGORIES.find((c) => c.id === item.category);
  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const cliCmd = `node packages/cli/dist/index.js add ${item.slug}`;
  const copyLabel = isVi ? "Sao chép" : "Copy";
  const copiedLabel = isVi ? "Đã chép ✓" : "Copied ✓";
  const wrapLabel = isVi ? "Xuống dòng" : "Wrap";

  const linkHandler = (targetPath: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    playSound("page-turn", 0.2);
    onNavigatePath(targetPath);
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 folio-font-mono text-xs text-[var(--folio-muted)]">
        <a
          href={hrefForPath("/docs")}
          onClick={linkHandler("/docs")}
          className="folio-focus hover:text-[var(--folio-accent)]"
        >
          {isVi ? "Tài liệu" : "Docs"}
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={hrefForPath(meta.type === "registry:block" ? "/blocks" : "/components")}
          onClick={linkHandler(meta.type === "registry:block" ? "/blocks" : "/components")}
          className="folio-focus hover:text-[var(--folio-accent)]"
        >
          {meta.type === "registry:block"
            ? isVi
              ? "Khối In"
              : "Blocks"
            : isVi
              ? "Thành Phần"
              : "Components"}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--folio-fg)] font-semibold">{item.slug}</span>
      </nav>

      {/* Header */}
      <div className="border-b-2 border-[var(--folio-border)] pb-5 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{meta.type}</Badge>
          {catMeta && <Badge variant="outline">{isVi ? catMeta.vi : catMeta.en}</Badge>}
          <span className="folio-font-mono text-xs text-[var(--folio-muted)]">
            #{String(index + 1).padStart(3, "0")} / {SHOWCASE_ITEMS.length}
          </span>
        </div>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)]">
          {isVi ? item.titleVi : item.title}
        </h1>
        <p className="text-base text-[var(--folio-muted)] max-w-3xl leading-relaxed">
          {isVi ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Live Preview with Dedicated 5-Material × Light/Dark Switcher */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
            {isVi ? "1. Xem Trước Trực Tiếp Trên 5 Chất Liệu Giấy" : "1. Live Interactive Preview × 5 Materials"}
          </h2>
          <div className="flex flex-wrap items-center gap-1.5">
            {FOLIO_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playSound("page-turn", 0.2);
                  setPreviewTheme(t.id);
                }}
                aria-pressed={previewTheme === t.id}
                className={`folio-focus folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer transition-colors ${
                  previewTheme === t.id
                    ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                    : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
                }`}
              >
                {isVi ? t.nameVi : t.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPreviewMode((m) => (m === "light" ? "dark" : "light"))}
              className="folio-focus folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] cursor-pointer"
            >
              {previewMode === "light" ? (isVi ? "☀ Sáng" : "☀ Light") : isVi ? "☾ Tối" : "☾ Dark"}
            </button>
          </div>
        </div>

        <FolioProvider
          key={`${previewTheme}-${previewMode}`}
          target="self"
          defaultTheme={previewTheme}
          defaultMode={previewMode}
          defaultPaperGrain
          defaultSound={false}
          className="folio-paper folio-sheet p-5 sm:p-8 overflow-x-auto"
        >
          <div className="relative z-10">{item.render(locale)}</div>
        </FolioProvider>
      </section>

      {/* Install & Usage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "2. Cài Đặt (Chạy Thật Qua shadcn Registry)" : "2. Installation (Works Today via shadcn Registry)"}
            </h2>
            <p className="text-xs text-[var(--folio-muted)]">
              {isVi
                ? "Tự động tải đầy đủ file phụ thuộc và rewrite import sang @/lib/folio/* & @/components/ui/folio/*."
                : "Automatically installs all dependencies and writes clean @/lib/folio/* & @/components/ui/folio/* imports."}
            </p>
            <CodeBlock
              filename="shadcn-registry.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={shadcnCmd}
            />
          </div>

          <div className="space-y-2">
            <h3 className="folio-font-mono text-xs uppercase tracking-wider text-[var(--folio-muted)] font-semibold">
              {isVi ? "Hoặc chạy CLI nội bộ (@trungtien-org/folio-ui-cli — GitHub / tarball)" : "Or run standalone local CLI (@trungtien-org/folio-ui-cli — GitHub / tarball)"}
            </h3>
            <CodeBlock
              filename="local-cli.sh"
              defaultWrap
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={cliCmd}
            />
          </div>

          <div className="space-y-2">
            <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "3. Ví Dụ Sử Dụng (JSX)" : "3. Usage Example (JSX)"}
            </h2>
            <CodeBlock
              filename={`${item.slug}.tsx`}
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={item.code}
            />
          </div>
        </div>

        {/* Right Aside: Dependencies & Installed Target Paths */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="folio-sheet p-5 space-y-4">
            <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
              {isVi ? "Thông Số Registry" : "Registry Specification"}
            </h3>

            <dl className="space-y-3 text-xs folio-font-mono">
              <div>
                <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                  {isVi ? "Đường dẫn JSON" : "Registry JSON URL"}
                </dt>
                <dd>
                  <a
                    href={`${REGISTRY_BASE}/${item.slug}.json`}
                    target="_blank"
                    rel="noreferrer"
                    className="folio-focus text-[var(--folio-accent)] hover:underline break-all"
                  >
                    {`${REGISTRY_BASE}/${item.slug}.json ↗`}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                  {isVi ? "Thư viện npm cần thiết" : "External npm Dependencies"}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {meta.dependencies.length > 0 ? (
                    meta.dependencies.map((d) => (
                      <Badge key={d} variant="outline">
                        {d}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-[var(--folio-muted)]">
                      {isVi ? "Không cần gói ngoài (chỉ React 19)" : "None (React 19 only)"}
                    </span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                  {isVi ? "Phụ thuộc Registry" : "Registry Dependencies"}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {meta.registryDependencies.length > 0 ? (
                    meta.registryDependencies.map((depUrl) => {
                      const depSlug = slugFromDepUrl(depUrl);
                      return (
                        <a
                          key={depUrl}
                          href={hrefForPath(`/docs/${depSlug}`)}
                          onClick={linkHandler(`/docs/${depSlug}`)}
                          className="folio-focus inline-flex items-center px-2 py-0.5 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] hover:underline"
                        >
                          {depSlug}
                        </a>
                      );
                    })
                  ) : (
                    <span className="text-[var(--folio-muted)]">{isVi ? "Độc lập" : "Standalone"}</span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                  {isVi ? "Tệp đích khi cài đặt" : "Installed Target Files"}
                </dt>
                <dd className="space-y-1">
                  {meta.targets.map((t) => (
                    <div key={t} className="folio-inset px-2 py-1 text-[11px] break-all">
                      {t}
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="folio-sheet p-5 space-y-2">
            <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
              {isVi ? "Khả Năng Truy Cập (A11y)" : "Accessibility Notes"}
            </h3>
            <ul className="text-xs text-[var(--folio-muted)] space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>
                {isVi
                  ? "Hiển thị viền :focus-visible 2px sắc nét trên đủ 10 tổ hợp chất liệu × Sáng/Tối."
                  : "Crisp 2px :focus-visible ring verified across all 10 material × mode combinations."}
              </li>
              <li>
                {isVi
                  ? "Tự động tôn trọng prefers-reduced-motion và data-folio-reduced-motion."
                  : "Respects OS prefers-reduced-motion and data-folio-reduced-motion automatically."}
              </li>
              <li>
                {isVi
                  ? "Tương phản chữ đạt chuẩn WCAG AAA cho chữ chính & chữ phụ trên toàn bộ 5 chất liệu."
                  : "WCAG AAA contrast verified for primary & muted ink across all 5 print materials."}
              </li>
            </ul>
          </div>
        </aside>
      </section>

      {/* TypeScript Props API Table */}
      <section className="space-y-3">
        <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
          {isVi ? "4. Bảng Thuộc Tính TypeScript (Props API)" : "4. TypeScript Props API"}
        </h2>

        {meta.props.length > 0 ? (
          <div className="folio-sheet overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  <th className="py-2.5 px-4">{isVi ? "Thuộc tính" : "Prop"}</th>
                  <th className="py-2.5 px-4">{isVi ? "Kiểu dữ liệu (TS)" : "Type"}</th>
                  <th className="py-2.5 px-4">{isVi ? "Bắt buộc" : "Required"}</th>
                  <th className="py-2.5 px-4">Interface</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--folio-rule)]">
                {meta.props.map((row) => (
                  <tr key={`${row.interfaceName}.${row.name}`}>
                    <td className="py-2.5 px-4 folio-font-mono font-semibold text-[var(--folio-accent)] whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-2.5 px-4 folio-font-mono text-[var(--folio-fg)]">
                      <code>{row.type}</code>
                    </td>
                    <td className="py-2.5 px-4 folio-font-mono text-[var(--folio-muted)]">
                      {row.required ? (isVi ? "Có" : "Yes") : isVi ? "Tùy chọn" : "Optional"}
                    </td>
                    <td className="py-2.5 px-4 folio-font-mono text-[var(--folio-muted)]">
                      {row.interfaceName}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="folio-sheet p-5 text-sm text-[var(--folio-muted)]">
            {isVi
              ? "Thành phần này kế thừa trực tiếp toàn bộ props chuẩn của phần tử HTML / @base-ui/react gốc cùng className."
              : "This item forwards standard HTML / @base-ui/react primitive props plus className."}
          </div>
        )}
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label={isVi ? "Điều hướng thành phần" : "Component navigation"}
        className="pt-4 border-t border-[var(--folio-border)] flex flex-wrap items-center justify-between gap-3"
      >
        {prev ? (
          <a
            href={hrefForPath(`/docs/${prev.slug}`)}
            onClick={linkHandler(`/docs/${prev.slug}`)}
            className="folio-focus"
          >
            <Button variant="outline" size="sm" type="button" tabIndex={-1}>
              ← {isVi ? prev.titleVi : prev.title}
            </Button>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a
            href={hrefForPath(`/docs/${next.slug}`)}
            onClick={linkHandler(`/docs/${next.slug}`)}
            className="folio-focus"
          >
            <Button variant="outline" size="sm" type="button" tabIndex={-1}>
              {isVi ? next.titleVi : next.title} →
            </Button>
          </a>
        )}
      </nav>
    </div>
  );
}
