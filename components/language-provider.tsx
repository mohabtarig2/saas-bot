"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Locale } from "@/lib/i18n";

type Theme = "light" | "dark";

type LanguageContextType = {
  locale: Locale;
  t: typeof translations[Locale];
  dir: "rtl" | "ltr";
  toggleLocale: () => void;
  theme: Theme;
  toggleTheme: () => void;
};

const LanguageContext = createContext<LanguageContextType>({
  locale: "ar",
  t: translations.ar,
  dir: "rtl",
  toggleLocale: () => {},
  theme: "light",
  toggleTheme: () => {}
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("light");

  // Restore locale from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved === "ar" || saved === "en") setLocale(saved);
  }, []);

  // Restore theme from localStorage or system preference
  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const resolved = saved ?? system;
    setTheme(resolved);
    document.documentElement.setAttribute("data-theme", resolved);
  }, []);

  // Sync html lang/dir attributes
  useEffect(() => {
    document.documentElement.setAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", locale);
  }, [locale]);

  const toggleLocale = () => {
    const next: Locale = locale === "ar" ? "en" : "ar";
    setLocale(next);
    localStorage.setItem("locale", next);
  };

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        t: translations[locale],
        dir: locale === "ar" ? "rtl" : "ltr",
        toggleLocale,
        theme,
        toggleTheme
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
