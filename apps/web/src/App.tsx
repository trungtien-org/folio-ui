import * as React from "react";
import {
  FolioProvider,
  FolioToastProvider,
  TooltipProvider,
  type FolioMode,
  type FolioTheme,
} from "folio-ui";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { StudiosPage } from "./pages/StudiosPage";
import { TemplatesPage } from "./pages/TemplatesPage";
import { IconsPage } from "./pages/IconsPage";
import { SkillsPage } from "./pages/SkillsPage";
import { DocsPage } from "./pages/DocsPage";
import { COPY, type Locale, type RouteId } from "./i18n/translations";

const VALID_THEMES = new Set<FolioTheme>([
  "risograph",
  "broadsheet",
  "notebook",
  "blueprint",
  "zine",
]);

const VALID_ROUTES = new Set<RouteId>([
  "home",
  "components",
  "studios",
  "templates",
  "icons",
  "skills",
  "docs",
]);

function readInitialParams(): {
  theme: FolioTheme;
  mode: FolioMode;
  locale: Locale;
  route: RouteId;
} {
  if (typeof window === "undefined") {
    return { theme: "risograph", mode: "light", locale: "en", route: "home" };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme") as FolioTheme | null;
  const rawMode = params.get("mode") as FolioMode | null;
  const rawLang = params.get("lang") as Locale | null;
  const rawHash = window.location.hash.replace(/^#\/?/, "") as RouteId;
  const rawPage = params.get("page") as RouteId | null;

  return {
    theme: rawTheme && VALID_THEMES.has(rawTheme) ? rawTheme : "risograph",
    mode: rawMode === "dark" ? "dark" : "light",
    locale: rawLang === "vi" ? "vi" : "en",
    route:
      rawPage && VALID_ROUTES.has(rawPage)
        ? rawPage
        : VALID_ROUTES.has(rawHash)
          ? rawHash
          : "home",
  };
}

export default function App() {
  const initial = React.useMemo(() => readInitialParams(), []);
  const [route, setRoute] = React.useState<RouteId>(initial.route);
  const [locale, setLocale] = React.useState<Locale>(initial.locale);

  React.useEffect(() => {
    const onHash = () => {
      const next = window.location.hash.replace(/^#\/?/, "") as RouteId;
      if (VALID_ROUTES.has(next)) setRoute(next);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (next: RouteId) => {
    setRoute(next);
    if (typeof window !== "undefined") {
      window.location.hash = next === "home" ? "" : `/${next}`;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <FolioProvider
      defaultTheme={initial.theme}
      defaultMode={initial.mode}
      defaultPaperGrain
      defaultSound
    >
      <TooltipProvider>
        <FolioToastProvider>
          <div className="folio-paper min-h-screen flex flex-col">
            <Navbar
              route={route}
              onNavigate={navigate}
              locale={locale}
              onLocaleChange={setLocale}
            />

            <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
              {route === "home" && <HomePage locale={locale} onNavigate={navigate} />}
              {route === "components" && <CatalogPage locale={locale} />}
              {route === "studios" && <StudiosPage locale={locale} />}
              {route === "templates" && <TemplatesPage locale={locale} />}
              {route === "icons" && <IconsPage locale={locale} />}
              {route === "skills" && <SkillsPage locale={locale} />}
              {route === "docs" && <DocsPage locale={locale} />}
            </main>

            <footer className="border-t border-[var(--folio-border)] bg-[var(--folio-surface)]/90 mt-12">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-xs folio-font-mono text-[var(--folio-muted)]">
                <span>{COPY[locale].footerNote}</span>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/trungtien-org/folio-ui"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--folio-accent)]"
                  >
                    GitHub ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate("docs")}
                    className="hover:text-[var(--folio-accent)] cursor-pointer"
                  >
                    Docs
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("skills")}
                    className="hover:text-[var(--folio-accent)] cursor-pointer"
                  >
                    MCP &amp; Skills
                  </button>
                </div>
              </div>
            </footer>
          </div>
        </FolioToastProvider>
      </TooltipProvider>
    </FolioProvider>
  );
}
