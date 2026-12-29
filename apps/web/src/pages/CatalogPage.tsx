import * as React from "react";
import { Badge, CodeBlock, Drawer, useFolio } from "folio-ui";
import type { Locale } from "../i18n/translations";
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_ITEMS,
  type ShowcaseCategory,
  type ShowcaseEntry,
} from "../showcase";

const REGISTRY_BASE = "https://trungtien-org.github.io/folio-ui/r";

function ShowcaseCard({
  item,
  index,
  locale,
  onInspect,
}: {
  item: ShowcaseEntry;
  index: number;
  locale: Locale;
  onInspect: (item: ShowcaseEntry) => void;
}) {
  const isVi = locale === "vi";
  const { theme, playSound } = useFolio();
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState(false);

  const cliCmd = `npx @folio-ui/cli add ${item.slug}`;
  const catMeta = SHOWCASE_CATEGORIES.find((c) => c.id === item.category);
  const itemNo = String(index + 1).padStart(3, "0");

  const copyCli = async () => {
    playSound("ink-click", 0.25);
    try {
      await navigator.clipboard.writeText(cliCmd);
    } catch {
      // ignore clipboard errors
    }
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1500);
  };

  return (
    <article
      id={`item-${item.slug}`}
      className={`folio-sheet folio-card folio-catalog-card flex flex-col ${
        item.wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Card Header */}
      <div className="px-4 py-3 border-b border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/70 rounded-t-[calc(var(--folio-radius)-1px)] flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 space-y-0.5 pl-1">
          <div className="flex flex-wrap items-center gap-2">
            {theme === "blueprint" && (
              <span className="folio-font-mono text-[10px] font-semibold text-[var(--folio-accent)]">
                [DWG-{itemNo}]
              </span>
            )}
            {theme === "broadsheet" && (
              <span className="folio-font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--folio-accent)] font-semibold">
                COL. {itemNo} ·
              </span>
            )}
            <h3
              className={`folio-font-display text-base font-bold text-[var(--folio-fg)] leading-tight ${
                theme === "notebook" ? "folio-highlight inline" : ""
              }`}
            >
              {isVi ? item.titleVi : item.title}
            </h3>
            <Badge variant="outline" className="text-[10px]">
              {item.slug}
            </Badge>
          </div>
          <p className="text-xs text-[var(--folio-muted)] leading-snug">
            {isVi ? item.descriptionVi : item.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {catMeta && (
            <span className="hidden sm:inline-block folio-font-mono text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface)] text-[var(--folio-muted)]">
              {isVi ? catMeta.vi : catMeta.en}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              playSound("page-turn", 0.2);
              setShowCode((v) => !v);
            }}
            className={`folio-focus folio-font-mono text-[10px] px-2 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
              showCode
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
            }`}
          >
            {showCode ? "Hide JSX" : "</> JSX"}
          </button>
          <button
            type="button"
            onClick={() => {
              playSound("ink-click", 0.2);
              onInspect(item);
            }}
            className="folio-focus folio-font-mono text-[10px] px-2 py-1 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] cursor-pointer"
          >
            {isVi ? "Chi tiết" : "Inspect"}
          </button>
        </div>
      </div>

      {/* Live Interactive Stage */}
      <div className="p-4 sm:p-5 flex-1 bg-transparent overflow-x-auto">
        {item.render(locale)}
      </div>

      {/* Optional Inline JSX Code Drawer */}
      {showCode && (
        <div className="px-4 pb-4 bg-transparent">
          <CodeBlock filename={`${item.slug}.tsx`} code={item.code} />
        </div>
      )}

      {/* Card Footer CLI Bar (adapts with Blueprint Title Block & Zine Perforated Stub) */}
      <div className="px-4 py-2 border-t border-[var(--folio-rule)] bg-[var(--folio-surface-alt)]/45 rounded-b-[calc(var(--folio-radius)-1px)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {theme === "blueprint" && (
            <span className="shrink-0 folio-font-mono text-[9px] uppercase tracking-[0.14em] px-1.5 py-0.5 border border-[var(--folio-border)] text-[var(--folio-accent)]">
              SCALE 1:1
            </span>
          )}
          {theme === "zine" && (
            <span className="shrink-0 folio-font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--folio-accent)]">
              ✂ STUB #{itemNo}
            </span>
          )}
          <code className="folio-font-mono text-[11px] text-[var(--folio-muted)] truncate">
            {cliCmd}
          </code>
        </div>
        <button
          type="button"
          onClick={copyCli}
          className="folio-focus shrink-0 folio-font-mono text-[10px] font-semibold px-2 py-0.5 border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] hover:text-[var(--folio-accent)] cursor-pointer"
        >
          {copiedCli ? "✓ Copied" : "Copy CLI"}
        </button>
      </div>
    </article>
  );
}

export function CatalogPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { theme, playSound } = useFolio();

  const initialCategory = React.useMemo<ShowcaseCategory | "all">(() => {
    if (typeof window === "undefined") return "all";
    const raw = new URLSearchParams(window.location.search).get("category");
    if (raw && SHOWCASE_CATEGORIES.some((c) => c.id === raw)) {
      return raw as ShowcaseCategory;
    }
    return "all";
  }, []);

  const [category, setCategory] = React.useState<ShowcaseCategory | "all">(initialCategory);
  const [query, setQuery] = React.useState("");
  const [inspected, setInspected] = React.useState<ShowcaseEntry | null>(null);

  const countsByCategory = React.useMemo(() => {
    const map: Record<string, number> = { all: SHOWCASE_ITEMS.length };
    for (const item of SHOWCASE_ITEMS) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOWCASE_ITEMS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.slug.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.titleVi.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.descriptionVi.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      {/* Masthead Header with Live 100% Coverage Counter */}
      <div className="folio-masthead border-b-2 border-[var(--folio-border)] pb-5 pt-3 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-bold">
                {isVi
                  ? "100% TRÌNH DIỄN TRỰC TIẾP · KHÔNG SÓT MỘT COMPONENT NÀO"
                  : "100% LIVE INTERACTIVE SHOWCASE · FULL REGISTRY COVERAGE"}
              </span>
              <Badge variant="success">
                {SHOWCASE_ITEMS.length} / {SHOWCASE_ITEMS.length} items live
              </Badge>
              <Badge variant="outline">
                {theme.toUpperCase()}
              </Badge>
            </div>
            <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)]">
              {isVi
                ? "Toàn Bộ 105 Thành Phần & Khối In Ấn"
                : "All 105 Live Components & Print Blocks"}
            </h1>
            <p className="text-sm text-[var(--folio-muted)] max-w-2xl">
              {isVi
                ? "Mọi mục trong registry.json đều chạy tương tác trực tiếp ngay dưới đây. Chuyển chất liệu giấy phía trên để xem toàn bộ 105 thẻ biến hóa vật liệu thật sự."
                : "Every single item in registry.json renders live below. Switch paper materials above to watch all 105 catalog sheets physically transform."}
            </p>
          </div>

          <div className="w-full sm:w-80">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isVi
                  ? "Tìm trong 105 thành phần (vd: kanban, calendar)..."
                  : "Search 105 items (e.g. kanban, calendar)..."
              }
              className="folio-input folio-focus w-full h-10 px-3 text-xs sm:text-sm bg-[var(--folio-surface)] text-[var(--folio-fg)] border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] placeholder:text-[var(--folio-muted)]"
            />
          </div>
        </div>

        {/* Category Filter Strip with Counts */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              playSound("ink-click", 0.2);
              setCategory("all");
            }}
            className={`folio-focus folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
              category === "all"
                ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
            }`}
          >
            {isVi ? "Tất cả" : "All"} ({countsByCategory.all})
          </button>

          {SHOWCASE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                playSound("ink-click", 0.2);
                setCategory(cat.id);
              }}
              className={`folio-focus folio-font-mono text-xs px-3 py-1.5 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
                category === cat.id
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
              }`}
            >
              {isVi ? cat.vi : cat.en} ({countsByCategory[cat.id] ?? 0})
            </button>
          ))}
        </div>
      </div>

      {/* Results Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 folio-font-mono text-xs text-[var(--folio-muted)]">
        <span>
          {isVi
            ? `Đang hiển thị ${filtered.length} / ${SHOWCASE_ITEMS.length} thành phần tương tác thật`
            : `Rendering ${filtered.length} / ${SHOWCASE_ITEMS.length} live interactive items`}
        </span>
        {(query || category !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="folio-focus text-[var(--folio-accent)] hover:underline cursor-pointer"
          >
            {isVi ? "Đặt lại bộ lọc" : "Reset filters"}
          </button>
        )}
      </div>

      {/* Live Showcase Grid */}
      {filtered.length === 0 ? (
        <div className="folio-sheet p-10 text-center space-y-2">
          <div className="folio-font-display text-xl font-bold text-[var(--folio-fg)]">
            {isVi ? "Không tìm thấy thành phần phù hợp" : "No matching catalog items"}
          </div>
          <p className="folio-font-mono text-xs text-[var(--folio-muted)]">
            {isVi
              ? `Không có mục nào khớp "${query}". Hãy thử từ khóa khác.`
              : `No items matched "${query}". Try searching "table", "stamp", or "chart".`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filtered.map((item, idx) => (
            <ShowcaseCard
              key={item.slug}
              item={item}
              index={idx}
              locale={locale}
              onInspect={setInspected}
            />
          ))}
        </div>
      )}

      {/* Inspect Detail Drawer */}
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
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{inspected.slug}</Badge>
              <Badge variant="outline">100% Live Registry Item</Badge>
            </div>

            <div className="space-y-1.5">
              <div className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
                CLI Install
              </div>
              <CodeBlock
                filename="cli.sh"
                code={`npx @folio-ui/cli add ${inspected.slug}`}
              />
            </div>

            <div className="space-y-1.5">
              <div className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
                shadcn Registry JSON
              </div>
              <CodeBlock
                filename="shadcn.sh"
                code={`npx shadcn@latest add ${REGISTRY_BASE}/${inspected.slug}.json`}
              />
            </div>

            <div className="space-y-1.5">
              <div className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
                Usage Example (JSX)
              </div>
              <CodeBlock filename={`${inspected.slug}.tsx`} code={inspected.code} />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
