import * as React from "react";
import {
  Badge,
  Button,
  CodeBlock,
  CopyField,
  Drawer,
  EmptyState,
  FOLIO_ICON_NAMES,
  MagnifierIcon,
  useFolio,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";
import { getCatalogBreakdown, rankCatalogItems } from "../lib/catalog-search";
import { hrefForPath, isModifiedClick } from "../lib/router";
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_ITEMS,
  type ShowcaseCategory,
  type ShowcaseEntry,
} from "../showcase";

const REGISTRY_BASE = "https://trungtien-org.github.io/folio-ui/r";
const BLOCK_CATEGORIES = new Set<ShowcaseCategory>([
  "print",
  "data-ops",
  "ai-dev",
  "workspace",
  "saas-delight",
  "studios-templates",
]);

function ShowcaseCard({
  item,
  locale,
  onInspect,
  onNavigatePath,
}: {
  item: ShowcaseEntry;
  locale: Locale;
  onInspect: (item: ShowcaseEntry) => void;
  onNavigatePath: (path: string) => void;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState(false);

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const catMeta = SHOWCASE_CATEGORIES.find((c) => c.id === item.category);
  const detailPath = `/docs/${item.slug}`;

  const openDocs = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    playSound("page-turn", 0.2);
    onNavigatePath(detailPath);
  };

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(shadcnCmd);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
    playSound("ink-click", 0.2);
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1600);
  };

  return (
    <article
      id={`item-${item.slug}`}
      className={`folio-catalog-card flex flex-col min-w-0 ${
        item.wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Calm Editorial Card Header */}
      <div className="px-4 py-3 border-b border-[var(--folio-rule)] space-y-1">
        <div className="flex items-baseline justify-between gap-2 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
            <h3 className="folio-font-display text-base font-bold text-[var(--folio-fg)] leading-tight">
              <a
                href={hrefForPath(detailPath)}
                onClick={openDocs}
                className="folio-focus hover:text-[var(--folio-accent)] no-underline text-inherit"
              >
                {isVi ? item.titleVi : item.title}
              </a>
            </h3>
            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)]">
              {item.slug}
            </span>
          </div>

          {catMeta && (
            <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] shrink-0">
              {isVi ? catMeta.vi : catMeta.en}
            </span>
          )}
        </div>

        <p className="text-xs text-[var(--folio-muted)] leading-snug line-clamp-2">
          {isVi ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Live Interactive Stage */}
      <div className="p-4 sm:p-5 flex-1 min-w-0 bg-transparent overflow-x-auto">
        {item.render(locale)}
      </div>

      {/* Smooth Collapsible Inline JSX Code Drawer */}
      <div className="folio-fold" data-open={showCode ? "true" : "false"}>
        <div className="folio-fold-inner">
          {showCode && (
            <div className="px-4 pb-4 bg-transparent">
              <CodeBlock
                filename={`${item.slug}.tsx`}
                copyLabel={isVi ? "Sao chép" : "Copy"}
                copiedLabel={isVi ? "Đã chép ✓" : "Copied ✓"}
                wrapLabel={isVi ? "Xuống dòng" : "Wrap"}
                code={item.code}
              />
            </div>
          )}
        </div>
      </div>

      {/* Clean Action Footer — no truncated CLI input bar */}
      <div className="px-4 py-2.5 border-t border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyCli}
            aria-label={
              isVi
                ? `Sao chép lệnh cài ${item.slug}`
                : `Copy install command for ${item.slug}`
            }
            className="folio-focus folio-touch-target folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface-alt)]/70 text-[var(--folio-fg)] hover:border-[var(--folio-border)] cursor-pointer"
          >
            {copiedCli
              ? isVi
                ? "✓ Đã chép lệnh"
                : "✓ CLI Copied"
              : isVi
                ? "Chép CLI"
                : "Copy CLI"}
          </button>

          <button
            type="button"
            onClick={() => {
              playSound("page-turn", 0.2);
              setShowCode((v) => !v);
            }}
            aria-expanded={showCode}
            className={`folio-focus folio-touch-target folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-inner)] cursor-pointer ${
              showCode
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
            }`}
          >
            {showCode ? (isVi ? "Ẩn JSX" : "Hide JSX") : "</> JSX"}
          </button>

          <button
            type="button"
            onClick={() => {
              playSound("ink-click", 0.2);
              onInspect(item);
            }}
            className="folio-focus folio-touch-target folio-font-mono text-[11px] px-2.5 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-inner)] bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] hover:border-[var(--folio-border)] cursor-pointer"
          >
            {isVi ? "Xem nhanh" : "Inspect"}
          </button>
        </div>

        <a
          href={hrefForPath(detailPath)}
          onClick={openDocs}
          className="folio-focus folio-touch-target folio-font-mono text-xs font-semibold text-[var(--folio-accent)] hover:underline no-underline"
        >
          {isVi ? "Tài liệu →" : "Docs →"}
        </a>
      </div>
    </article>
  );
}

export function CatalogPage({
  locale,
  scope = "all",
  onNavigatePath,
}: {
  locale: Locale;
  scope?: "all" | "blocks";
  onNavigatePath: (path: string) => void;
}) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();

  const breakdown = React.useMemo(() => getCatalogBreakdown(SHOWCASE_ITEMS), []);

  const scopedItems = React.useMemo(
    () =>
      scope === "blocks"
        ? SHOWCASE_ITEMS.filter((i) => BLOCK_CATEGORIES.has(i.category))
        : SHOWCASE_ITEMS,
    [scope],
  );

  const visibleCategories = React.useMemo(
    () =>
      scope === "blocks"
        ? SHOWCASE_CATEGORIES.filter((c) => BLOCK_CATEGORIES.has(c.id))
        : SHOWCASE_CATEGORIES,
    [scope],
  );

  const [category, setCategory] = React.useState<ShowcaseCategory | "all">("all");
  const [query, setQuery] = React.useState("");
  const [inspected, setInspected] = React.useState<ShowcaseEntry | null>(null);

  React.useEffect(() => {
    setCategory("all");
  }, [scope]);

  const countsByCategory = React.useMemo(() => {
    const map: Record<string, number> = { all: scopedItems.length };
    for (const item of scopedItems) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [scopedItems]);

  const filtered = React.useMemo(() => {
    const categoryPool =
      category === "all"
        ? scopedItems
        : scopedItems.filter((item) => item.category === category);
    return rankCatalogItems(categoryPool, query, locale);
  }, [scopedItems, category, query, locale]);

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* Calm Editorial Catalog Header (no heavy drop-shadow masthead box) */}
      <div className="border-b border-[var(--folio-border)] pb-5 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0 max-w-2xl">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {scope === "blocks"
                ? isVi
                  ? "KHỐI BIÊN TẬP, IN ẤN & MẪU ỨNG DỤNG"
                  : "EDITORIAL & PRINT BLOCKS, STUDIOS & TEMPLATES"
                : isVi
                  ? "DANH MỤC REGISTRY TRỰC QUAN"
                  : "INTERACTIVE REGISTRY CATALOG"}
            </span>
            <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
              {scope === "blocks"
                ? isVi
                  ? `${scopedItems.length} Khối In Ấn & Biên Tập`
                  : `${scopedItems.length} Editorial & Print Blocks`
                : isVi
                  ? `Danh Mục ${breakdown.total} Mục Registry`
                  : `${breakdown.total} Live Registry Items`}
            </h1>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed">
              {scope === "blocks"
                ? isVi
                  ? `Gồm ${breakdown.blocks} khối biên tập/in ấn và ${breakdown.studiosTemplates} xưởng in & mẫu ứng dụng hoàn chỉnh. Nhấn vào bất kỳ mục nào để mở trang /docs/:slug.`
                  : `Includes ${breakdown.blocks} editorial/print blocks and ${breakdown.studiosTemplates} interactive studios & full-app templates. Open any item for full /docs/:slug props and playground.`
                : isVi
                  ? `Phân loại thực từ registry.json: ${breakdown.ui} thành phần UI · ${breakdown.blocks} khối biên tập & in ấn · ${breakdown.studiosTemplates} xưởng & mẫu app · ${breakdown.foundation} nền tảng (+ ${FOLIO_ICON_NAMES.length} biểu tượng nét mực).`
                  : `Real taxonomy from registry.json: ${breakdown.ui} UI components · ${breakdown.blocks} editorial & print blocks · ${breakdown.studiosTemplates} studios & templates · ${breakdown.foundation} foundation items (+ ${FOLIO_ICON_NAMES.length} ink icons).`}
            </p>
          </div>

          <div className="w-full sm:w-80 min-w-0">
            <label htmlFor="folio-catalog-search" className="sr-only">
              {isVi ? "Tìm kiếm thành phần" : "Search catalog"}
            </label>
            <input
              id="folio-catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isVi
                  ? "Tìm: button, article-header, footnote..."
                  : "Search: button, article-header, footnote..."
              }
              className="folio-input folio-focus w-full h-10 px-3 text-base sm:text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]"
            />
          </div>
        </div>

        {/* Single-row horizontal scroll filter strip on mobile, clean wrap on desktop */}
        <div
          role="group"
          aria-label={isVi ? "Lọc theo nhóm" : "Filter by category"}
          className="flex flex-nowrap overflow-x-auto snap-x pb-1 sm:flex-wrap sm:overflow-visible gap-1.5"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => {
              playSound("ink-click", 0.2);
              setCategory("all");
            }}
            className={`folio-focus folio-touch-target snap-start shrink-0 whitespace-nowrap folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
              category === "all"
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
            }`}
          >
            {isVi ? "Tất cả" : "All"} <span className="folio-num">({countsByCategory.all})</span>
          </button>

          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => {
                playSound("ink-click", 0.2);
                setCategory(cat.id);
              }}
              className={`folio-focus folio-touch-target snap-start shrink-0 whitespace-nowrap folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
                category === cat.id
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
              }`}
            >
              {isVi ? cat.vi : cat.en}{" "}
              <span className="folio-num">({countsByCategory[cat.id] ?? 0})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 folio-font-mono text-xs text-[var(--folio-muted)]">
        <span className="folio-num" role="status" aria-live="polite">
          {isVi
            ? `Hiển thị ${filtered.length} / ${scopedItems.length} mục`
            : `Showing ${filtered.length} / ${scopedItems.length} items`}
        </span>
        {(query || category !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="folio-focus text-[var(--folio-accent)] font-semibold hover:underline cursor-pointer bg-transparent border-0 p-0"
          >
            {isVi ? "Đặt lại bộ lọc" : "Reset filters"}
          </button>
        )}
      </div>

      {/* Live Showcase Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<MagnifierIcon size={22} />}
          kicker={isVi ? "KHÔNG CÓ KẾT QUẢ" : "NO MATCHES"}
          title={isVi ? "Không tìm thấy mục phù hợp" : "No matching registry items"}
          description={
            isVi
              ? `Không có mục nào khớp "${query}". Hãy thử từ khóa như "button", "byline", "page-spread" hoặc đặt lại bộ lọc.`
              : `No items matched "${query}". Try "button", "byline", "page-spread", or reset filters.`
          }
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              {isVi ? "Đặt lại bộ lọc" : "Reset filters"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {filtered.map((item) => (
            <ShowcaseCard
              key={item.slug}
              item={item}
              locale={locale}
              onInspect={setInspected}
              onNavigatePath={onNavigatePath}
            />
          ))}
        </div>
      )}

      {/* Quick Inspect Drawer */}
      <Drawer
        open={inspected !== null}
        onOpenChange={(open) => {
          if (!open) setInspected(null);
        }}
        side="right"
        title={inspected ? (isVi ? inspected.titleVi : inspected.title) : ""}
        description={inspected ? (isVi ? inspected.descriptionVi : inspected.description) : ""}
      >
        {inspected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="outline">{inspected.slug}</Badge>
              <a
                href={hrefForPath(`/docs/${inspected.slug}`)}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  const slug = inspected.slug;
                  setInspected(null);
                  onNavigatePath(`/docs/${slug}`);
                }}
                className="folio-focus folio-font-mono text-xs font-semibold text-[var(--folio-accent)] hover:underline"
              >
                {isVi ? "Mở trang tài liệu & Props →" : "Open full Docs & Props →"}
              </a>
            </div>

            <CopyField
              label={isVi ? "Cài qua shadcn Registry (Khuyên dùng)" : "shadcn Registry Install (Recommended)"}
              value={`npx shadcn@latest add ${REGISTRY_BASE}/${inspected.slug}.json`}
              copyLabel={isVi ? "Chép" : "Copy"}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
            />

            <CopyField
              label={isVi ? "Hoặc CLI nội bộ" : "Or Local CLI"}
              value={`node packages/cli/dist/index.js add ${inspected.slug}`}
              copyLabel={isVi ? "Chép" : "Copy"}
              copiedLabel={isVi ? "Đã chép" : "Copied"}
            />

            <div className="space-y-1.5">
              <div className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
                {isVi ? "Ví dụ JSX" : "Usage Example (JSX)"}
              </div>
              <CodeBlock
                filename={`${inspected.slug}.tsx`}
                defaultWrap
                copyLabel={isVi ? "Sao chép" : "Copy"}
                copiedLabel={isVi ? "Đã chép ✓" : "Copied ✓"}
                wrapLabel={isVi ? "Xuống dòng" : "Wrap"}
                code={inspected.code}
              />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
