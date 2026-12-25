"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { UI_COPY, type Locale } from "@/data/portfolio";

export type ViewMode = "recruiter" | "engineer";

interface UiModeContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: (typeof UI_COPY)[Locale];
}

const UiModeContext = createContext<UiModeContextValue | null>(null);

const VIEW_MODE_KEY = "yirubal-view-mode";
const LOCALE_KEY = "yirubal-locale";
const STORAGE_EVENT = "yirubal-ui-mode-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getViewModeSnapshot(): ViewMode {
  try {
    const saved = window.localStorage.getItem(VIEW_MODE_KEY);
    if (saved === "recruiter" || saved === "engineer") return saved;
  } catch {
    // Ignore storage access errors.
  }
  return "engineer";
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_KEY);
    if (saved === "en" || saved === "am") return saved;
  } catch {
    // Ignore storage access errors.
  }
  return "en";
}

function getServerViewMode(): ViewMode {
  return "engineer";
}

function getServerLocale(): Locale {
  return "en";
}

export function UiModeProvider({ children }: { children: ReactNode }) {
  const viewMode = useSyncExternalStore(
    subscribe,
    getViewModeSnapshot,
    getServerViewMode
  );
  const locale = useSyncExternalStore(
    subscribe,
    getLocaleSnapshot,
    getServerLocale
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setViewMode = useCallback((mode: ViewMode) => {
    try {
      window.localStorage.setItem(VIEW_MODE_KEY, mode);
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }, []);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_KEY, nextLocale);
    } catch {
      // Ignore storage write errors.
    }
    document.documentElement.lang = nextLocale;
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }, []);

  return (
    <UiModeContext.Provider
      value={{
        viewMode,
        setViewMode,
        locale,
        setLocale,
        copy: UI_COPY[locale],
      }}
    >
      {children}
    </UiModeContext.Provider>
  );
}

export function useUiMode() {
  const ctx = useContext(UiModeContext);
  if (!ctx) {
    throw new Error("useUiMode must be used within UiModeProvider");
  }
  return ctx;
}
