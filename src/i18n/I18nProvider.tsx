"use client";

import { createContext, useContext, useEffect } from "react";
import { rememberLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

type Ctx = { t: Dictionary; locale: Locale };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ t, locale, children }: Ctx & { children: React.ReactNode }) {
  // Remember the language being read (also for visitors arriving straight on /fr from search or a shared link),
  // so the root redirect here and on the web app, which shares the cookie, opens in that language.
  useEffect(() => {
    if (!document.cookie.split("; ").includes(`NEXT_LOCALE=${locale}`)) rememberLocale(locale);
  }, [locale]);
  return <I18nContext.Provider value={{ t, locale }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
