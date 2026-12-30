import * as React from "react";
import {
  Button,
  EmptyState,
  FOLIO_ICONS,
  FOLIO_ICON_CATEGORIES,
  FOLIO_ICON_NAMES,
  Input,
  MagnifierIcon,
  SegmentedControl,
  useFolio,
  type FolioIconCategory,
  type FolioIconName,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";

const CATEGORIES: readonly { id: "all" | FolioIconCategory; en: string; vi: string }[] = [
  { id: "all", en: "All", vi: "Tất cả" },
  { id: "printmaking", en: "Print", vi: "In ấn" },
  { id: "stationery", en: "Stationery", vi: "Văn phòng" },
  { id: "editorial", en: "Editorial", vi: "Biên tập" },
  { id: "drafting", en: "Drafting", vi: "Kỹ thuật" },
  { id: "interface", en: "Interface", vi: "Giao diện" },
];

export function IconsPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | FolioIconCategory>("all");
  const [size, setSize] = React.useState(24);
  const [copyState, setCopyState] = React.useState<{
    name: FolioIconName;
    status: "copied" | "error";
    snippet: string;
  } | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqIdRef = React.useRef(0);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOLIO_ICON_NAMES.filter((name) => {
      if (category !== "all" && FOLIO_ICON_CATEGORIES[name] !== category) return false;
      if (q && !name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, category]);

  const copyIcon = async (name: FolioIconName) => {
    const reqId = ++reqIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const snippet = `<${name} size={${size}} />`;
    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(snippet);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== "undefined" && typeof document.execCommand === "function") {
      const el = document.createElement("textarea");
      el.value = snippet;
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
    if (reqIdRef.current !== reqId) return;

    if (ok) {
      playSound("ink-click", 0.2);
      setCopyState({ name, status: "copied", snippet });
      timerRef.current = setTimeout(() => {
        if (reqIdRef.current === reqId) setCopyState(null);
      }, 1600);
    } else {
      setCopyState({ name, status: "error", snippet });
    }
  };

  return (
    <div className="space-y-6 min-w-0">
      <header className="border-b border-[var(--folio-border)] pb-4 space-y-1.5">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "BỘ BIỂU TƯỢNG NÉT MỰC" : "EDITORIAL INK SVG SPECIMENS"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] leading-tight">
          <span className="folio-num">{FOLIO_ICON_NAMES.length}</span>{" "}
          {isVi ? "Biểu Tượng In Ấn & Biên Tập" : "Print, Paper & Editorial Icons"}
        </h1>
        <p className="text-sm text-[var(--folio-muted)] m-0">
          {isVi
            ? "Nhấn vào biểu tượng bất kỳ để sao chép thẻ JSX (import từ folio-ui/icons)."
            : "Hand-crafted 24×24 ink-line vector SVGs. Click any glyph to copy its JSX snippet."}
        </p>
      </header>

      <div className="py-3 border-b border-[var(--folio-rule)] flex flex-wrap items-center justify-between gap-4">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={isVi ? "Tìm biểu tượng" : "Search icons"}
          placeholder={isVi ? "Tìm biểu tượng (vd: Stamp, Riso, Wax)..." : "Search icons (e.g. Stamp, Riso, Wax)..."}
          className="w-full sm:max-w-xs"
        />

        <SegmentedControl<"all" | FolioIconCategory>
          size="sm"
          value={category}
          onValueChange={setCategory}
          ariaLabel={isVi ? "Nhóm biểu tượng" : "Icon category"}
          options={CATEGORIES.map((c) => ({
            value: c.id,
            label: isVi ? c.vi : c.en,
            count:
              c.id === "all"
                ? FOLIO_ICON_NAMES.length
                : FOLIO_ICON_NAMES.filter((n) => FOLIO_ICON_CATEGORIES[n] === c.id).length,
          }))}
        />

        <label className="inline-flex items-center gap-2 folio-num folio-font-mono text-xs text-[var(--folio-muted)]">
          <span className="min-w-[4ch]">{size}px</span>
          <input
            type="range"
            min={16}
            max={40}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            aria-label={isVi ? "Cỡ biểu tượng" : "Icon size"}
            className="accent-[var(--folio-accent)] cursor-pointer"
          />
        </label>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copyState?.status === "copied"
          ? isVi
            ? `Đã sao chép ${copyState.snippet}`
            : `Copied ${copyState.snippet}`
          : copyState?.status === "error"
            ? isVi
              ? `Không thể truy cập clipboard cho ${copyState.name}`
              : `Clipboard unavailable for ${copyState.name}`
            : ""}
      </span>

      {copyState?.status === "error" && (
        <div
          role="alert"
          className="folio-well px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <span className="text-[var(--folio-danger)] font-medium">
            {isVi
              ? "Trình duyệt chặn clipboard — chọn đoạn JSX bên phải để sao chép thủ công:"
              : "Clipboard unavailable — select JSX snippet to copy manually:"}
          </span>
          <code className="folio-font-mono text-xs px-2 py-0.5 bg-[var(--folio-surface)] border border-[var(--folio-rule)] select-all text-[var(--folio-fg)]">
            {copyState.snippet}
          </code>
        </div>
      )}

      {visible.length === 0 ? (
        <EmptyState
          icon={<MagnifierIcon size={22} />}
          kicker={isVi ? "KHÔNG TÌM THẤY" : "NO ICONS FOUND"}
          title={isVi ? "Không có biểu tượng khớp từ khóa" : "No matching ink icons"}
          description={
            isVi
              ? `Không có biểu tượng nào khớp "${query}".`
              : `No icons matched "${query}".`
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
              {isVi ? "Đặt lại" : "Reset"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {visible.map((name) => {
            const Icon = FOLIO_ICONS[name];
            const isCopied = copyState?.name === name && copyState.status === "copied";
            const isFailed = copyState?.name === name && copyState.status === "error";
            return (
              <button
                key={name}
                type="button"
                onClick={() => copyIcon(name)}
                aria-label={isVi ? `Sao chép ${name}` : `Copy ${name}`}
                className="folio-icon-tile folio-focus p-4 flex flex-col items-center justify-center gap-2.5 text-center border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] hover:border-[var(--folio-border)] cursor-pointer transition-colors"
              >
                <Icon size={size} className="folio-icon-glyph text-[var(--folio-fg)]" />
                <div className="space-y-0.5">
                  <div
                    className={`folio-font-mono text-xs break-all ${
                      isFailed ? "text-[var(--folio-danger)] font-semibold" : "text-[var(--folio-fg)]"
                    }`}
                  >
                    {isCopied
                      ? isVi
                        ? "Đã chép ✓"
                        : "Copied ✓"
                      : isFailed
                        ? isVi
                          ? "Lỗi chép"
                          : "Copy failed"
                        : name.replace(/Icon$/, "")}
                  </div>
                  <div className="text-[11px] text-[var(--folio-muted)]">
                    {FOLIO_ICON_CATEGORIES[name]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
