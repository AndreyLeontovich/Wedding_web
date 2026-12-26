'use client';
import Link from 'next/link';

import styles from './Footer.module.scss';
import { useLang } from '../../store/langSettingsContext';

const navigation = [
  { key: 'home', href: '#home' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'services', href: '#services' },
  { key: 'about', href: '#about' },
] as const;

const languages = ['en', 'ru', 'es', 'no'] as const;

const socials = [
  {
    name: 'Instagram',
    href: '',
    icon: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
        />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
  },
  {
    name: 'Facebook',
    href: '',
    icon: (
      <path d="M14 21V13H17L18 9H14V6C14 4 16 4 18 4V1H15C11 1 10 4 10 7V9H7V13H10V21" />
    ),
  },
  {
    name: 'WhatsApp',
    href: '',
    icon: (
      <>
        <path d="M20.5 3.5A11 11 0 0 0 3 16L1.5 22L7.5 20.5A11 11 0 0 0 20.5 3.5Z" />
        <path d="M8 6.5L6.5 8C6 12 12 18 16 17.5L18 15.5L14.5 13.5L13 15C10.5 14 9 12.5 8 10L9.5 8.5Z" />
      </>
    ),
  },
];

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

          {/* Social media */}

          <div className={styles.socials}>
            {socials.map(({ name, href, icon }) => {
              const socialIcon = (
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
              );

              return href ? (
                <a
                  key={name}
                  href={href}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  {socialIcon}
                </a>
              ) : (
                <span
                  key={name}
                  className={styles.socialLink}
                  role="img"
                  aria-label={name}
                >
                  {socialIcon}
                </span>
              );
            })}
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
