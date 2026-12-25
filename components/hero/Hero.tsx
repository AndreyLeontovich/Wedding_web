'use client';

import { useLang } from '../../store/langSettingsContext';
import styles from './Hero.module.scss';

export default function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>

          <p className={styles.subtitle}>
            {t.Hero.subtitle}
          </p>

          <h1 className={styles.title}>
            {t.Hero.title}
            <br />
            {t.Hero.titleSecond}
          </h1>

          <p className={styles.description}>
            {t.Hero.description}
          </p>

          <a
            href="#services"
            className={styles.button}
          >
            {t.Hero.primaryAction}

            <svg
              width="24"
              height="12"
              viewBox="0 0 24 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 6H22M17 1L22 6L17 11"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </a>

        </div>
      </div>
    </section>
  );
}
