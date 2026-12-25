
'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

import en from '../languages/en.json';
import ru from '../languages/ru.json';
import es from '../languages/es.json';
import no from '../languages/no.json';

const translations = { en, ru, es, no };

export type Language = keyof typeof translations;

type LangContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof en;
};

export const LangContext =
  createContext<LangContextType | null>(null);

export function LangProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, updateLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');

    if (
      savedLanguage === 'en' ||
      savedLanguage === 'ru' ||
      savedLanguage === 'es'
    ) {
      updateLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
    updateLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const t = translations[language];

  return (
    <LangContext.Provider
      value={{
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LangContext);

  if (!context) {
    throw new Error('useLang must be used within LangProvider');
  }

  return context;
}
