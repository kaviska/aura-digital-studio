"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { contentDefaults, type ContentOverrides, type Lang } from "./content";

const STORAGE_KEY = "oolln-lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Site text for the current language: admin override → default → English fallback. */
  t: (key: string) => string;
  /** Picks the Japanese value of a project field when viewing in Japanese and one exists. */
  pick: (en: string, ja?: string | null) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Start in English so server and first client render match; switch after mount.
  const [lang, setLangState] = useState<Lang>("en");
  const [overrides, setOverrides] = useState<ContentOverrides>({});

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // storage unavailable (private mode)
    }
    if (saved === "en" || saved === "ja") setLangState(saved);
    else if (navigator.language?.toLowerCase().startsWith("ja")) setLangState("ja");

    fetch("/api/content", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : {}))
      .then((data) => setOverrides(data && typeof data === "object" ? (data as ContentOverrides) : {}))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (key: string) => {
      const override = overrides[key];
      const fallback = contentDefaults[key];
      const filled = (value?: string) => (value && value.trim() ? value : undefined);
      // Empty values count as "not set". A known key whose English default is "" renders as "";
      // an unknown key renders as the key itself so mistakes are visible.
      return (
        filled(override?.[lang]) ??
        filled(fallback?.[lang]) ??
        filled(override?.en) ??
        (fallback ? fallback.en : key)
      );
    },
    [overrides, lang],
  );

  const pick = useCallback(
    (en: string, ja?: string | null) => (lang === "ja" && ja?.trim() ? ja : en),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, pick }), [lang, setLang, t, pick]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
