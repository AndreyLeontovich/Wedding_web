'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import Header from '@root/components/header/Header';
import Footer from '@root/components/footer/Footer';

import { useLang } from '@root/store/langSettingsContext';
import { packages } from '@root/data/packages';

import styles from './Package.module.scss';



export default function PackagePage() {
  const { id } = useParams<{ id: string }>();
  const { t, language, localizeHref } = useLang();

  const selectedPackage = packages.find(
    (item) => item.id === id
  );

  if (!selectedPackage) {
    notFound();
  }

  const content = t.Packages.items[selectedPackage.id];
  const text = t.PackagePage;

  const imagePath = `/images/packages/${selectedPackage.id}`;

  const bookingLink = `/booking?package=${selectedPackage.id}`;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      language === 'no' ? 'nb-NO' : language,
      {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }
    ).format(price);

  return (
    <>
      <Header showNavigation={false} />

      <main className={styles.page}>

        {/* Hero */}

        <section className={styles.hero}>
          <Image
            src={selectedPackage.image}
            alt={content.title}
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />

          <div className={styles.heroOverlay} />

          <div className={styles.container}>
            <div className={styles.heroContent}>

              <Link
                href={localizeHref('/#services')}
                className={styles.backLink}
              >
                ← {text.back}
              </Link>

              <h1 className={styles.heroTitle}>
                {content.title}
              </h1>

              <p className={styles.subtitle}>
                {content.description}
              </p>

              <div className={styles.price}>
                {formatPrice(selectedPackage.price)}
              </div>

              <span className={styles.tax}>
                {text.taxIncluded}
              </span>

              <Link
                href={bookingLink}
                className={styles.button}
              >
                {t.Packages.selectPackage} →
              </Link>

            </div>
          </div>
        </section>

        {/* About */}

        <section className={styles.section}>
          <div className={styles.container}>

            <h2 className={styles.sectionTitle}>
              {text.about}
            </h2>

            <div className={styles.aboutGrid}>

              <div className={styles.aboutImage}>
                <Image
                  src={selectedPackage.aboutImage}
                  alt={content.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.aboutContent}>

                <h3 className={styles.smallTitle}>
                  {text.included}
                </h3>

                <ul className={styles.features}>

                  <li>
                    <span>✓</span>
                    {selectedPackage.hours} {text.hours}
                  </li>

                  <li>
                    <span>✓</span>
                    {selectedPackage.photographers}{' '}
                    {text.photographers}
                  </li>

                  <li>
                    <span>✓</span>
                    {selectedPackage.photos.min}–
                    {selectedPackage.photos.max}{' '}
                    {text.photos}
                  </li>

                  <li>
                    <span>✓</span>
                    {text.meetings}
                  </li>

                </ul>

                {selectedPackage.id === 'dreamWedding' && (
                  <p className={styles.note}>
                    {text.availability}
                  </p>
                )}

                <h3 className={styles.smallTitle}>
                  {text.delivery}
                </h3>

                <p className={styles.description}>
                  {text.deliveryDescription}
                </p>

              </div>
            </div>

          </div>
        </section>

        {/* Preparation */}

<section className={styles.section}>
  <div className={styles.container}>

    <h2 className={styles.sectionTitle}>
      {text.preparation}
    </h2>

    <p className={styles.description}>
      {text.preparationIncluded}
    </p>

    <div className={styles.meetingsGrid}>

      {text.meetingSteps.map((meeting, index) => (
        <article
          key={index}
          className={styles.meeting}
        >
          <div className={styles.meetingContent}>

            <span className={styles.duration}>

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />

                <path
                  d="M12 7V12L15 14"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>

              {text.meetingDuration}

            </span>

            <h3 className={styles.smallTitle}>
              {meeting.title}
            </h3>

            <p className={styles.description}>
              {meeting.description}
            </p>

          </div>
        </article>
      ))}

    </div>
  </div>
</section>

        {/* Additional time */}

        <section className={styles.section}>
          <div className={styles.container}>

            <h2 className={styles.sectionTitle}>
              {text.extraTime}
            </h2>

            <div className={styles.priceTable}>

              <div className={styles.priceRow}>
                <span>{text.halfHour}</span>

                <strong>
                  {formatPrice(
                    selectedPackage.extraTime.halfHour
                  )}
                </strong>
              </div>

              <div className={styles.priceRow}>
                <span>{text.oneHour}</span>

                <strong>
                  {formatPrice(
                    selectedPackage.extraTime.hour
                  )}
                </strong>
              </div>

            </div>

            <p className={styles.note}>
              {text.taxIncluded}
            </p>

            <p className={styles.description}>
              {text.extraExpenses}
            </p>

          </div>
        </section>

        {/* Portfolio */}

        {selectedPackage.gallery.length > 0 && (
          <section className={styles.section}>
            <div className={styles.container}>

              <h2 className={styles.sectionTitle}>
                {t.Portfolio.title}
              </h2>

              <div className={styles.gallery}>

                {selectedPackage.gallery.map((photo, index) => (
                  <div
                    key={`${photo}-${index}`}
                    className={styles.galleryItem}
                  >
                    <Image
                      src={`${imagePath}/${photo}`}
                      alt={`${content.title} — ${index + 1}`}
                      fill
                      sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      quality={85}
                      className={styles.image}
                    />
                  </div>
                ))}

              </div>
            </div>
          </section>
        )}

        {/* Booking */}

        <section className={styles.booking}>
          <div className={styles.container}>

            <div className={styles.bookingContent}>

              <h2 className={styles.sectionTitle}>
                {t.Booking.title}
              </h2>

              <Link
                href={bookingLink}
                className={styles.button}
              >
                {t.Navigation.booking} →
              </Link>

              <Link
                href={localizeHref('/#services')}
                className={styles.backLink}
              >
                ← {text.back}
              </Link>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}