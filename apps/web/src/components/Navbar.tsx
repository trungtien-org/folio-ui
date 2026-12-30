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

const SWATCH_COLORS: Record<FolioTheme, string> = {
  risograph: "#FF48B0",
  broadsheet: "#141311",
  notebook: "#265F4B",
  blueprint: "#0A3666",
  zine: "#B81F17",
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

  const desktopNav = NAV_ITEMS.filter((item) => item.desktop !== false);

  return (
    <header className="folio-navbar sticky top-0 z-30 border-b border-[var(--folio-rule)] bg-[var(--folio-surface)]/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 min-w-0">
        {/* Compact Primary Row */}
        <div className="flex h-12 sm:h-14 items-center justify-between gap-2 sm:gap-3 min-w-0">
          {/* Brand */}
          <a
            href={hrefForPath("/")}
            onClick={handleLinkClick("/")}
            className="folio-focus inline-flex items-center gap-2 text-left shrink-0 no-underline"
          >
            <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-border)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)]">
              <PrintingPressIcon size={16} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="folio-font-display text-base sm:text-lg font-bold tracking-tight text-[var(--folio-fg)]">
                folio-ui
              </span>
              <span className="hidden sm:block folio-font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--folio-muted)]">
                {FOLIO_THEMES.find((t) => t.id === theme)?.[locale === "vi" ? "nameVi" : "name"]}
              </span>
            </span>
          </a>

          {/* Desktop Navigation — clean labels from lg upward */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {desktopNav.map((item) => {
              const active =
                route === item.id || (route === "doc-detail" && item.id === "docs");
              return (
                <a
                  key={item.id}
                  href={hrefForPath(item.path)}
                  onClick={handleLinkClick(item.path)}
                  aria-current={active ? "page" : undefined}
                  className={`folio-focus whitespace-nowrap px-2.5 py-1.5 text-xs font-medium rounded-[var(--folio-radius-sm)] no-underline transition-colors ${
                    active
                      ? "bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] font-semibold border border-[var(--folio-border)]"
                      : "text-[var(--folio-fg)] hover:text-[var(--folio-accent)] border border-transparent"
                  }`}
                >
                  {locale === "vi" ? item.vi : item.en}
                </a>
              );
            })}
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label={locale === "vi" ? "Ngôn ngữ" : "Language"}
              className="inline-flex border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] overflow-hidden folio-font-mono text-[11px]"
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
                  className={`folio-touch-target px-2 py-1 uppercase cursor-pointer ${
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
              className="folio-focus folio-touch-target inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] cursor-pointer"
            >
              {mode === "light" ? <MoonIcon size={14} /> : <SunIcon size={14} />}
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
              {sound ? <VolumeIcon size={14} /> : <VolumeMuteIcon size={14} />}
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
              className="folio-focus folio-touch-target lg:hidden inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
            >
              {mobileOpen ? <CloseIcon size={15} /> : <MenuIcon size={15} />}
            </button>
          </div>
        </div>

        {/* Sleek 5-Material Swatch Strip */}
        <div className="relative flex items-center justify-between gap-2 py-1.5 border-t border-[var(--folio-rule)] min-w-0">
          <div
            role="group"
            aria-label={locale === "vi" ? "Chọn chất liệu giấy" : "Select paper material"}
            className="flex items-center gap-1.5 overflow-x-auto snap-x snap-mandatory scroll-px-4 pr-6 sm:pr-0 min-w-0"
          >
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--folio-muted)] mr-1 hidden sm:inline shrink-0">
              {locale === "vi" ? "Chất liệu:" : "Material:"}
            </span>
            {FOLIO_THEMES.map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    materialBtnRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => handleMaterial(item.id)}
                  aria-pressed={active}
                  className={`folio-focus folio-touch-target snap-start inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-[var(--folio-radius-sm)] border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                      : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)] hover:border-[var(--folio-border)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2 w-2 shrink-0 ${
                      item.id === "blueprint" || item.id === "broadsheet"
                        ? "rounded-none"
                        : "rounded-full"
                    } ${active ? "ring-1 ring-white/80" : "border border-[var(--folio-muted)]/60"}`}
                    style={{ backgroundColor: SWATCH_COLORS[item.id] }}
                  />
                  <span>{locale === "vi" ? item.nameVi : item.name}</span>
                </button>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="sm:hidden pointer-events-none absolute right-0 top-1 bottom-1 w-6 bg-gradient-to-l from-[var(--folio-surface)] to-transparent"
          />

          <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] hidden md:inline shrink-0">
            {FOLIO_THEMES.find((t) => t.id === theme)?.paperStock}
          </span>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden py-3 border-t border-[var(--folio-rule)] space-y-3"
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
