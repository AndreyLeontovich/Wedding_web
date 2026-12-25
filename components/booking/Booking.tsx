'use client';
import Link from 'next/link';
import styles from './Booking.module.scss';
import { useLang } from '../../store/langSettingsContext';

export default function Booking() {
    const { t } = useLang();
  return (
    <section id="booking" className={styles.booking}>
      <div className={styles.container}>

        <div className={styles.content}>
          <h2 className={styles.title}>
            {t.Booking.title}
          </h2>

          <p className={styles.description}>
            {t.Booking.description}
          </p>

          <Link
            href="/booking"
            className={styles.button}
          >
            {t.Navigation.booking}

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

      </div>
    </section>
  );
}
