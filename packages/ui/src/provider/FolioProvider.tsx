import * as React from "react";
import { playFolioSound } from "../lib/sound";
import type { FolioMode, FolioSoundKind, FolioTheme } from "../lib/types";

export interface FolioContextValue {
  theme: FolioTheme;
  setTheme: (theme: FolioTheme) => void;
  mode: FolioMode;
  setMode: (mode: FolioMode) => void;
  toggleMode: () => void;
  paperGrain: boolean;
  setPaperGrain: (enabled: boolean) => void;
  inkBleed: boolean;
  setInkBleed: (enabled: boolean) => void;
  sound: boolean;
  setSound: (enabled: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (enabled: boolean) => void;
  playSound: (kind: FolioSoundKind, volume?: number) => void;
}

const FolioContext = React.createContext<FolioContextValue | null>(null);

export interface FolioProviderProps {
  children: React.ReactNode;
  defaultTheme?: FolioTheme;
  defaultMode?: FolioMode;
  defaultPaperGrain?: boolean;
  defaultInkBleed?: boolean;
  defaultSound?: boolean;
  defaultReducedMotion?: boolean;
  /**
   * "root" applies data-folio-* attributes to document.documentElement.
   * "self" scopes attributes to a wrapper div (ideal for side-by-side material previews).
   */
  target?: "root" | "self";
  storageKey?: string;
  className?: string;
}

const VALID_THEMES = new Set<FolioTheme>([
  "risograph",
  "broadsheet",
  "notebook",
  "blueprint",
  "zine",
]);

function readStored<T extends string>(key: string | undefined, fallback: T, valid?: Set<T>): T {
  if (!key || typeof window === "undefined") return fallback;
  try {
    const val = window.localStorage.getItem(key) as T | null;
    if (!val) return fallback;
    if (valid && !valid.has(val)) return fallback;
    return val;
  } catch {
    return fallback;
  }
}

export function FolioProvider({
  children,
  defaultTheme = "risograph",
  defaultMode = "light",
  defaultPaperGrain = true,
  defaultInkBleed = false,
  defaultSound = true,
  defaultReducedMotion = false,
  target = "root",
  storageKey,
  className,
}: FolioProviderProps) {
  const [theme, setThemeState] = React.useState<FolioTheme>(() =>
    storageKey ? readStored(`${storageKey}:theme`, defaultTheme, VALID_THEMES) : defaultTheme,
  );
  const [mode, setModeState] = React.useState<FolioMode>(() =>
    storageKey
      ? readStored(`${storageKey}:mode`, defaultMode, new Set<FolioMode>(["light", "dark"]))
      : defaultMode,
  );
  const [paperGrain, setPaperGrain] = React.useState<boolean>(defaultPaperGrain);
  const [inkBleed, setInkBleed] = React.useState<boolean>(defaultInkBleed);
  const [sound, setSound] = React.useState<boolean>(defaultSound);
  const [reducedMotion, setReducedMotion] = React.useState<boolean>(defaultReducedMotion);

  const setTheme = React.useCallback(
    (next: FolioTheme) => {
      setThemeState(next);
      if (storageKey && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(`${storageKey}:theme`, next);
        } catch {
          // ignore storage quota
        }
      }
    },
    [storageKey],
  );

  const setMode = React.useCallback(
    (next: FolioMode) => {
      setModeState(next);
      if (storageKey && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(`${storageKey}:mode`, next);
        } catch {
          // ignore storage quota
        }
      }
    },
    [storageKey],
  );

  const toggleMode = React.useCallback(() => {
    setMode(mode === "light" ? "dark" : "light");
  }, [mode, setMode]);

  const playSound = React.useCallback(
    (kind: FolioSoundKind, volume?: number) => {
      if (!sound || reducedMotion) return;
      playFolioSound(kind, volume);
    },
    [sound, reducedMotion],
  );

  React.useEffect(() => {
    if (target !== "root" || typeof document === "undefined") return;
    const el = document.documentElement;
    el.setAttribute("data-folio-theme", theme);
    el.setAttribute("data-folio-mode", mode);
    el.setAttribute("data-folio-grain", String(paperGrain));
    el.setAttribute("data-folio-bleed", String(inkBleed));
    el.setAttribute("data-folio-reduced-motion", String(reducedMotion));
  }, [target, theme, mode, paperGrain, inkBleed, reducedMotion]);

  const value = React.useMemo<FolioContextValue>(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      paperGrain,
      setPaperGrain,
      inkBleed,
      setInkBleed,
      sound,
      setSound,
      reducedMotion,
      setReducedMotion,
      playSound,
    }),
    [
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      paperGrain,
      inkBleed,
      sound,
      reducedMotion,
      playSound,
    ],
  );

  if (target === "self") {
    return (
      <FolioContext.Provider value={value}>
        <div
          data-folio-scope="self"
          data-folio-theme={theme}
          data-folio-mode={mode}
          data-folio-grain={String(paperGrain)}
          data-folio-bleed={String(inkBleed)}
          data-folio-reduced-motion={String(reducedMotion)}
          className={className}
        >
          {children}
        </div>
      </FolioContext.Provider>
    );
  }

  return <FolioContext.Provider value={value}>{children}</FolioContext.Provider>;
}

const FALLBACK_CONTEXT: FolioContextValue = {
  theme: "risograph",
  setTheme: () => {},
  mode: "light",
  setMode: () => {},
  toggleMode: () => {},
  paperGrain: true,
  setPaperGrain: () => {},
  inkBleed: false,
  setInkBleed: () => {},
  sound: false,
  setSound: () => {},
  reducedMotion: false,
  setReducedMotion: () => {},
  playSound: () => {},
};

export function useFolio(): FolioContextValue {
  return React.useContext(FolioContext) ?? FALLBACK_CONTEXT;
}
