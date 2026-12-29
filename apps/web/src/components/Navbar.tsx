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
} from "folio-ui";
import { NAV_ITEMS, type Locale, type RouteId } from "../i18n/translations";

export interface NavbarProps {
  route: RouteId;
  onNavigate: (route: RouteId) => void;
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

export function Navbar({ route, onNavigate, locale, onLocaleChange }: NavbarProps) {
  const { theme, setTheme, mode, toggleMode, paperGrain, setPaperGrain, sound, setSound, playSound } =
    useFolio();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleMaterial = (next: FolioTheme) => {
    setTheme(next);
    playSound("page-turn", 0.25);
  };

  return (
    <header className="folio-navbar sticky top-0 z-30 border-b border-[var(--folio-border)] bg-[var(--folio-surface)]/95 backdrop-blur-sm transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top utility row */}
        <div className="flex h-15 items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="folio-focus inline-flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--folio-radius-sm)] border border-[var(--folio-border)] bg-[var(--folio-accent)] text-[var(--folio-accent-fg)]">
              <PrintingPressIcon size={17} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="folio-font-display text-lg font-bold tracking-tight text-[var(--folio-fg)]">
                folio-ui
              </span>
              <span className="folio-font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--folio-muted)]">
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
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playSound("ink-click", 0.18);
                    onNavigate(item.id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`folio-focus px-3 py-1.5 text-xs font-medium rounded-[var(--folio-radius-sm)] cursor-pointer transition-all ${
                    active
                      ? theme === "notebook"
                        ? "folio-highlight text-[var(--folio-fg)] font-bold border border-dashed border-[var(--folio-border)]"
                        : theme === "broadsheet"
                          ? "text-[var(--folio-accent)] font-bold border-y border-[var(--folio-border)] rounded-none uppercase tracking-wider"
                          : theme === "blueprint"
                            ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-semibold border border-[var(--folio-border)] rounded-none uppercase tracking-wider"
                            : theme === "zine"
                              ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] font-bold border-2 border-[var(--folio-border)] -rotate-1"
                              : "bg-[var(--folio-surface-alt)] text-[var(--folio-accent)] font-bold border-2 border-[var(--folio-border)]"
                      : "text-[var(--folio-fg)] hover:text-[var(--folio-accent)] border border-transparent"
                  }`}
                >
                  {locale === "vi" ? item.vi : item.en}
                </button>
              );
            })}
          </nav>

          {/* Right controls: Locale, Mode, Grain, Sound, Mobile menu */}
          <div className="flex items-center gap-1.5">
            {/* EN / VI switch */}
            <div
              role="group"
              aria-label="Language"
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
                  className={`px-2 py-1 uppercase cursor-pointer ${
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
              aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
              title={mode === "light" ? "Dark mode" : "Light mode"}
              className="folio-focus inline-flex h-8 w-8 items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] cursor-pointer"
            >
              {mode === "light" ? <MoonIcon size={15} /> : <SunIcon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setSound(!sound)}
              aria-label={sound ? "Mute paper audio" : "Enable paper audio"}
              title={sound ? "Paper SFX On" : "Paper SFX Off"}
              className="folio-focus hidden sm:inline-flex h-8 w-8 items-center justify-center border border-[var(--folio-rule)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] hover:border-[var(--folio-accent)] cursor-pointer"
            >
              {sound ? <VolumeIcon size={15} /> : <VolumeMuteIcon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setPaperGrain(!paperGrain)}
              aria-pressed={paperGrain}
              className={`folio-focus hidden md:inline-flex h-8 px-2 items-center folio-font-mono text-[10px] uppercase tracking-wider border rounded-[var(--folio-radius-sm)] cursor-pointer ${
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
              aria-label="Toggle menu"
              className="folio-focus lg:hidden inline-flex h-8 w-8 items-center justify-center border border-[var(--folio-border)] rounded-[var(--folio-radius-sm)] bg-[var(--folio-surface)] text-[var(--folio-fg)] cursor-pointer"
            >
              {mobileOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>

        {/* Live 5-Material Swatch Strip */}
        <div className="flex items-center justify-between gap-2 py-2 border-t border-[var(--folio-rule)] overflow-x-auto">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="folio-font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--folio-muted)] mr-1 hidden sm:inline">
              {locale === "vi" ? "CHẤT LIỆU:" : "MATERIAL:"}
            </span>
            {FOLIO_THEMES.map((item) => {
              const active = theme === item.id;
              const glyph = MATERIAL_BADGE_GLYPHS[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMaterial(item.id)}
                  aria-pressed={active}
                  className={`folio-focus inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-[var(--folio-radius-sm)] border cursor-pointer transition-all whitespace-nowrap ${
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
                              ? "#C4241B"
                              : item.id === "notebook"
                                ? "#2F6E57"
                                : "#141311",
                    }}
                  />
                  <span className="folio-font-mono text-[9px] opacity-70">{glyph.num}</span>
                  <span>{locale === "vi" ? item.nameVi : item.name}</span>
                </button>
              );
            })}
          </div>

          <span className="folio-font-mono text-[10px] uppercase tracking-wider text-[var(--folio-muted)] hidden md:inline shrink-0">
            {FOLIO_THEMES.find((t) => t.id === theme)?.paperStock}
          </span>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden py-3 border-t border-[var(--folio-rule)] grid grid-cols-2 gap-1.5"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                className={`px-3 py-2 text-left text-xs font-medium rounded-[var(--folio-radius-sm)] border cursor-pointer ${
                  route === item.id
                    ? "bg-[var(--folio-accent)] text-[var(--folio-accent-fg)] border-[var(--folio-border)] font-semibold"
                    : "bg-[var(--folio-surface-alt)] text-[var(--folio-fg)] border-[var(--folio-rule)]"
                }`}
              >
                {locale === "vi" ? item.vi : item.en}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
