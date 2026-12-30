import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'es' | 'en';

interface LanguageContextValue {
  lang: Language;
  isEn: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: (es: string, en: string) => string;
}

const STORAGE_KEY = 'portfolio-lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Storage fallback ignored
  }
  return document.documentElement.lang === 'en' ? 'en' : 'es';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage fallback ignored
    }

    const title =
      lang === 'en'
        ? 'Yasmin Chicoy — Data Analyst & Business Intelligence'
        : 'Yasmin Chicoy — Analista de Datos & Business Intelligence';
    const desc =
      lang === 'en'
        ? 'Yasmin Chicoy portfolio: Data & BI Analyst specializing in SQL, Power BI, Looker Studio, Python, data quality, and operational ETL automation.'
        : 'Portfolio de Yasmin Chicoy: Analista de Datos y BI con experiencia en SQL, Power BI, Looker Studio, Python, calidad de datos y automatización ETL aplicada a operaciones.';

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isEn: lang === 'en',
      setLang: setLangState,
      toggleLang: () => setLangState((prev) => (prev === 'es' ? 'en' : 'es')),
      t: (es: string, en: string) => (lang === 'en' ? en : es),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
