import React, { useEffect, useState } from 'react';
import { TRANSLATIONS, formatDigits } from '../data/weddingData';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('wedding_lang');
      return saved === 'en' || saved === 'bn' ? saved : 'bn';
    } catch {
      return 'bn';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('wedding_lang', lang);
    } catch {
      // ignore storage restrictions
    }
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    document.title = TRANSLATIONS[lang].metaTitle;
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: TRANSLATIONS[lang],
    fmtDigits: (v) => formatDigits(v, lang),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
