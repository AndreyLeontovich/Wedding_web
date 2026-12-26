'use client';

import Link from 'next/link';
import Image from 'next/image';
import PriceList from '../priceList/PriceList';
import styles from './Packages.module.scss';

import { useLang } from '../../store/langSettingsContext';
import { packages } from '../../data/packages';

export default function Packages() {
  const { t, language, localizeHref } = useLang();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      language === 'no' ? 'nb-NO' : language,
      {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }
    ).format(price);

  return (
    <section id="services" className={styles.packages}>
      <div className={styles.container}>

        {/* Section heading */}

        <div className={styles.heading}>
          <p className={styles.subtitle}>
            {t.Packages.subtitle}
          </p>

          <h2 className={styles.title}>
            {t.Packages.title}
          </h2>

          <p className={styles.description}>
            {t.Packages.description}
          </p>
        </div>

        {/* Package cards */}

        <div className={styles.grid}>

          {packages.map((item) => {
            const content = t.Packages.items[item.id];

            const popular = item.id === 'loveStory';

            return (
              <article
                key={item.id}
                className={`${styles.card} ${
                  popular ? styles.cardPopular : ''
                }`}
              >

                {/* Background image */}

                <div className={styles.imageWrapper}>
                  <Image
                    src={item.image}
                    alt={content.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className={styles.image}
                  />
                </div>

                {/* Popular label */}

                {popular && (
                  <span className={styles.popular}>
                    {t.Packages.popular}
                  </span>
                )}

                {/* Card content */}

                <div className={styles.content}>

                  <h3 className={styles.cardTitle}>
                    {content.title}
                  </h3>

                  <p className={styles.cardDescription}>
                    {content.description}
                  </p>

                  <div className={styles.price}>

                    <span className={styles.priceFrom}>
                      {t.Packages.from}
                    </span>

                    <span className={styles.priceValue}>
                      {formatPrice(item.price)}
                    </span>

                  </div>

                  <Link
                    href={localizeHref(item.href)}
                    className={styles.button}
                  >
                    {t.Packages.selectPackage}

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
                  </Link>

                </div>
              </article>
            );
          })}

        </div>
        <PriceList />
      </div>
    </section>
  );
}