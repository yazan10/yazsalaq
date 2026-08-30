import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, TranslationData, translations } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationData;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('site_lang') as Language;
      if (saved && ['ar', 'en', 'he'].includes(saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'ar'; // Default to Arabic as requested by user
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('site_lang', lang);
    } catch {
      // ignore
    }
  };

  const isRTL = language === 'ar' || language === 'he';
  const dir = isRTL ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    if (language === 'ar') {
      document.body.className = "bg-[#0C0C0C] text-[#D7E2EA] antialiased overflow-x-clip font-['IBM_Plex_Sans_Arabic',sans-serif] font-bold";
    } else if (language === 'he') {
      document.body.className = "bg-[#0C0C0C] text-[#D7E2EA] antialiased overflow-x-clip font-['Rubik',sans-serif]";
    } else {
      document.body.className = "bg-[#0C0C0C] text-[#D7E2EA] antialiased overflow-x-clip font-['Kanit',sans-serif]";
    }
  }, [language, dir]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    dir,
    isRTL,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
