import * as React from "react";
import {
  FolioProvider,
  FolioToastProvider,
  TooltipProvider,
  type FolioMode,
  type FolioTheme,
} from "@trungtien-org/folio-ui";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { ComponentDetailPage } from "./pages/ComponentDetailPage";
import { StudiosPage } from "./pages/StudiosPage";
import { TemplatesPage } from "./pages/TemplatesPage";
import { IconsPage } from "./pages/IconsPage";
import { SkillsPage } from "./pages/SkillsPage";
import { DocsPage } from "./pages/DocsPage";
import { ReleasesPage } from "./pages/ReleasesPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { COPY, PAGE_TITLES, type Locale, type RouteId } from "./i18n/translations";
import {
  hrefForPath,
  isModifiedClick,
  parseLocation,
  routeToPath,
  type ParsedRoute,
} from "./lib/router";
import { SHOWCASE_ITEMS } from "./showcase";

const VALID_THEMES = new Set<FolioTheme>([
  "risograph",
  "broadsheet",
  "notebook",
  "blueprint",
  "zine",
]);

const LOCALE_STORAGE_KEY = "folio-ui:locale";

function readInitialParams(): {
  theme: FolioTheme;
  mode: FolioMode;
  locale: Locale;
  parsed: ParsedRoute;
} {
  if (typeof window === "undefined") {
    return {
      theme: "risograph",
      mode: "light",
      locale: "en",
      parsed: { id: "home", rawPath: "/" },
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme") as FolioTheme | null;
  const rawMode = params.get("mode") as FolioMode | null;
  const rawLang = params.get("lang") as Locale | null;

  let savedLang: Locale | null = null;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "en" || stored === "vi") savedLang = stored;
  } catch {
    // ignore storage access issues
  }

  const locale: Locale =
    rawLang === "vi" || rawLang === "en" ? rawLang : savedLang ?? "en";

  const parsed = parseLocation(
    window.location.pathname,
    window.location.hash,
    window.location.search,
  );

  return {
    theme: rawTheme && VALID_THEMES.has(rawTheme) ? rawTheme : "risograph",
    mode: rawMode === "dark" ? "dark" : "light",
    locale,
    parsed,
  };
}

export default function App() {
  const initial = React.useMemo(() => readInitialParams(), []);
  const [parsed, setParsed] = React.useState<ParsedRoute>(initial.parsed);
  const [locale, setLocaleState] = React.useState<Locale>(initial.locale);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // ignore storage quota
      }
    }
  }, []);

  // Sync <html lang> and document.title dynamically with locale and active route
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = locale;
    if (parsed.id === "doc-detail") {
      const found = SHOWCASE_ITEMS.find((i) => i.slug === parsed.slug);
      const itemTitle = found ? (locale === "vi" ? found.titleVi : found.title) : parsed.slug;
      document.title = `${itemTitle} · Folio UI`;
    } else {
      document.title = PAGE_TITLES[parsed.id][locale];
    }
  }, [locale, parsed]);

  React.useEffect(() => {
    const sync = () => {
      setParsed(
        parseLocation(
          window.location.pathname,
          window.location.hash,
          window.location.search,
        ),
      );
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const navigatePath = React.useCallback((targetPath: string) => {
    const normalized = targetPath.startsWith("/") ? targetPath : `/${targetPath}`;
    if (typeof window !== "undefined") {
      const nextHref = hrefForPath(normalized);
      window.history.pushState(null, "", nextHref);
      setParsed(parseLocation(window.location.pathname, "", window.location.search));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const navigateRoute = React.useCallback(
    (route: RouteId, slug?: string) => {
      navigatePath(routeToPath(route, slug));
    },
    [navigatePath],
  );

  const footerLink = (targetPath: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    navigatePath(targetPath);
  };

  return (
    <FolioProvider
      defaultTheme={initial.theme}
      defaultMode={initial.mode}
      defaultPaperGrain
      defaultSound={false}
    >
      <TooltipProvider>
        <FolioToastProvider>
          <div className="folio-paper min-h-screen min-h-dvh flex flex-col">
            {/* Accessible Skip Link */}
            <a href="#main-content" className="folio-skip-link">
              {COPY[locale].skipToContent}
            </a>

            <Navbar
              route={parsed.id}
              onNavigatePath={navigatePath}
              locale={locale}
              onLocaleChange={setLocale}
            />

            <main
              id="main-content"
              className="flex-1 min-w-0 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 sm:py-12"
            >
              {parsed.id === "home" && (
                <HomePage locale={locale} onNavigate={navigateRoute} />
              )}
              {parsed.id === "components" && (
                <CatalogPage
                  locale={locale}
                  scope="all"
                  onNavigatePath={navigatePath}
                />
              )}
              {parsed.id === "blocks" && (
                <CatalogPage
                  locale={locale}
                  scope="blocks"
                  onNavigatePath={navigatePath}
                />
              )}
              {parsed.id === "doc-detail" && (
                <ComponentDetailPage
                  slug={parsed.slug}
                  locale={locale}
                  onNavigatePath={navigatePath}
                />
              )}
              {parsed.id === "studios" && <StudiosPage locale={locale} />}
              {parsed.id === "templates" && <TemplatesPage locale={locale} />}
              {parsed.id === "icons" && <IconsPage locale={locale} />}
              {parsed.id === "skills" && <SkillsPage locale={locale} />}
              {parsed.id === "docs" && (
                <DocsPage locale={locale} onNavigatePath={navigatePath} />
              )}
              {parsed.id === "releases" && (
                <ReleasesPage locale={locale} onNavigatePath={navigatePath} />
              )}
              {parsed.id === "not-found" && (
                <NotFoundPage
                  locale={locale}
                  attemptedPath={parsed.rawPath}
                  onNavigatePath={navigatePath}
                />
              )}
            </main>

            <footer className="border-t border-[var(--folio-border)] bg-[var(--folio-surface)]/90 mt-12">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-xs folio-font-mono text-[var(--folio-muted)]">
                <span>{COPY[locale].footerNote}</span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://github.com/trungtien-org/folio-ui"
                    target="_blank"
                    rel="noreferrer"
                    className="folio-focus hover:text-[var(--folio-accent)]"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={hrefForPath("/docs")}
                    onClick={footerLink("/docs")}
                    className="folio-focus hover:text-[var(--folio-accent)]"
                  >
                    {locale === "vi" ? "Tài liệu" : "Docs"}
                  </a>
                  <a
                    href={hrefForPath("/skills")}
                    onClick={footerLink("/skills")}
                    className="folio-focus hover:text-[var(--folio-accent)]"
                  >
                    MCP &amp; Skills
                  </a>
                  <a
                    href={hrefForPath("/releases")}
                    onClick={footerLink("/releases")}
                    className="folio-focus hover:text-[var(--folio-accent)]"
                  >
                    {locale === "vi" ? "Phát hành v2.4" : "Releases v2.4"}
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </FolioToastProvider>
      </TooltipProvider>
    </FolioProvider>
  );
}
