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
  defaultMode?: FolioMode | "system";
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

function getSystemMode(): FolioMode {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getSystemReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function FolioProvider({
  children,
  defaultTheme = "risograph",
  defaultMode = "light",
  defaultPaperGrain = true,
  defaultInkBleed = false,
  defaultSound = false,
  defaultReducedMotion,
  target = "root",
  storageKey,
  className,
}: FolioProviderProps) {
  const [theme, setThemeState] = React.useState<FolioTheme>(() =>
    storageKey ? readStored(`${storageKey}:theme`, defaultTheme, VALID_THEMES) : defaultTheme,
  );
  const [mode, setModeState] = React.useState<FolioMode>(() => {
    const resolvedDefault = defaultMode === "system" ? getSystemMode() : defaultMode;
    return storageKey
      ? readStored(`${storageKey}:mode`, resolvedDefault, new Set<FolioMode>(["light", "dark"]))
      : resolvedDefault;
  });
  const [paperGrain, setPaperGrain] = React.useState<boolean>(defaultPaperGrain);
  const [inkBleed, setInkBleed] = React.useState<boolean>(defaultInkBleed);
  const [sound, setSound] = React.useState<boolean>(defaultSound);
  const [reducedMotion, setReducedMotionState] = React.useState<boolean>(() =>
    defaultReducedMotion !== undefined ? defaultReducedMotion : getSystemReducedMotion(),
  );
  const motionOverrideRef = React.useRef<boolean>(defaultReducedMotion !== undefined);

  const setReducedMotion = React.useCallback((enabled: boolean) => {
    motionOverrideRef.current = true;
    setReducedMotionState(enabled);
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!motionOverrideRef.current) {
        setReducedMotionState(e.matches);
      }
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  React.useEffect(() => {
    if (defaultMode !== "system") return;
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      setModeState(e.matches ? "dark" : "light");
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, [defaultMode]);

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
    el.classList.add("folio-switching");
    el.setAttribute("data-folio-theme", theme);
    el.setAttribute("data-folio-mode", mode);
    el.setAttribute("data-folio-grain", String(paperGrain));
    el.setAttribute("data-folio-bleed", String(inkBleed));
    el.setAttribute("data-folio-reduced-motion", String(reducedMotion));
    el.style.colorScheme = mode;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        el.classList.remove("folio-switching");
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      el.classList.remove("folio-switching");
    };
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
      setReducedMotion,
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
