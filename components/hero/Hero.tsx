'use client';

import { useLang } from '../../store/langSettingsContext';
import styles from './Hero.module.scss';
import { socials } from '../../data/socials';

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

        </div>
      </div>
    </section>
  );
}
