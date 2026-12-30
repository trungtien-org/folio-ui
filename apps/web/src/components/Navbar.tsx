import * as React from "react";
import {
  FOLIO_THEMES,
  useFolio,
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

/** Bespoke geometric registration emblem — crisp, non-boxed editorial colophon mark. */
function FolioRegistrationMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" fill="var(--folio-accent)" />
      <line x1="12" y1="1.5" x2="12" y2="6.5" stroke="currentColor" strokeWidth="1.4" />
      <line x1="12" y1="17.5" x2="12" y2="22.5" stroke="currentColor" strokeWidth="1.4" />
      <line x1="1.5" y1="12" x2="6.5" y2="12" stroke="currentColor" strokeWidth="1.4" />
      <line x1="17.5" y1="12" x2="22.5" y2="12" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Navbar({ route, onNavigatePath, locale, onLocaleChange }: NavbarProps) {
  const { theme, setTheme, mode, toggleMode, paperGrain, setPaperGrain, sound, setSound, playSound } =
    useFolio();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [materialTrayOpen, setMaterialTrayOpen] = React.useState(false);
  const trayRef = React.useRef<HTMLDivElement | null>(null);
  const trayTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const trayOptionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const materialTrayId = React.useId();

  const activeThemeMeta = FOLIO_THEMES.find((t) => t.id === theme) ?? FOLIO_THEMES[0];

  const handleMaterial = (next: FolioTheme, closeTray = false) => {
    setTheme(next);
    playSound("page-turn", 0.25);
    if (closeTray) {
      setMaterialTrayOpen(false);
      trayTriggerRef.current?.focus();
    }
  };

  React.useEffect(() => {
    if (!materialTrayOpen) return;
    const activeIndex = Math.max(
      0,
      FOLIO_THEMES.findIndex((t) => t.id === theme),
    );
    trayOptionRefs.current[activeIndex]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMaterialTrayOpen(false);
        trayTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        trayRef.current &&
        !trayRef.current.contains(e.target as Node) &&
        trayTriggerRef.current &&
        !trayTriggerRef.current.contains(e.target as Node)
      ) {
        setMaterialTrayOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [materialTrayOpen, theme]);

  const handleTrayKeyDown = (idx: number) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const count = FOLIO_THEMES.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      trayOptionRefs.current[(idx + 1) % count]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      trayOptionRefs.current[(idx - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      trayOptionRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      trayOptionRefs.current[count - 1]?.focus();
    }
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
    <header className="folio-navbar sticky top-0 z-30 bg-[var(--folio-bg)]/96 backdrop-blur-sm transition-colors">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 min-w-0">
        {/* Editorial Primary Masthead Row */}
        <div className="flex h-12 sm:h-14 items-center justify-between gap-3 min-w-0">
          {/* Typographic Brand Wordmark */}
          <a
            href={hrefForPath("/")}
            onClick={handleLinkClick("/")}
            className="folio-focus inline-flex items-center gap-2 text-left shrink-0 no-underline text-[var(--folio-fg)]"
          >
            <FolioRegistrationMark />
            <span className="flex items-baseline gap-2 leading-none">
              <span className="folio-font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--folio-fg)]">
                FOLIO
              </span>
              <span className="hidden sm:inline folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-muted)]">
                UI
              </span>
            </span>
          </a>

          {/* Editorial Underline Navigation — no boxed pills */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {desktopNav.map((item) => {
              const active =
                route === item.id || (route === "doc-detail" && item.id === "docs");
              return (
                <a
                  key={item.id}
                  href={hrefForPath(item.path)}
                  onClick={handleLinkClick(item.path)}
                  aria-current={active ? "page" : undefined}
                  className={`folio-focus whitespace-nowrap px-2 py-1 text-xs no-underline transition-colors border-b-2 ${
                    active
                      ? "border-[var(--folio-accent)] text-[var(--folio-fg)] font-semibold"
                      : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
                  }`}
                >
                  {locale === "vi" ? item.vi : item.en}
                </a>
              );
            })}
          </nav>

          {/* Quiet Editorial Utility Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={locale === "vi" ? "Ngôn ngữ" : "Language"}
              className="inline-flex items-center folio-font-mono text-[11px]"
            >
              {(["en", "vi"] as const).map((l, idx) => (
                <React.Fragment key={l}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[var(--folio-rule)] select-none">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onLocaleChange(l);
                      playSound("ink-click", 0.2);
                    }}
                    aria-pressed={locale === l}
                    className={`folio-focus folio-touch-target px-1.5 py-1 uppercase cursor-pointer bg-transparent border-0 ${
                      locale === l
                        ? "text-[var(--folio-accent)] font-bold underline underline-offset-4"
                        : "text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
                    }`}
                  >
                    {l}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <span aria-hidden="true" className="h-4 w-px bg-[var(--folio-rule)]" />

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
              className="folio-focus folio-touch-target inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-sm)] text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] cursor-pointer bg-transparent border-0"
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
              title={sound ? "Paper Audio On" : "Paper Audio Off"}
              className="folio-focus folio-touch-target hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-sm)] text-[var(--folio-muted)] hover:text-[var(--folio-fg)] hover:bg-[var(--folio-surface-alt)] cursor-pointer bg-transparent border-0"
            >
              {sound ? <VolumeIcon size={14} /> : <VolumeMuteIcon size={14} />}
            </button>

            <button
              type="button"
              onClick={() => setPaperGrain(!paperGrain)}
              aria-pressed={paperGrain}
              className={`folio-focus folio-touch-target hidden md:inline-flex h-7 px-2 whitespace-nowrap items-center folio-font-mono text-[11px] rounded-[var(--folio-radius-sm)] cursor-pointer bg-transparent border transition-colors ${
                paperGrain
                  ? "border-[var(--folio-rule)] text-[var(--folio-fg)]"
                  : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
              }`}
            >
              {locale === "vi" ? "Thớ giấy" : "Grain"}
            </button>

            <button
              type="button"
              onClick={() => {
                setMaterialTrayOpen(false);
                setMobileOpen((v) => !v);
              }}
              aria-label={locale === "vi" ? "Mở trình đơn" : "Toggle menu"}
              aria-expanded={mobileOpen}
              className="folio-focus folio-touch-target lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-rule)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
            >
              {mobileOpen ? <CloseIcon size={15} /> : <MenuIcon size={15} />}
            </button>
          </div>
        </div>

        {/* Mobile (< 640px): Accessible full-label Press Stock Selector + keyboard tray (zero half-cut pills at 320px/390px) */}
        <div className="sm:hidden relative py-1.5 border-t border-[var(--folio-rule)]">
          <button
            ref={trayTriggerRef}
            type="button"
            aria-expanded={materialTrayOpen}
            aria-controls={materialTrayId}
            aria-haspopup="listbox"
            onClick={() => {
              setMobileOpen(false);
              setMaterialTrayOpen((v) => !v);
            }}
            className="folio-focus w-full min-h-[40px] px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs bg-transparent border-0 text-[var(--folio-fg)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 shrink-0 ${
                  theme === "blueprint" || theme === "broadsheet" ? "rounded-none" : "rounded-full"
                } border border-[var(--folio-muted)]/60`}
                style={{ backgroundColor: SWATCH_COLORS[theme] }}
              />
              <span className="folio-font-mono text-[11px] uppercase tracking-wider text-[var(--folio-muted)] shrink-0">
                {locale === "vi" ? "Chất liệu:" : "Stock:"}
              </span>
              <span className="font-semibold truncate">
                {locale === "vi" ? activeThemeMeta.nameVi : activeThemeMeta.name}
              </span>
            </span>
            <span className="folio-font-mono text-[11px] text-[var(--folio-accent)] shrink-0">
              {materialTrayOpen
                ? locale === "vi"
                  ? "Đóng ▴"
                  : "Close ▴"
                : locale === "vi"
                  ? "5 mẫu ▾"
                  : "5 stocks ▾"}
            </span>
          </button>

          {materialTrayOpen && (
            <div
              ref={trayRef}
              id={materialTrayId}
              role="listbox"
              aria-label={locale === "vi" ? "Chọn chất liệu giấy" : "Select paper material"}
              className="mt-1 p-1.5 border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] space-y-1 shadow-md"
            >
              {FOLIO_THEMES.map((item, idx) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      trayOptionRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => handleMaterial(item.id, true)}
                    onKeyDown={handleTrayKeyDown(idx)}
                    className={`folio-focus w-full min-h-[44px] px-3 py-2 flex items-center justify-between gap-2 text-left text-xs rounded-[var(--folio-radius-inner)] border cursor-pointer transition-colors ${
                      active
                        ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                        : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-transparent hover:bg-[var(--folio-surface-alt)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-2.5 w-2.5 shrink-0 ${
                          item.id === "blueprint" || item.id === "broadsheet"
                            ? "rounded-none"
                            : "rounded-full"
                        } ${active ? "ring-1 ring-white/80" : "border border-[var(--folio-muted)]/60"}`}
                        style={{ backgroundColor: SWATCH_COLORS[item.id] }}
                      />
                      <span className="truncate">
                        {locale === "vi" ? item.nameVi : item.name}
                      </span>
                    </span>
                    <span
                      className={`folio-font-mono text-[11px] shrink-0 ${
                        active ? "opacity-90" : "text-[var(--folio-muted)]"
                      }`}
                    >
                      {active ? "✓" : item.id}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Tablet & Desktop (>= 640px): Sleek Hairline Paper Stock Strip (no boxed button row) */}
        <div className="hidden sm:flex items-center justify-between gap-3 py-1.5 border-t border-[var(--folio-rule)] min-w-0">
          <div
            role="group"
            aria-label={locale === "vi" ? "Chọn chất liệu giấy" : "Select paper material"}
            className="flex flex-wrap items-center gap-x-3 md:gap-x-4 gap-y-1 min-w-0"
          >
            <span className="folio-font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--folio-muted)] shrink-0">
              {locale === "vi" ? "Chất liệu" : "Press Stock"}
            </span>
            {FOLIO_THEMES.map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMaterial(item.id)}
                  aria-pressed={active}
                  className={`folio-focus folio-touch-target inline-flex items-center gap-1.5 py-0.5 text-xs cursor-pointer transition-colors whitespace-nowrap shrink-0 bg-transparent border-0 border-b-2 ${
                    active
                      ? "border-[var(--folio-accent)] text-[var(--folio-fg)] font-semibold"
                      : "border-transparent text-[var(--folio-muted)] hover:text-[var(--folio-fg)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2 w-2 shrink-0 ${
                      item.id === "blueprint" || item.id === "broadsheet"
                        ? "rounded-none"
                        : "rounded-full"
                    } border border-[var(--folio-muted)]/50`}
                    style={{ backgroundColor: SWATCH_COLORS[item.id] }}
                  />
                  <span>{locale === "vi" ? item.nameVi : item.name}</span>
                </button>
              );
            })}
          </div>

          <span className="folio-font-mono text-[11px] text-[var(--folio-muted)] hidden lg:inline shrink-0">
            {activeThemeMeta.paperStock}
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
                    className={`folio-focus min-h-[40px] flex items-center px-3 py-2 text-left text-xs font-medium rounded-[var(--folio-radius-sm)] border no-underline ${
                      active
                        ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                        : "bg-[var(--folio-surface)] text-[var(--folio-fg)] border-[var(--folio-rule)]"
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
                className="folio-focus min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs folio-font-mono border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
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
                className="folio-focus min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs folio-font-mono border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
              >
                <span>
                  {locale === "vi"
                    ? paperGrain
                      ? "Thớ giấy: Bật"
                      : "Thớ giấy: Tắt"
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
