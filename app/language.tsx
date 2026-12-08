"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { languageCookie, siteMetadata } from "./locales";
import type { Language } from "./locales";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "en", setLanguage: () => {} });

export function LanguageProvider({ initialLanguage, children }: { initialLanguage: Language; children: ReactNode }) {
  const [language, updateLanguage] = useState(initialLanguage);

  function setLanguage(next: Language) {
    document.cookie = `${languageCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    document.documentElement.lang = next;
    document.title = siteMetadata[next].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", siteMetadata[next].description);
    updateLanguage(next);
  }

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
