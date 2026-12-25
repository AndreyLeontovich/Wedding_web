'use client';

import { useLang } from '../../store/langSettingsContext';

import styles from './PriceList.module.scss';

const pdfFiles = {
  en: '/prices/Wedding_Stories_Prices_EN.pdf',
  ru: '/prices/Wedding_Stories_Prices_RU.pdf',
  es: '/prices/Wedding_Stories_Prices_ES.pdf',
  no: '/prices/Wedding_Stories_Prices_NO.pdf',
};

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ru', name: 'Русский' },
  { code: 'es', name: 'Español' },
  { code: 'no', name: 'Norsk' },
] as const;

export default function PriceList() {
  const { t, language, setLanguage } = useLang();

  return (
    <div className={styles.priceList}>

      <div className={styles.content}>

        <svg
          className={styles.icon}
          width="42"
          height="48"
          viewBox="0 0 42 48"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 1H26L37 12V47H5V1Z"
            stroke="currentColor"
          />

          <path
            d="M26 1V12H37"
            stroke="currentColor"
          />

          <path
            d="M12 21H30M12 28H30M12 35H25"
            stroke="currentColor"
          />
        </svg>

        <div className={styles.text}>

          <h3 className={styles.title}>
            {t.PriceList.title}
          </h3>

          <p className={styles.description}>
            {t.PriceList.description}
          </p>

        </div>
      </div>

      <div className={styles.actions}>

        {/* Language selection */}

        <div className={styles.languages}>

          {languages.map(({ code, name }) => (
            <button
              key={code}
              type="button"
              lang={code}
              className={`${styles.languageButton} ${
                language === code
                  ? styles.languageActive
                  : ''
              }`}
              onClick={() => setLanguage(code)}
              aria-pressed={language === code}
            >
              {name}
            </button>
          ))}

        </div>

        {/* Open PDF */}

        <a
          href={pdfFiles[language]}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          {t.PriceList.open}

          <span aria-hidden="true">↗</span>
        </a>

      </div>
    </div>
  );
}