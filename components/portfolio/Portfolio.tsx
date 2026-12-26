
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';



import styles from './Portfolio.module.scss';
import { useLang } from '../../store/langSettingsContext';



const images = [
  '/images/portfolioImages/wedding-1.jpg',
  '/images/portfolioImages/wedding-22.webp',
  '/images/portfolioImages/wedding-11.jpg',
  '/images/portfolioImages/wedding-44.webp',
];

export default function Portfolio() {
  const { t, localizeHref } = useLang();

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)');
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
  
    let timer: ReturnType<typeof setTimeout>;
  
    const startTimer = () => {
      clearTimeout(timer);
  
      if (mobile.matches && !reducedMotion.matches) {
        timer = setTimeout(() => {
          setActiveIndex((prev) => (prev + 1) % images.length);
        }, 5000);
      }
    };
  
    startTimer();
  
    mobile.addEventListener('change', startTimer);
    reducedMotion.addEventListener('change', startTimer);
  
    return () => {
      clearTimeout(timer);
  
      mobile.removeEventListener('change', startTimer);
      reducedMotion.removeEventListener('change', startTimer);
    };
  }, [activeIndex]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  return (
    <section id="portfolio" className={styles.portfolio}>
      
      <div className={styles.container}>

        {/* Section heading */}
        
        <div className={styles.heading}>
          <h2 className={styles.title}>
            {t.Portfolio.title}
          </h2>

          <p className={styles.description}>
            {t.Portfolio.description}
            <br />
            {t.Portfolio.descriptionSecond}
          </p>

          <Link
            href={localizeHref('/portfolio')}
            className={styles.link}
          >
            {t.Portfolio.viewAll}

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

        {/* Gallery */}

        <div className={styles.gallery}>
          <div className={styles.viewport}>
            <div
              className={styles.track}
              style={{
                '--slide-offset': `-${activeIndex * 100}%`,
              } as React.CSSProperties}
            >
              {images.map((src, index) => (
                <div
                  key={src}
                  className={styles.imageWrapper}
                >
                  <Image
                    src={src}
                    alt={t.Portfolio.imageAlt[index]}
                    fill
                    sizes="(max-width: 767px) 100vw, 25vw"
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile arrows */}

          <button
            type="button"
            className={`${styles.arrow} ${styles.prev}`}
            onClick={prevSlide}
            aria-label={t.Portfolio.previousImage}
          >
            <svg
              width="12"
              height="20"
              viewBox="0 0 12 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 2L2 10L10 18"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>

          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={nextSlide}
            aria-label={t.Portfolio.nextImage}
          >
            <svg
              width="12"
              height="20"
              viewBox="0 0 12 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2L10 10L2 18"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>

        {/* Mobile pagination */}

        <div className={styles.pagination}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`${styles.dot} ${
                activeIndex === index ? styles.dotActive : ''
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`${t.Portfolio.goToImage} ${index + 1}`}
              aria-current={
                activeIndex === index ? 'true' : undefined
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
}
