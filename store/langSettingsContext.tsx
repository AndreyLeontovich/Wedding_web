'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

import {
  usePathname,
  useRouter,
} from 'next/navigation';

import en from '../languages/en.json';
import ru from '../languages/ru.json';
import es from '../languages/es.json';
import no from '../languages/no.json';

const translations = { en, ru, es, no };

export type Language = keyof typeof translations;

type LangContextType = {
  language: Language;

  setLanguage: (language: Language) => void;

  localizeHref: (href: string) => string;

  t: typeof en;
};

type LangProviderProps = {
  children: ReactNode;
  locale?: Language;
};

export const LangContext =
  createContext<LangContextType | null>(null);

export function isLanguage(
  value: string | null
): value is Language {
  return (
    value === 'en' ||
    value === 'ru' ||
    value === 'es' ||
    value === 'no'
  );
}

export function LangProvider({
  children,
  locale,
}: LangProviderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [storedLanguage, updateLanguage] =
    useState<Language>('en');

  const language = locale ?? storedLanguage;

  useEffect(() => {
    if (locale) {
      localStorage.setItem('language', locale);
      return;
    }

    const savedLanguage =
      localStorage.getItem('language');

    if (isLanguage(savedLanguage)) {
      updateLanguage(savedLanguage);
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
    if (newLanguage === language) return;

    localStorage.setItem('language', newLanguage);

    if (locale && pathname) {
      const newPathname = pathname.replace(
        /^\/[^/]+/,
        `/${newLanguage}`
      );

      router.replace(
        newPathname +
        window.location.search +
        window.location.hash,
        { scroll: false }
      );

      return;
    }

    updateLanguage(newLanguage);
  };

  const localizeHref = (href: string) => {
    const path = href.split(/[?#]/)[0];

    if (href.startsWith('#')) {
      return `/${language}${href}`;
    }

    if (path === '/') {
      return `/${language}${href.slice(1)}`;
    }

    if (
      path === '/portfolio' ||
      path.startsWith('/packages/')
    ) {
      return `/${language}${href}`;
    }

    return href;
  };

  const t = translations[language];

  return (
    <LangContext.Provider
      value={{
        language,
        setLanguage,
        localizeHref,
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
    throw new Error(
      'useLang must be used within LangProvider'
    );
  }

  return context;
}