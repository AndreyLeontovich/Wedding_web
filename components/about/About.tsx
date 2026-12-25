'use client';
import Image from 'next/image';
import styles from './About.module.scss';
import { useLang } from '../../store/langSettingsContext';

const features = [
  {
    key: 'photography',
    icon: (
      <>
        <path d="M3 7H7L9 4H15L17 7H21A1 1 0 0 1 22 8V20A1 1 0 0 1 21 21H3A1 1 0 0 1 2 20V8A1 1 0 0 1 3 7Z" />
        <circle cx="12" cy="14" r="4" />
        <path d="M18 10H19" />
      </>
    ),
  },
  {
    key: 'planning',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="17" rx="1" />
        <path d="M7 2V8M17 2V8M3 11H21" />
      </>
    ),
  },
  {
    key: 'coordination',
    icon: (
      <path d="M12 21L3.8 12.8C-2 7 6 0 12 7C18 0 26 7 20.2 12.8L12 21Z" />
    ),
  },
  {
    key: 'personalApproach',
    icon: (
      <>
        <path d="M3 22L20 5" />
        <path d="M7 18C2 8 13 3 22 2C21 12 17 21 7 18Z" />
        <path d="M11 14L10 8M15 10L20 10M7 18L15 17" />
      </>
    ),
  },
] as const;

export default function About() {
    const { t } = useLang();
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>

        {/* Photo */}

        <div className={styles.imageWrapper}>
          <Image
            src="/images/about/about123.jpg"
            alt={t.About.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 40vw"
            className={styles.image}
          />
        </div>

        {/* Heading and description */}

        <div className={styles.content}>
          <h2 className={styles.title}>
            {t.About.title}
          </h2>

          <p className={styles.description}>
            {t.About.description}
          </p>
        </div>

        {/* Features */}

        <ul className={styles.features}>
          {features.map(({ key, icon }) => (
            <li
              key={key}
              className={styles.feature}
            >
              <svg
                className={styles.icon}
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icon}
              </svg>

              <span className={styles.featureTitle}>
                {t.About.features[key]}
              </span>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
