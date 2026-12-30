import * as React from "react";
import {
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

const POPULAR_SLUGS = [
  "button",
  "input",
  "dialog",
  "table",
  "article-header",
  "page-spread",
  "footnote",
  "print-preview",
] as const;

function ShowcaseSpecimen({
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
  const [cliStatus, setCliStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const cliTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const cliReqRef = React.useRef(0);

  React.useEffect(() => {
    return () => {
      if (cliTimerRef.current) clearTimeout(cliTimerRef.current);
    };
  }, []);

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
    const reqId = ++cliReqRef.current;
    if (cliTimerRef.current) {
      clearTimeout(cliTimerRef.current);
      cliTimerRef.current = null;
    }

    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shadcnCmd);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== "undefined" && typeof document.execCommand === "function") {
      const el = document.createElement("textarea");
      el.value = shadcnCmd;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      } finally {
        document.body.removeChild(el);
      }
    }
    if (cliReqRef.current !== reqId) return;

    if (ok) {
      playSound("ink-click", 0.2);
      setCliStatus("copied");
    } else {
      setCliStatus("error");
    }
    cliTimerRef.current = setTimeout(() => {
      if (cliReqRef.current === reqId) setCliStatus("idle");
    }, 2000);
  };

  return (
    <article
      id={`item-${item.slug}`}
      className={`folio-catalog-card flex flex-col min-w-0 ${
        item.wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Clean Specimen Index Header */}
      <div className="px-5 pt-4 pb-3 border-b border-[var(--folio-rule)] space-y-1">
        <div className="flex items-baseline justify-between gap-2 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
            <h3 className="folio-font-display text-lg font-bold text-[var(--folio-fg)] leading-tight">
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

        <p className="text-xs text-[var(--folio-muted)] leading-relaxed line-clamp-2 m-0">
          {isVi ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Live Interactive Specimen Stage */}
      <div className="p-5 sm:p-6 flex-1 min-w-0 bg-transparent overflow-x-auto">
        {item.render(locale)}
      </div>

      {/* Smooth Collapsible Inline JSX Code Drawer */}
      <div className="folio-fold" data-open={showCode ? "true" : "false"}>
        <div className="folio-fold-inner">
          {showCode && (
            <div className="px-5 pb-4 bg-transparent">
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

      {/* Quiet Editorial Text-Action Footer (zero repeated gray button bars) */}
      <div className="px-5 py-2.5 border-t border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-2 min-w-0 folio-font-mono text-[11px]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--folio-muted)]">
          <button
            type="button"
            onClick={handleCopyCli}
            aria-label={
              isVi
                ? `Sao chép lệnh cài ${item.slug}`
                : `Copy install command for ${item.slug}`
            }
            className={`folio-focus folio-touch-target bg-transparent border-0 p-0 cursor-pointer ${
              cliStatus === "error"
                ? "text-[var(--folio-danger)] font-semibold"
                : "text-inherit hover:text-[var(--folio-fg)]"
            }`}
          >
            {cliStatus === "copied"
              ? isVi
                ? "✓ Đã chép CLI"
                : "✓ CLI copied"
              : cliStatus === "error"
                ? isVi
                  ? "Lỗi chép (mở Xem nhanh)"
                  : "Copy failed (use Inspect)"
                : isVi
                  ? "Chép CLI"
                  : "Copy CLI"}
          </button>

          <span aria-hidden="true" className="text-[var(--folio-rule)]">
            ·
          </span>

          <button
            type="button"
            onClick={() => {
              playSound("page-turn", 0.2);
              setShowCode((v) => !v);
            }}
            aria-expanded={showCode}
            className={`folio-focus folio-touch-target bg-transparent border-0 p-0 cursor-pointer ${
              showCode
                ? "text-[var(--folio-accent)] font-semibold"
                : "text-inherit hover:text-[var(--folio-fg)]"
            }`}
          >
            {showCode ? (isVi ? "Ẩn JSX" : "Hide JSX") : "JSX"}
          </button>

          <span aria-hidden="true" className="text-[var(--folio-rule)]">
            ·
          </span>

          <button
            type="button"
            onClick={() => {
              playSound("ink-click", 0.2);
              onInspect(item);
            }}
            className="folio-focus folio-touch-target bg-transparent border-0 p-0 text-inherit hover:text-[var(--folio-fg)] cursor-pointer"
          >
            {isVi ? "Xem nhanh" : "Inspect"}
          </button>
        </div>

        <a
          href={hrefForPath(detailPath)}
          onClick={openDocs}
          className="folio-focus folio-touch-target font-semibold text-[var(--folio-accent)] hover:underline no-underline"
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

  const popularEntries = React.useMemo(
    () =>
      POPULAR_SLUGS.map((slug) => SHOWCASE_ITEMS.find((i) => i.slug === slug)).filter(
        (x): x is ShowcaseEntry => Boolean(x),
      ),
    [],
  );

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* Editorial Specimen Index Header */}
      <header className="border-b border-[var(--folio-border)] pb-5 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0 max-w-2xl">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
              {scope === "blocks"
                ? isVi
                  ? "MỤC LỤC KHỐI BIÊN TẬP & IN ẤN"
                  : "EDITORIAL & PRINT BLOCK SPECIMENS"
                : isVi
                  ? "MỤC LỤC MẪU THÀNH PHẦN"
                  : "SPECIMEN INDEX & REGISTRY"}
            </span>
            <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
              {scope === "blocks"
                ? isVi
                  ? "Khối In Ấn, Biên Tập & Mẫu Ứng Dụng"
                  : "Editorial Blocks, Studios & Templates"
                : isVi
                  ? "Mục Lục Thành Phần & Khối In"
                  : "Component & Block Specimen Book"}
            </h1>
            <p className="text-sm text-[var(--folio-muted)] leading-relaxed m-0">
              {scope === "blocks"
                ? isVi
                  ? `${breakdown.blocks} khối biên tập/in ấn và ${breakdown.studiosTemplates} xưởng & mẫu ứng dụng hoàn chỉnh. Nhấn tiêu đề bất kỳ để mở trang /docs/:slug.`
                  : `${breakdown.blocks} editorial/print blocks and ${breakdown.studiosTemplates} studios & templates. Open any specimen for full /docs/:slug props and playground.`
                : isVi
                  ? `${breakdown.total} mục registry thực tế: ${breakdown.ui} UI · ${breakdown.blocks} khối biên tập & in ấn · ${breakdown.studiosTemplates} xưởng & mẫu app · ${breakdown.foundation} nền tảng (+ ${FOLIO_ICON_NAMES.length} biểu tượng mực).`
                  : `${breakdown.total} registry items: ${breakdown.ui} UI · ${breakdown.blocks} editorial & print blocks · ${breakdown.studiosTemplates} studios & templates · ${breakdown.foundation} foundation (+ ${FOLIO_ICON_NAMES.length} ink icons).`}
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

        {/* Hairline Editorial Category Tabs (single-row scroll on mobile, clean wrap on desktop) */}
        <div
          role="group"
          aria-label={isVi ? "Lọc theo nhóm" : "Filter by category"}
          className="flex flex-nowrap overflow-x-auto snap-x pb-1 sm:flex-wrap sm:overflow-visible gap-x-4 gap-y-2 border-t border-[var(--folio-rule)] pt-3"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => {
              playSound("ink-click", 0.2);
              setCategory("all");
            }}
            className={`folio-focus folio-touch-target snap-start shrink-0 whitespace-nowrap text-xs py-1 cursor-pointer bg-transparent border-0 border-b-2 transition-colors ${
              category === "all"
                ? "border-[var(--folio-accent)] text-[var(--folio-fg)] font-semibold"
                : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
            }`}
          >
            {isVi ? "Tất cả" : "All"}{" "}
            <span className="folio-font-mono folio-num text-[11px] opacity-75">
              ({countsByCategory.all})
            </span>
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
              className={`folio-focus folio-touch-target snap-start shrink-0 whitespace-nowrap text-xs py-1 cursor-pointer bg-transparent border-0 border-b-2 transition-colors ${
                category === cat.id
                  ? "border-[var(--folio-accent)] text-[var(--folio-fg)] font-semibold"
                  : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
              }`}
            >
              {isVi ? cat.vi : cat.en}{" "}
              <span className="folio-font-mono folio-num text-[11px] opacity-75">
                ({countsByCategory[cat.id] ?? 0})
              </span>
            </button>
          ))}
        </div>

        {/* Popular Specimens quick jump when browsing unfiltered */}
        {scope === "all" && category === "all" && !query.trim() && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)]">
              {isVi ? "Tiêu biểu:" : "Popular:"}
            </span>
            {popularEntries.map((entry) => (
              <a
                key={entry.slug}
                href={hrefForPath(`/docs/${entry.slug}`)}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  playSound("page-turn", 0.2);
                  onNavigatePath(`/docs/${entry.slug}`);
                }}
                className="folio-focus text-[var(--folio-fg)] hover:text-[var(--folio-accent)] underline underline-offset-4 decoration-[var(--folio-rule)] hover:decoration-[var(--folio-accent)]"
              >
                {isVi ? entry.titleVi : entry.title}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Results Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 folio-font-mono text-xs text-[var(--folio-muted)]">
        <span className="folio-num" role="status" aria-live="polite">
          {isVi
            ? `Hiển thị ${filtered.length} / ${scopedItems.length} mục`
            : `Showing ${filtered.length} / ${scopedItems.length} specimens`}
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

      {/* Live Specimen Grid */}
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <ShowcaseSpecimen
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
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--folio-rule)]">
              <span className="folio-font-mono text-xs text-[var(--folio-muted)]">
                {inspected.slug}
              </span>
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
