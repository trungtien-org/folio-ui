import * as React from "react";
import {
  FOLIO_ICONS,
  FOLIO_ICON_CATEGORIES,
  FOLIO_ICON_NAMES,
  Input,
  Badge,
  useFolio,
  type FolioIconCategory,
  type FolioIconName,
} from "@trungtien-org/folio-ui";
import type { Locale } from "../i18n/translations";

const CATEGORIES: readonly { id: "all" | FolioIconCategory; label: string }[] = [
  { id: "all", label: "All (52)" },
  { id: "printmaking", label: "Printmaking" },
  { id: "stationery", label: "Stationery" },
  { id: "editorial", label: "Editorial" },
  { id: "drafting", label: "Drafting" },
  { id: "interface", label: "Interface" },
];

export function IconsPage({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  const { playSound } = useFolio();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | FolioIconCategory>("all");
  const [size, setSize] = React.useState(24);
  const [copied, setCopied] = React.useState<string | null>(null);

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOLIO_ICON_NAMES.filter((name) => {
      if (category !== "all" && FOLIO_ICON_CATEGORIES[name] !== category) return false;
      if (q && !name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, category]);

  const copyIcon = async (name: FolioIconName) => {
    const snippet = `<${name} size={${size}} />`;
    try {
      await navigator.clipboard.writeText(snippet);
      playSound("ink-click", 0.2);
      setCopied(name);
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--folio-border)] pb-4">
        <span className="folio-font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--folio-accent)] font-semibold">
          {isVi ? "BỘ BIỂU TƯỢNG NÉT MỰC IN ẤN" : "CUSTOM EDITORIAL INK SVG ICON PACK"}
        </span>
        <h1 className="folio-font-display text-3xl sm:text-4xl font-bold text-[var(--folio-fg)] mt-1">
          {FOLIO_ICON_NAMES.length} {isVi ? "Biểu Tượng In Ấn & Văn Phòng Phẩm" : "Print, Paper & Editorial Icons"}
        </h1>
        <p className="text-sm text-[var(--folio-muted)] mt-1.5">
          {isVi
            ? "Nhấn vào bất kỳ biểu tượng nào để sao chép thẻ JSX (import từ folio-ui/icons)."
            : "Hand-crafted 24×24 crisp ink-line vector SVGs. Click any icon to copy its JSX snippet."}
        </p>
      </div>

      <div className="folio-sheet p-4 flex flex-wrap items-center justify-between gap-4">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isVi ? "Tìm biểu tượng (vd: Stamp, Riso, Wax, Washi)..." : "Search icons (e.g. Stamp, Riso, Wax, Washi)..."}
          className="max-w-xs"
        />

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`folio-focus folio-font-mono text-[11px] px-2.5 py-1 border rounded-[var(--folio-radius-sm)] cursor-pointer ${
                category === c.id
                  ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                  : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 folio-font-mono text-xs text-[var(--folio-muted)]">
          <span>{size}px</span>
          <input
            type="range"
            min={16}
            max={40}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="accent-[var(--folio-accent)]"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {visible.map((name) => {
          const Icon = FOLIO_ICONS[name];
          const isCopied = copied === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => copyIcon(name)}
              className="folio-sheet folio-press p-4 flex flex-col items-center justify-center gap-3 text-center cursor-pointer hover:border-[var(--folio-accent)]"
            >
              <Icon size={size} className="text-[var(--folio-fg)]" />
              <div className="space-y-1">
                <div className="folio-font-mono text-[11px] text-[var(--folio-fg)] break-all">
                  {isCopied ? "Copied ✓" : name.replace(/Icon$/, "")}
                </div>
                <Badge variant="outline" className="text-[11px] py-0.5 px-1.5">
                  {FOLIO_ICON_CATEGORIES[name]}
                </Badge>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
