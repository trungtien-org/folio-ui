import * as React from "react";
import {
  FOLIO_THEMES,
  useFolio,
  PrintingPressIcon,
  SunIcon,
  MoonIcon,
  MenuIcon,
  CloseIcon,
  VolumeIcon,
  VolumeMuteIcon,
  type FolioTheme,
} from "@trungtien-org/folio-ui";
import { NAV_ITEMS, type Locale, type RouteId } from "../i18n/translations";
import { hrefForPath, isModifiedClick } from "../lib/router";

export interface NavbarProps {
  route: RouteId;
  onNavigatePath: (path: string) => void;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const MATERIAL_BADGE_GLYPHS: Record<FolioTheme, { num: string; cue: string }> = {
  risograph: { num: "01", cue: "RISO" },
  broadsheet: { num: "02", cue: "PRESS" },
  notebook: { num: "03", cue: "GRID" },
  blueprint: { num: "04", cue: "DWG" },
  zine: { num: "05", cue: "DIY" },
};

export function Navbar({ route, onNavigatePath, locale, onLocaleChange }: NavbarProps) {
  const { theme, setTheme, mode, toggleMode, paperGrain, setPaperGrain, sound, setSound, playSound } =
    useFolio();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const materialBtnRefs = React.useRef<Partial<Record<FolioTheme, HTMLButtonElement | null>>>({});

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const activeBtn = materialBtnRefs.current[theme];
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      activeBtn.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "instant" });
    }
  }, [theme]);

  const handleMaterial = (next: FolioTheme) => {
    setTheme(next);
    playSound("page-turn", 0.25);
  };

  const handleLinkClick = (targetPath: string, closeMobile = false) => (
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    playSound("ink-click", 0.18);
    onNavigatePath(targetPath);
    if (closeMobile) setMobileOpen(false);
  };

  return (
    <header className="folio-navbar sticky top-0 z-30 border-b border-[var(--folio-border)] bg-[var(--folio-surface)]/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 min-w-0">
        {/* Top utility row */}
        <div className="flex h-15 items-center justify-between gap-3 min-w-0">
          {/* Brand */}
          <a
            href={hrefForPath("/")}
            onClick={handleLinkClick("/")}
            className="folio-focus inline-flex items-center gap-2.5 text-left shrink-0 no-underline"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-border)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)]">
              <PrintingPressIcon size={17} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="folio-font-display text-lg font-bold tracking-tight text-[var(--folio-fg)]">
                folio-ui
              </span>
              <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
                {theme === "blueprint"
                  ? "DWG · CAD PRESS"
                  : theme === "broadsheet"
                    ? "THE FOLIO GAZETTE"
                    : theme === "notebook"
                      ? "MIDORI STATIONERY"
                      : theme === "zine"
                        ? "DIY KRAFT ZINE"
                        : "RISO PRINT STUDIO"}
              </span>
            </span>
          </a>

          {/* Desktop Navigation — real semantic <a> links for Cmd/Ctrl+click & deep-link */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                route === item.id || (route === "doc-detail" && item.id === "docs");
              return (
                <a
                  key={item.id}
                  href={hrefForPath(item.path)}
                  onClick={handleLinkClick(item.path)}
                  aria-current={active ? "page" : undefined}
                  className={`folio-focus whitespace-nowrap px-2 py-1.5 text-xs font-medium rounded-[var(--folio-radius-sm)] no-underline transition-colors ${
                    active
                      ? theme === "notebook"
                        ? "folio-highlight text-[var(--folio-fg)] font-bold border border-dashed border-[var(--folio-border)]"
                        : theme === "broadsheet"
                          ? "text-[var(--folio-accent)] font-bold border-y border-[var(--folio-border)] rounded-none uppercase tracking-wider"
                          : theme === "blueprint"
                            ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold border border-[var(--folio-border)] rounded-none uppercase tracking-wider"
                            : theme === "zine"
                              ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-bold border-2 border-[var(--folio-border)]"
                              : "bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] font-bold border-2 border-[var(--folio-border)]"
                      : "text-[var(--folio-fg)] hover:text-[var(--folio-accent)] border border-transparent"
                  }`}
                >
                  {locale === "vi" ? item.vi : item.en}
                </a>
              );
            })}
          </nav>

          {/* Right controls: Locale, Mode, Grain, Sound, Mobile menu */}
          <div className="flex items-center gap-1.5">
            {/* EN / VI switch */}
            <div
              role="group"
              aria-label={locale === "vi" ? "Ngôn ngữ" : "Language"}
              className="inline-flex border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] overflow-hidden folio-font-mono text-[11px]"
            >
              {(["en", "vi"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    onLocaleChange(l);
                    playSound("ink-click", 0.2);
                  }}
                  aria-pressed={locale === l}
                  className={`folio-touch-target px-2.5 py-1.5 uppercase cursor-pointer ${
                    locale === l
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold"
                      : "bg-[var(--folio-surface)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                toggleMode();
                playSound("ink-click", 0.2);
              }}
              aria-label={
                mode === "light"
                  ? locale === "vi"
                    ? "Chuyển sang chế độ tối"
                    : "Switch to dark mode"
                  : locale === "vi"
                    ? "Chuyển sang chế độ sáng"
                    : "Switch to light mode"
              }
              title={mode === "light" ? "Dark mode" : "Light mode"}
              className="folio-focus folio-touch-target inline-flex h-8 w-8 items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] cursor-pointer"
            >
              {mode === "light" ? <MoonIcon size={15} /> : <SunIcon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setSound(!sound)}
              aria-label={
                sound
                  ? locale === "vi"
                    ? "Tắt âm thanh giấy"
                    : "Mute paper audio"
                  : locale === "vi"
                    ? "Bật âm thanh giấy"
                    : "Enable paper audio"
              }
              aria-pressed={sound}
              title={sound ? "Paper SFX On" : "Paper SFX Off"}
              className="folio-focus folio-touch-target hidden sm:inline-flex h-8 w-8 items-center justify-center border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] cursor-pointer"
            >
              {sound ? <VolumeIcon size={15} /> : <VolumeMuteIcon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setPaperGrain(!paperGrain)}
              aria-pressed={paperGrain}
              className={`folio-focus folio-touch-target hidden md:inline-flex h-8 px-2.5 whitespace-nowrap items-center folio-font-mono text-[11px] uppercase tracking-wider border rounded-[var(--folio-radius-sm)] cursor-pointer ${
                paperGrain
                  ? "border-[var(--folio-border)] bg-[var(--folio-surface-alt)] text-[var(--folio-fg)]"
                  : "border-[var(--folio-rule)] text-[var(--folio-muted)]"
              }`}
            >
              {locale === "vi" ? "Hạt giấy" : "Grain"}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={locale === "vi" ? "Mở trình đơn" : "Toggle menu"}
              aria-expanded={mobileOpen}
              className="folio-focus folio-touch-target xl:hidden inline-flex h-8 w-8 items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
            >
              {mobileOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>

        {/* Live 5-Material Swatch Strip with Mobile Scroll Fade Hint */}
        <div className="relative flex items-center justify-between gap-2 py-2 border-t border-[var(--folio-rule)] min-w-0">
          <div className="flex items-center gap-1.5 overflow-x-auto snap-x snap-mandatory scroll-px-4 pr-8 sm:pr-0 min-w-0">
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)] mr-1 hidden sm:inline shrink-0">
              {locale === "vi" ? "CHẤT LIỆU:" : "MATERIAL:"}
            </span>
            {FOLIO_THEMES.map((item) => {
              const active = theme === item.id;
              const glyph = MATERIAL_BADGE_GLYPHS[item.id];
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    materialBtnRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => handleMaterial(item.id)}
                  aria-pressed={active}
                  className={`folio-focus folio-touch-target snap-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-[var(--folio-radius-sm)] border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                      : "bg-[var(--folio-surface-alt)]/70 text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 shrink-0 ${
                      item.id === "blueprint" || item.id === "broadsheet"
                        ? "rounded-none"
                        : "rounded-full"
                    } ${
                      active ? "border border-white/85 ring-1 ring-black/20" : "border border-black/25"
                    }`}
                    style={{
                      backgroundColor:
                        item.id === "blueprint"
                          ? "#0A3666"
                          : item.id === "risograph"
                            ? "#FF48B0"
                            : item.id === "zine"
                              ? "#B81F17"
                              : item.id === "notebook"
                                ? "#265F4B"
                                : "#141311",
                    }}
                  />
                  <span className="folio-font-mono text-[11px] opacity-80">{glyph.num}</span>
                  <span>{locale === "vi" ? item.nameVi : item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right edge scroll fade cue on narrow screens */}
          <div
            aria-hidden="true"
            className="sm:hidden pointer-events-none absolute right-0 top-1 bottom-1 w-8 bg-gradient-to-l from-[var(--folio-surface)] to-transparent flex items-center justify-end pr-0.5 text-[11px] folio-font-mono text-[var(--folio-muted)]"
          >
            ›
          </div>

          <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] hidden md:inline shrink-0">
            {FOLIO_THEMES.find((t) => t.id === theme)?.paperStock}
          </span>
        </div>

        {/* Mobile Nav Drawer (includes Sound & Paper Grain toggles) */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="xl:hidden py-3 border-t border-[var(--folio-rule)] space-y-3"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active =
                  route === item.id || (route === "doc-detail" && item.id === "docs");
                return (
                  <a
                    key={item.id}
                    href={hrefForPath(item.path)}
                    onClick={handleLinkClick(item.path, true)}
                    aria-current={active ? "page" : undefined}
                    className={`folio-focus px-3 py-2 text-left text-xs font-medium rounded-[var(--folio-radius-sm)] border no-underline ${
                      active
                        ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                        : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]"
                    }`}
                  >
                    {locale === "vi" ? item.vi : item.en}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[var(--folio-rule)]">
              <button
                type="button"
                onClick={() => setSound(!sound)}
                aria-pressed={sound}
                className="folio-focus flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs folio-font-mono border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
              >
                {sound ? <VolumeIcon size={14} /> : <VolumeMuteIcon size={14} />}
                <span>
                  {locale === "vi"
                    ? sound
                      ? "Âm thanh: Bật"
                      : "Âm thanh: Tắt"
                    : sound
                      ? "Audio: On"
                      : "Audio: Off"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPaperGrain(!paperGrain)}
                aria-pressed={paperGrain}
                className="folio-focus flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs folio-font-mono border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
              >
                <span>
                  {locale === "vi"
                    ? paperGrain
                      ? "Hạt giấy: Bật"
                      : "Hạt giấy: Tắt"
                    : paperGrain
                      ? "Grain: On"
                      : "Grain: Off"}
                </span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
