"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { Language, translations } from "./translations";

type TranslationContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.it;
};

const TranslationContext = createContext<TranslationContextType | null>(null);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("it");

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && ["it", "en", "ur"].includes(savedLang)) {
      setLangState(savedLang);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("language", newLang);
  };

  const t = translations[lang];

  return (
    <TranslationContext.Provider value={{ lang, setLang, t }}>
      <div dir={lang === "ur" ? "rtl" : "ltr"} className={lang === "ur" ? "font-sans" : ""}>
        {children}
      </div>
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}
