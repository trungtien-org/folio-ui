import * as React from "react";
import {
  Badge,
  buttonVariants,
  CodeBlock,
  CopyField,
  EmptyState,
  FOLIO_THEMES,
  FolioProvider,
  MagnifierIcon,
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
  const [previewGrain, setPreviewGrain] = React.useState(true);
  const [previewReducedMotion, setPreviewReducedMotion] = React.useState(false);
  const [previewViewport, setPreviewViewport] = React.useState<"full" | "narrow">("full");

  React.useEffect(() => {
    setPreviewTheme(globalTheme);
    setPreviewMode(globalMode);
  }, [globalTheme, globalMode, slug]);

  const index = SHOWCASE_ITEMS.findIndex((i) => i.slug === slug);
  const item = index >= 0 ? SHOWCASE_ITEMS[index] : undefined;
  const meta = REGISTRY_META[slug];

  if (!item || !meta) {
    return (
      <EmptyState
        icon={<MagnifierIcon size={24} />}
        kicker="404 · NOT FOUND"
        title={isVi ? `Không tìm thấy mục "${slug}"` : `Item "${slug}" not found`}
        description={
          isVi
            ? `Mục này không có trong registry.json hiện tại (${SHOWCASE_ITEMS.length} mục). Hãy mở danh mục để tìm kiếm.`
            : `This slug is not present in registry.json (${SHOWCASE_ITEMS.length} items). Browse the full catalog.`
        }
        action={
          <a
            href={hrefForPath("/components")}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onNavigatePath("/components");
            }}
            className={`${buttonVariants({ variant: "primary", size: "sm" })} no-underline`}
          >
            {isVi ? "← Về danh mục" : "← Browse Catalog"}
          </a>
        }
      />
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
    <div className="space-y-8 min-w-0">
      {/* Quiet Editorial Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 folio-font-mono text-xs text-[var(--folio-muted)]"
      >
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
              ? "Khối in"
              : "Blocks"
            : isVi
              ? "Thành phần"
              : "Components"}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--folio-fg)] font-semibold">{item.slug}</span>
      </nav>

      {/* Calm Header — zero loud print stamps or #080/118 badges */}
      <header className="border-b border-[var(--folio-border)] pb-5 space-y-2.5 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
          {catMeta && (
            <span className="text-[var(--folio-accent)] font-semibold">
              {isVi ? catMeta.vi : catMeta.en}
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span>{meta.type}</span>
        </div>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
          {isVi ? item.titleVi : item.title}
        </h1>
        <p className="text-base text-[var(--folio-muted)] leading-relaxed">
          {isVi ? item.descriptionVi : item.description}
        </p>
      </header>

      {/* 1. Interactive Playground (halftone & paper textures strictly live inside the stage) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
            {isVi ? "Xem trước tương tác" : "Interactive Playground"}
          </h2>

          {/* Responsive Wrapping Material & State Controls (zero horizontal clipping at 320px/390px) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="group"
              aria-label={isVi ? "Chọn chất liệu xem trước" : "Preview material"}
              className="flex flex-wrap items-center gap-1"
            >
              {FOLIO_THEMES.map((t) => {
                const active = previewTheme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setPreviewTheme(t.id);
                      playSound("page-turn", 0.2);
                    }}
                    className={`folio-focus folio-touch-target px-2.5 py-1 text-xs rounded-[var(--folio-radius-sm)] border cursor-pointer transition-colors ${
                      active
                        ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                        : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
                    }`}
                  >
                    {isVi ? t.nameVi : t.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={previewMode === "dark"}
              onClick={() => setPreviewMode((m) => (m === "light" ? "dark" : "light"))}
              className="folio-focus folio-touch-target folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] hover:border-[var(--folio-border)] cursor-pointer"
            >
              {previewMode === "light" ? (isVi ? "☀ Sáng" : "☀ Light") : isVi ? "☾ Tối" : "☾ Dark"}
            </button>

            <button
              type="button"
              aria-pressed={previewGrain}
              onClick={() => setPreviewGrain((g) => !g)}
              className="folio-focus folio-touch-target folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] cursor-pointer"
            >
              {isVi ? (previewGrain ? "Hạt: Bật" : "Hạt: Tắt") : previewGrain ? "Grain: On" : "Grain: Off"}
            </button>

            <button
              type="button"
              aria-pressed={previewReducedMotion}
              onClick={() => setPreviewReducedMotion((r) => !r)}
              className="folio-focus folio-touch-target folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] cursor-pointer"
            >
              {isVi
                ? previewReducedMotion
                  ? "Giảm chuyển động: Bật"
                  : "Chuyển động: Chuẩn"
                : previewReducedMotion
                  ? "Reduced Motion"
                  : "Motion: Normal"}
            </button>

            <button
              type="button"
              aria-pressed={previewViewport === "narrow"}
              onClick={() => setPreviewViewport((v) => (v === "full" ? "narrow" : "full"))}
              className="folio-focus folio-touch-target hidden sm:inline-flex folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] cursor-pointer"
            >
              {previewViewport === "full"
                ? isVi
                  ? "Khung: Rộng"
                  : "Width: Full"
                : isVi
                  ? "Khung: 360px"
                  : "Width: 360px"}
            </button>
          </div>
        </div>

        {/* Isolated Print Material Demo Stage */}
        <FolioProvider
          key={`${previewTheme}-${previewMode}-${previewGrain}-${previewReducedMotion}`}
          target="self"
          defaultTheme={previewTheme}
          defaultMode={previewMode}
          defaultPaperGrain={previewGrain}
          defaultReducedMotion={previewReducedMotion}
          defaultSound={false}
          className="folio-paper border border-[var(--folio-border)] rounded-[var(--folio-radius)] p-5 sm:p-8 overflow-x-auto"
        >
          <div
            className={`relative z-10 mx-auto ${
              previewViewport === "narrow"
                ? "max-w-[360px] border border-dashed border-[var(--folio-rule)] p-3 bg-[var(--folio-surface)]/80"
                : "w-full"
            }`}
          >
            {item.render(locale)}
          </div>
        </FolioProvider>
      </section>

      {/* 2. Install & Usage + Clean Colophon Aside */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <div className="space-y-3">
            <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Cài đặt qua shadcn Registry" : "Installation via shadcn Registry"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {isVi
                ? "Tự động tải đầy đủ tệp phụ thuộc và viết import sạch @/lib/folio/* & @/components/ui/folio/*."
                : "Automatically resolves dependencies and writes clean @/lib/folio/* & @/components/ui/folio/* imports."}
            </p>
            <CopyField
              label="shadcn Registry"
              prefix="$"
              value={shadcnCmd}
              copyLabel={copyLabel}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
            />
            <CopyField
              label={isVi ? "CLI nội bộ (GitHub / tarball)" : "Local CLI (GitHub / tarball)"}
              prefix="$"
              value={cliCmd}
              copyLabel={copyLabel}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
              compact
            />
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[var(--folio-rule)]">
            <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Ví dụ sử dụng (JSX)" : "Usage Example (JSX)"}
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

        {/* Clean Hairline Specification Panel (no heavy risograph drop-shadow box) */}
        <aside className="lg:col-span-5 min-w-0">
          <div className="folio-well p-5 space-y-5">
            <div className="space-y-3.5">
              <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)]">
                {isVi ? "Thông số Registry" : "Registry Specification"}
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
                      {`${REGISTRY_BASE}/`}
                      <span className="whitespace-nowrap">{`${item.slug}.json\u00A0↗`}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                    {isVi ? "Gói npm cần thiết" : "External npm Dependencies"}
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
                            className="folio-focus inline-flex items-center px-2 py-0.5 border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface)] text-[var(--folio-accent)] hover:border-[var(--folio-accent)] hover:underline no-underline"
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
                    {isVi ? "Tệp cài vào dự án" : "Target Files"}
                  </dt>
                  <dd className="space-y-1">
                    {meta.targets.map((t) => (
                      <div
                        key={t}
                        className="px-2.5 py-1 text-[11px] bg-[var(--folio-surface)] border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] break-all"
                      >
                        {t}
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[var(--folio-rule)] space-y-2">
              <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)]">
                {isVi ? "Ghi chú truy cập (A11y)" : "Accessibility Notes"}
              </h3>
              <ul className="text-xs text-[var(--folio-muted)] space-y-1.5 list-disc pl-4 leading-relaxed">
                <li>
                  {isVi
                    ? "Viền :focus-visible 2px tương phản rõ trên 5 chất liệu × Sáng/Tối."
                    : "Visible 2px :focus-visible outline across all 5 materials × Light/Dark."}
                </li>
                <li>
                  {isVi
                    ? "Tôn trọng OS prefers-reduced-motion và data-folio-reduced-motion."
                    : "Honors OS prefers-reduced-motion and data-folio-reduced-motion."}
                </li>
                <li>
                  {isVi
                    ? "Tỷ lệ tương phản cặp token nền/chữ được đo tự động trong Vitest (fg/muted ≥ 7:1, accent ≥ 4.5:1 trên 10 bảng màu)."
                    : "Token pair contrast is programmatically verified in Vitest across 10 palettes (fg/muted ≥ 7:1, accent ≥ 4.5:1)."}
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </section>

      {/* 3. TypeScript Props API Table */}
      <section className="space-y-3 pt-4 border-t border-[var(--folio-rule)]">
        <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
          {isVi ? "Thuộc tính TypeScript (Props API)" : "TypeScript Props API"}
        </h2>

        {meta.props.length > 0 ? (
          <div className="border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--folio-border)] bg-[var(--folio-surface-alt)] folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                  <th className="py-2.5 px-4">{isVi ? "Thuộc tính" : "Prop"}</th>
                  <th className="py-2.5 px-4">{isVi ? "Kiểu (TS)" : "Type"}</th>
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
          <div className="folio-well p-4 text-sm text-[var(--folio-muted)]">
            {isVi
              ? "Thành phần này chuyển tiếp toàn bộ thuộc tính chuẩn của phần tử HTML / @base-ui/react gốc cùng className."
              : "This item forwards standard HTML / @base-ui/react primitive props plus className."}
          </div>
        )}
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label={isVi ? "Điều hướng tài liệu" : "Component navigation"}
        className="pt-4 border-t border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-3"
      >
        {prev ? (
          <a
            href={hrefForPath(`/docs/${prev.slug}`)}
            onClick={linkHandler(`/docs/${prev.slug}`)}
            className={`${buttonVariants({ variant: "outline", size: "sm" })} no-underline`}
          >
            ← {isVi ? prev.titleVi : prev.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a
            href={hrefForPath(`/docs/${next.slug}`)}
            onClick={linkHandler(`/docs/${next.slug}`)}
            className={`${buttonVariants({ variant: "outline", size: "sm" })} no-underline`}
          >
            {isVi ? next.titleVi : next.title} →
          </a>
        )}
      </nav>
    </div>
  );
}
