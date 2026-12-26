'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import Header from '@root/components/header/Header';
import Footer from '@root/components/footer/Footer';

import { useLang } from '@root/store/langSettingsContext';
import { portfolioPhotos } from '@root/data/portfolio';

import styles from './Portfolio.module.scss';

export default function PortfolioPage() {
  const { t, localizeHref } = useLang();

  const [activePhoto, setActivePhoto] =
    useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const selectedPhoto =
    activePhoto !== null
      ? portfolioPhotos[activePhoto]
      : null;

  // Open photo

  const openPhoto = (index: number) => {
    setActivePhoto(index);
    dialogRef.current?.showModal();
  };

  // Close photo

  const closePhoto = () => {
    dialogRef.current?.close();
  };

  // Previous photo

  const previousPhoto = () => {
    setActivePhoto((prev) =>
      prev !== null
        ? Math.max(0, prev - 1)
        : null
    );
  };

  // Next photo

  const nextPhoto = () => {
    setActivePhoto((prev) =>
      prev !== null
        ? Math.min(portfolioPhotos.length - 1, prev + 1)
        : null
    );
  };

  return (
    <>
      <Header showNavigation={false} />

      <main className={styles.page}>
        <div className={styles.container}>

          {/* Back link */}

          <Link href={localizeHref('/')} className={styles.backLink}>
            ← {t.Navigation.home}
          </Link>

          {/* Heading */}

          <div className={styles.heading}>
            <h1 className={styles.title}>
              {t.Portfolio.pageTitle}
            </h1>

            <p className={styles.description}>
              {t.Portfolio.description}
            </p>

            <p className={styles.description}>
              {t.Portfolio.descriptionSecond}
            </p>
          </div>

          {/* Gallery */}

          {portfolioPhotos.length > 0 ? (
            <div className={styles.gallery}>

              {portfolioPhotos.map((photo, index) => (
                <button
                  key={photo}
                  type="button"
                  className={styles.photo}
                  onClick={() => openPhoto(index)}
                  aria-label={`${t.Portfolio.goToImage} ${index + 1}`}
                >
                  <Image
                    src={photo}
                    alt={`${t.Portfolio.pageTitle} — ${index + 1}`}
                    fill
                    sizes="(max-width: 600px) 110vw, (max-width: 1024px) 75vw, 60vw"
                    className={styles.image}
                    />
                </button>
              ))}

            </div>
          ) : (
            <p className={styles.empty}>
              {t.Portfolio.empty}
            </p>
          )}

          {/* Booking */}

          <section className={styles.booking}>
            <h2 className={styles.bookingTitle}>
              {t.Booking.title}
            </h2>

            <Link
              href="/booking"
              className={styles.bookingButton}
            >
              {t.Navigation.booking}
            </Link>
          </section>

        </div>
      </main>

      {/* Fullscreen viewer */}

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={t.Portfolio.pageTitle}
        onClose={() => setActivePhoto(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closePhoto();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            previousPhoto();
          }

          if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextPhoto();
          }
        }}
      >

        <div className={styles.lightboxHeader}>

          <span
            className={styles.counter}
            aria-live="polite"
          >
            {activePhoto !== null ? activePhoto + 1 : 0}
            {' / '}
            {portfolioPhotos.length}
          </span>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closePhoto}
            aria-label={t.Common.close}
          >
            ×
          </button>

        </div>

        <div className={styles.lightboxContent}>

          <button
            type="button"
            className={`${styles.arrow} ${styles.previous}`}
            onClick={previousPhoto}
            disabled={activePhoto === null || activePhoto === 0}
            aria-label={t.Portfolio.previousImage}
          >
            ←
          </button>

          {selectedPhoto && (
            <div className={styles.fullImageWrapper}>
              <Image
                src={selectedPhoto}
                alt={`${t.Portfolio.pageTitle} — ${(activePhoto ?? 0) + 1}`}
                fill
                sizes="90vw"
                className={styles.fullImage}
              />
            </div>
          )}

          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={nextPhoto}
            disabled={
              activePhoto === null ||
              activePhoto >= portfolioPhotos.length - 1
            }
            aria-label={t.Portfolio.nextImage}
          >
            →
          </button>

        </div>

      </dialog>

      <Footer />
    </>
  );
}