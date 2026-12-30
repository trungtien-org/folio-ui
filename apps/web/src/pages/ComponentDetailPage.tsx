import * as React from "react";
import {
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

const SWATCH_COLORS: Record<FolioTheme, string> = {
  risograph: "#FF48B0",
  broadsheet: "#141311",
  notebook: "#265F4B",
  blueprint: "#0A3666",
  zine: "#B81F17",
};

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
    setPreviewGrain(true);
    setPreviewReducedMotion(false);
    setPreviewViewport("full");
  }, [globalTheme, globalMode, slug]);

  const isPlaygroundCustomized =
    previewTheme !== globalTheme ||
    previewMode !== globalMode ||
    !previewGrain ||
    previewReducedMotion ||
    previewViewport !== "full";

  const resetPlayground = () => {
    setPreviewTheme(globalTheme);
    setPreviewMode(globalMode);
    setPreviewGrain(true);
    setPreviewReducedMotion(false);
    setPreviewViewport("full");
    playSound("ink-click", 0.18);
  };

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

  const liveUsageCode = React.useMemo(() => {
    if (!isPlaygroundCustomized || item.slug === "folio-provider" || item.slug === "folio-styles") {
      return item.code;
    }
    const providerAttrs = [
      `target="self"`,
      `defaultTheme="${previewTheme}"`,
      `defaultMode="${previewMode}"`,
      !previewGrain ? `defaultPaperGrain={false}` : null,
      previewReducedMotion ? `defaultReducedMotion` : null,
    ]
      .filter(Boolean)
      .join(" ");
    const indented = item.code
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n");
    return `<FolioProvider ${providerAttrs}>\n${indented}\n</FolioProvider>`;
  }, [
    isPlaygroundCustomized,
    item.slug,
    item.code,
    previewTheme,
    previewMode,
    previewGrain,
    previewReducedMotion,
  ]);

  const linkHandler = (targetPath: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    playSound("page-turn", 0.2);
    onNavigatePath(targetPath);
  };

  return (
    <div className="space-y-8 sm:space-y-10 min-w-0">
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

      {/* Editorial Specimen Title */}
      <header className="border-b border-[var(--folio-border)] pb-5">
        <div className="space-y-2.5 max-w-3xl">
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
          <p className="folio-font-serif text-base sm:text-lg text-[var(--folio-muted)] leading-relaxed m-0">
            {isVi ? item.descriptionVi : item.description}
          </p>
        </div>
      </header>

      {/* 1. Unified Specimen Playground Stage */}
      <section className="space-y-0">
        {/* Clean Docked Control Hairline (no 9-button rectangle clutter) */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 border-t border-b border-[var(--folio-rule)]">
          <div
            role="group"
            aria-label={isVi ? "Chọn chất liệu xem trước" : "Preview material"}
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5"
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
                  className={`folio-focus folio-touch-target inline-flex items-center gap-1.5 py-0.5 text-xs cursor-pointer bg-transparent border-0 border-b-2 transition-colors ${
                    active
                      ? "border-[var(--folio-accent)] text-[var(--folio-fg)] font-semibold"
                      : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2 w-2 shrink-0 ${
                      t.id === "blueprint" || t.id === "broadsheet" ? "rounded-none" : "rounded-full"
                    } border border-[var(--folio-muted)]/50`}
                    style={{ backgroundColor: SWATCH_COLORS[t.id] }}
                  />
                  <span>{isVi ? t.nameVi : t.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 folio-font-mono text-[11px] text-[var(--folio-muted)]">
            <button
              type="button"
              aria-pressed={previewMode === "dark"}
              onClick={() => setPreviewMode((m) => (m === "light" ? "dark" : "light"))}
              className="folio-focus folio-touch-target bg-transparent border-0 p-0 text-[var(--folio-fg)] font-semibold hover:text-[var(--folio-accent)] cursor-pointer"
            >
              {previewMode === "light" ? (isVi ? "Sáng" : "Light") : isVi ? "Tối" : "Dark"}
            </button>

            <span aria-hidden="true" className="text-[var(--folio-rule)]">
              ·
            </span>

            <button
              type="button"
              aria-pressed={previewGrain}
              onClick={() => setPreviewGrain((g) => !g)}
              className={`folio-focus folio-touch-target bg-transparent border-0 p-0 cursor-pointer ${
                previewGrain ? "text-[var(--folio-fg)]" : "text-[var(--folio-muted)]"
              }`}
            >
              {isVi ? (previewGrain ? "Thớ giấy: Bật" : "Thớ giấy: Tắt") : previewGrain ? "Grain: On" : "Grain: Off"}
            </button>

            <span aria-hidden="true" className="text-[var(--folio-rule)]">
              ·
            </span>

            <button
              type="button"
              aria-pressed={previewReducedMotion}
              onClick={() => setPreviewReducedMotion((r) => !r)}
              className={`folio-focus folio-touch-target bg-transparent border-0 p-0 cursor-pointer ${
                previewReducedMotion ? "text-[var(--folio-accent)] font-semibold" : "text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
              }`}
            >
              {isVi
                ? previewReducedMotion
                  ? "Giảm chuyển động"
                  : "Chuyển động chuẩn"
                : previewReducedMotion
                  ? "Reduced motion"
                  : "Standard motion"}
            </button>

            <span aria-hidden="true" className="hidden sm:inline text-[var(--folio-rule)]">
              ·
            </span>

            <button
              type="button"
              aria-pressed={previewViewport === "narrow"}
              onClick={() => setPreviewViewport((v) => (v === "full" ? "narrow" : "full"))}
              className={`folio-focus folio-touch-target hidden sm:inline bg-transparent border-0 p-0 cursor-pointer ${
                previewViewport === "narrow"
                  ? "text-[var(--folio-accent)] font-semibold"
                  : "text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
              }`}
            >
              {previewViewport === "full"
                ? isVi
                  ? "Khung rộng"
                  : "Full width"
                : isVi
                  ? "Khung 360px"
                  : "360px frame"}
            </button>

            {isPlaygroundCustomized && (
              <>
                <span aria-hidden="true" className="text-[var(--folio-rule)]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={resetPlayground}
                  className="folio-focus folio-touch-target bg-transparent border-0 p-0 text-[var(--folio-accent)] font-semibold hover:underline cursor-pointer"
                >
                  {isVi ? "Đặt lại" : "Reset"}
                </button>
              </>
            )}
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
          className="folio-paper border-x border-b border-[var(--folio-rule)] p-6 sm:p-10 overflow-x-auto"
        >
          <div
            className={`relative z-10 mx-auto ${
              previewViewport === "narrow"
                ? "max-w-[360px] border border-dashed border-[var(--folio-rule)] p-3 bg-[var(--folio-surface)]/85"
                : "w-full"
            }`}
          >
            {item.render(locale)}
          </div>
        </FolioProvider>
      </section>

      {/* 2. Two-Column Editorial Documentation Sheet (Usage, Props, Install + Hairline Colophon Rail) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
        <div className="lg:col-span-8 lg:pr-8 min-w-0 space-y-8">
          {/* Usage Example (reflects active Playground theme/mode/grain/reduced-motion state) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
                {isVi ? "Ví dụ sử dụng (JSX)" : "Usage Example (JSX)"}
              </h2>
              {isPlaygroundCustomized && (
                <span className="folio-font-mono text-[11px] text-[var(--folio-accent)]">
                  {isVi ? "Đồng bộ với Playground" : "Synced with Playground"}
                </span>
              )}
            </div>
            <CodeBlock
              filename={`${item.slug}.tsx`}
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              wrapLabel={wrapLabel}
              code={liveUsageCode}
            />
          </div>

          {/* TypeScript Props API Table (clean hairline editorial table) */}
          <div className="space-y-3 pt-6 border-t border-[var(--folio-rule)]">
            <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Thuộc tính TypeScript (Props API)" : "TypeScript Props API"}
            </h2>

            {meta.props.length > 0 ? (
              <div className="border-t border-b border-[var(--folio-border)] overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[var(--folio-border)] folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
                      <th className="py-2.5 pr-4 font-semibold">{isVi ? "Thuộc tính" : "Prop"}</th>
                      <th className="py-2.5 px-3 font-semibold">{isVi ? "Kiểu (TS)" : "Type"}</th>
                      <th className="py-2.5 px-3 font-semibold">{isVi ? "Bắt buộc" : "Required"}</th>
                      <th className="py-2.5 pl-3 font-semibold">Interface</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--folio-rule)]">
                    {meta.props.map((row) => (
                      <tr key={`${row.interfaceName}.${row.name}`}>
                        <td className="py-2.5 pr-4 folio-font-mono font-semibold text-[var(--folio-accent)] whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-2.5 px-3 folio-font-mono text-[var(--folio-fg)]">
                          <code>{row.type}</code>
                        </td>
                        <td className="py-2.5 px-3 folio-font-mono text-[var(--folio-muted)]">
                          {row.required ? (isVi ? "Có" : "Yes") : isVi ? "Tùy chọn" : "Optional"}
                        </td>
                        <td className="py-2.5 pl-3 folio-font-mono text-[var(--folio-muted)]">
                          {row.interfaceName}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-[var(--folio-muted)] leading-relaxed m-0">
                {isVi
                  ? "Thành phần này chuyển tiếp toàn bộ thuộc tính chuẩn của phần tử HTML / @base-ui/react gốc cùng className."
                  : "This item forwards standard HTML / @base-ui/react primitive props plus className."}
              </p>
            )}
          </div>

          {/* Installation */}
          <div className="space-y-3 pt-6 border-t border-[var(--folio-rule)]">
            <h2 className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
              {isVi ? "Cài đặt qua shadcn Registry" : "Installation via shadcn Registry"}
            </h2>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed m-0">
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
        </div>

        {/* Hairline Editorial Colophon Rail (no heavy gray box card) */}
        <aside className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-[var(--folio-rule)] min-w-0 space-y-6">
          <div className="space-y-3.5">
            <h3 className="folio-font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--folio-fg)] border-b border-[var(--folio-border)] pb-1.5">
              {isVi ? "Thông số Registry" : "Registry Colophon"}
            </h3>

            <dl className="space-y-3.5 text-xs folio-font-mono m-0">
              <div>
                <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                  {isVi ? "Đường dẫn JSON" : "Registry JSON URL"}
                </dt>
                <dd className="m-0">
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
                <dd className="m-0 flex flex-wrap gap-x-2.5 gap-y-1 text-[var(--folio-fg)]">
                  {meta.dependencies.length > 0 ? (
                    meta.dependencies.map((d) => (
                      <code key={d} className="text-xs underline underline-offset-4 decoration-[var(--folio-rule)]">
                        {d}
                      </code>
                    ))
                  ) : (
                    <span className="text-[var(--folio-muted)]">
                      {isVi ? "Chỉ React 19" : "React 19 only"}
                    </span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-[var(--folio-muted)] uppercase tracking-wider mb-1">
                  {isVi ? "Phụ thuộc Registry" : "Registry Dependencies"}
                </dt>
                <dd className="m-0 flex flex-wrap gap-x-2.5 gap-y-1">
                  {meta.registryDependencies.length > 0 ? (
                    meta.registryDependencies.map((depUrl) => {
                      const depSlug = slugFromDepUrl(depUrl);
                      return (
                        <a
                          key={depUrl}
                          href={hrefForPath(`/docs/${depSlug}`)}
                          onClick={linkHandler(`/docs/${depSlug}`)}
                          className="folio-focus text-[var(--folio-accent)] hover:underline"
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
                <dd className="m-0 space-y-1">
                  {meta.targets.map((t) => (
                    <div
                      key={t}
                      className="text-[11px] text-[var(--folio-fg)] break-all py-0.5 border-b border-[var(--folio-rule)] last:border-b-0"
                    >
                      {t}
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-5 border-t border-[var(--folio-rule)] space-y-2">
            <h3 className="folio-font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--folio-fg)]">
              {isVi ? "Ghi chú truy cập (A11y)" : "Accessibility Notes"}
            </h3>
            <ul className="text-xs text-[var(--folio-muted)] space-y-1.5 list-disc pl-4 leading-relaxed m-0">
              <li>
                {isVi
                  ? "Viền :focus-visible 2px rõ nét trên 5 chất liệu × Sáng/Tối."
                  : "Visible 2px :focus-visible outline across all 5 stocks × Light/Dark."}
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
        </aside>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label={isVi ? "Điều hướng tài liệu" : "Component navigation"}
        className="pt-5 border-t border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-3 text-sm"
      >
        {prev ? (
          <a
            href={hrefForPath(`/docs/${prev.slug}`)}
            onClick={linkHandler(`/docs/${prev.slug}`)}
            className="folio-focus font-medium text-[var(--folio-fg)] hover:text-[var(--folio-accent)] no-underline"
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
            className="folio-focus font-medium text-[var(--folio-fg)] hover:text-[var(--folio-accent)] no-underline"
          >
            {isVi ? next.titleVi : next.title} →
          </a>
        )}
      </nav>
    </div>
  );
}
