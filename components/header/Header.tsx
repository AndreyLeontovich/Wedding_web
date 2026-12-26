
'use client';

import { useLang } from '../../store/langSettingsContext';
import { useState } from 'react';
import Link from 'next/link';


import styles from './Header.module.scss';

const navigation = [
  { key: 'home', href: '#home' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'services', href: '#services' },
  { key: 'about', href: '#about' },
] as const;

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ru', name: 'Русский' },
  { code: 'es', name: 'Español' },
  { code: 'no', name: 'Norsk' },
] as const;

type HeaderProps = {
  showNavigation?: boolean;
};

export default function Header({
  showNavigation = true,
}: HeaderProps) {
  const {
    t,
    language,
    setLanguage,
    localizeHref,
  } = useLang();

  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        {/* Logo */}

        <Link
          href={localizeHref('/')}
          className={styles.logo}
          onClick={() => {
            setIsOpen(false);
            setIsLanguageOpen(false);
            setActiveLink('#home');
          }}
        >
          <span>WEDDING</span>
          <span>STORIES</span>
        </Link>

        {/* Navigation */}

        {showNavigation && (
        <nav
          id="main-navigation"
          className={`${styles.navigation} ${
            isOpen ? styles.navigationOpen : ''
          }`}
        >
          {navigation.map(({ key, href }) => (
            <a
              key={href}
              href={localizeHref(href)}
              className={`${styles.navLink} ${
                activeLink === href ? styles.navLinkActive : ''
              }`}
              onClick={() => {
                setActiveLink(href);
                setIsOpen(false);
              }}
              aria-current={
                activeLink === href ? 'location' : undefined
              }
            >
              {t.Navigation[key]}
            </a>
          ))}

          <Link
            href="/booking"
            className={styles.mobileBooking}
            onClick={() => setIsOpen(false)}
          >
            {t.Navigation.booking}
          </Link>
          </nav>
)}

        <div className={styles.actions}>
          

          {/* Desktop languages */}

          <div className={styles.languages}>
            {languages.map(({ code }) => (
              <button
                key={code}
                type="button"
                className={`${styles.languageButton} ${
                  language === code ? styles.languageActive : ''
                }`}
                onClick={() => setLanguage(code)}
                aria-pressed={language === code}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile language dropdown */}

          <div
            className={styles.languageDropdown}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsLanguageOpen(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setIsLanguageOpen(false);
                e.currentTarget.querySelector('button')?.focus();
              }
            }}
          >
            <button
              type="button"
              className={styles.languageTrigger}
              onClick={() => {
                setIsLanguageOpen(!isLanguageOpen);
                setIsOpen(false);
              }}
              aria-expanded={isLanguageOpen}
              aria-controls="language-options"
              aria-label={`Select language, current: ${language}`}
            >
              <span>{language.toUpperCase()}</span>

              <svg
                className={`${styles.languageArrow} ${
                  isLanguageOpen ? styles.languageArrowOpen : ''
                }`}
                width="12"
                height="8"
                viewBox="0 0 12 8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1L6 6L11 1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>

            <div
              id="language-options"
              className={`${styles.languageMenu} ${
                isLanguageOpen ? styles.languageMenuOpen : ''
              }`}
            >
              {languages.map(({ code, name }) => (
                <button
                  key={code}
                  type="button"
                  className={`${styles.languageOption} ${
                    language === code
                      ? styles.languageOptionActive
                      : ''
                  }`}
                  aria-pressed={language === code}
                  onClick={() => {
                    setLanguage(code);
                    setIsLanguageOpen(false);
                  }}
                >
                  <span className={styles.languageCode}>
                    {code.toUpperCase()}
                  </span>

                  <span>{name}</span>

                  {language === code && (
                    <span
                      className={styles.languageCheck}
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop booking button */}

          <Link
            href="/booking"
            className={`${styles.booking} ${
              !showNavigation ? styles.compactBooking : ''
            }`}
          >
            {t.Navigation.booking}
          </Link>

         

          {/* Burger menu */}

          {showNavigation && (
            <button
              type="button"
              className={`${styles.burger} ${
                isOpen ? styles.burgerActive : ''
              }`}
              onClick={() => {
                setIsOpen(!isOpen);
                setIsLanguageOpen(false);
              }}
              aria-label={isOpen ? t.Common.close : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="main-navigation"
            >
              <span />
              <span />
              <span />
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
