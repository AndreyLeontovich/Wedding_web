'use client';
import Link from 'next/link';

import styles from './Footer.module.scss';
import { useLang } from '../../store/langSettingsContext';
import { socials } from '../../data/socials';

const navigation = [
  { key: 'home', href: '#home' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'services', href: '#services' },
  { key: 'about', href: '#about' },
] as const;

const languages = ['en', 'ru', 'es', 'no'] as const;

const legalDocuments = [
  {
    key: 'notice',
    file: 'legal-notice.pdf',
  },
  {
    key: 'privacy',
    file: 'privacy-policy.pdf',
  },
  {
    key: 'cookies',
    file: 'cookie-policy.pdf',
  },
  {
    key: 'terms',
    file: 'terms-of-service.pdf',
  },
] as const;

export default function Footer() {
  const {
    t,
    language,
    setLanguage,
    localizeHref,
  } = useLang();
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.container}>

        {/* Main footer */}

        <div className={styles.main}>

          {/* Brand */}

          <div className={styles.brand}>
            <Link href={localizeHref('/')} className={styles.logo}>
              <span>WEDDING</span>
              <span>STORIES</span>
            </Link>

            <p className={styles.tagline}>
              {t.Footer.tagline}
            </p>
          </div>

          {/* Navigation */}

          <nav
            className={styles.navigation}
            aria-label={t.Footer.navigationLabel}
          >
            {navigation.map(({ key, href }) => (
              <a
                key={key}
                href={localizeHref(href)}
                className={styles.navLink}
              >
                {t.Navigation[key]}
              </a>
            ))}
          </nav>

          {/* Social media & contacts */}

<div className={styles.socials}>
  {socials
    .filter(({ href }) => Boolean(href))
    .map(({ name, href, icon }) => (
      <a
        key={name}
        href={href}
        className={styles.socialLink}
        target={
          href.startsWith('https://')
            ? '_blank'
            : undefined
        }
        rel={
          href.startsWith('https://')
            ? 'noopener noreferrer'
            : undefined
        }
        aria-label={name}
        title={name}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icon}
        </svg>
      </a>
    ))}
</div>

          {/* Languages */}

          <div className={styles.languages}>
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                className={`${styles.languageButton} ${
                  language === code
                    ? styles.languageActive
                    : ''
                }`}
                onClick={() => setLanguage(code)}
                aria-pressed={language === code}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

        </div>

        {/* Copyright */}

        <div className={styles.bottom}>
        <nav
  className={styles.legalLinks}
  aria-label={t.Footer.legal.label}
>
  {legalDocuments.map(({ key, file }) => (
    <a
      key={key}
      href={`/legal/${language}/${file}`}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.legalLink}
    >
      {t.Footer.legal[key]}
    </a>
  ))}
</nav>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Wedding Stories.
            {' '}
            {t.Footer.rights}
          </p>
        </div>

      </div>
    </footer>
  );
}
