
'use client';
import {
  useState,
  useRef,
  Suspense,
  type FormEvent,
} from 'react';
import { packages } from '@root/data/packages';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import {
  BookingProvider,
  useBooking,
  packageIds,
  type BookingData,
} from '@root/store/bookingContext';

import { useLang } from '@root/store/langSettingsContext';

import styles from './Booking.module.scss';

const images = [
  '/images/bookingImages/experience.jpg',
  '/images/bookingImages/photoshoot.webp',
  '/images/bookingImages/location.jpg',
  '/images/bookingImages/vision.png',
  '/images/bookingImages/about-you.webp',
  '/images/bookingImages/contact.png',
];

const BOOKING_API_READY = true;

function BookingForm() {
  const { booking, updateField } = useBooking();
  const selectedPackage = packages.find(
    (item) => item.id === booking.package
  );
  const { t, language, setLanguage, localizeHref } = useLang();

  const [step, setStep] = useState(0);
  const [isReview, setIsReview] = useState(false);

  const [consent, setConsent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');
  const [contactWebsite, setContactWebsite] = useState('');

const submittingRef = useRef(false);

  const w = t.Booking.wizard;
  const duration = selectedPackage
  ? String(selectedPackage.hours)
  : booking.duration;

const formatPrice = (price: number) =>
  new Intl.NumberFormat(
    language === 'no' ? 'nb-NO' : language,
    {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }
  ).format(price);


// Honeypot anti-spam protection

const honeypotField = (
  <div
    className={styles.honeypot}
    aria-hidden="true"
  >
    <label>
      Website

      <input
        type="text"
        name="contactWebsite"
        value={contactWebsite}
        onChange={(e) =>
          setContactWebsite(e.target.value)
        }
        autoComplete="off"
        tabIndex={-1}
      />
    </label>
  </div>
);

  const nextStep = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (step < images.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setIsReview(true);
    }
  };

 
const prevStep = () => {
  setStep((prev) => Math.max(0, prev - 1));
};

// Edit booking step

const editStep = (index: number) => {
  setStep(index);
  setIsReview(false);
  setConsent(false);
  setError('');
};

// Submit booking

const submitBooking = async () => {
  if (
    !BOOKING_API_READY ||
    !consent ||
    isSending ||
    isSent ||
    submittingRef.current
  ) {
    return;
  }

  submittingRef.current = true;

  setIsSending(true);
  setError('');

  try {
    const response = await fetch('/api/booking', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        booking: {
          ...booking,
          duration,
        },

        language,
        consent,
        contactWebsite,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error('Booking failed');
    }

    setIsSent(true);

  } catch {
    setError(w.sendError);

  } finally {
    submittingRef.current = false;
    setIsSending(false);
  }
};

const contactType = (method: string) => {

    if (method === 'email') return 'email';

    if (method === 'phone' || method === 'whatsapp') {
      return 'tel';
    }

    return 'text';
  };

  const getPackageName = () =>
  selectedPackage
    ? t.Packages.items[selectedPackage.id].title
    : w.helpChoose;

  const getLabel = (
    options: Record<string, string>,
    value: string
  ) => options[value] || value;

  // Reusable text input

  const field = (
    name: Exclude<keyof BookingData, 'package'>,
    label: string,
    type = 'text',
    required = false,
    placeholder = ''
  ) => (
    <label className={styles.field}>
      <span>{label}{required ? ' *' : ''}</span>

      <input
        type={type}
        value={booking[name]}
        required={required}
        placeholder={placeholder}
        onChange={(e) =>
          updateField(name, e.target.value)
        }
        onClick={(e) => {
          if (type === 'date' || type === 'time') {
            try {
              e.currentTarget.showPicker?.();
            } catch {
              // Стандартное поведение браузера
            }
          }
        }}
      />
    </label>
  );

  return (
    <main className={styles.page} lang={language}>
      <div className={styles.wrapper}>

        {/* Header */}

        <div className={styles.header}>
          <Link href={localizeHref('/')} className={styles.homeLink}>
            <span aria-hidden="true">←</span>
            <span>{t.Navigation.home}</span>
          </Link>

          <Link href={localizeHref('/')} className={styles.logo}>
            WEDDING STORIES
          </Link>

          <div className={styles.languageWrapper}>
            <select
              className={styles.languageSelect}
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value as typeof language)
              }
              aria-label="Select language"
            >
              <option value="en">EN</option>
              <option value="ru">RU</option>
              <option value="es">ES</option>
              <option value="no">NO</option>
            </select>
          </div>
        </div>

        {/* Image */}

        {!isSent && (
          <div className={styles.imageWrapper}>
            <Image
              key={step}
              src={images[step]}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 720px"
              className={styles.image}
            />
          </div>
        )}

          {isSent ? (

          <div className={styles.successScreen}>

            <div
              className={styles.successIcon}
              aria-hidden="true"
            >
              <span />
            </div>

            <h1 className={styles.title}>
              {w.successTitle}
            </h1>

            <p className={styles.description}>
              {w.successDescription}
            </p>

            <Link
              href={localizeHref('/')}
              className={`${styles.nextButton} ${styles.returnButton}`}
            >
              {w.returnHome}
            </Link>

          </div>

          ) : isReview ? (

          /* Review */

          <div className={styles.review}>
            <h1 className={styles.title}>
              {w.reviewTitle}
            </h1>

            <div className={styles.summary}>
              <p>
                {t.Packages.subtitle}:
                {' '}{getPackageName()}
              </p>

              <p>
                {w.photographyType}:
                {' '}{getLabel(w.formats, booking.photographyType)}
              </p>

              <p>
                {w.duration}:
                {' '}{getLabel(w.durations, duration)}
              </p>

              {booking.weddingDate && (
                <p>{w.weddingDate}: {booking.weddingDate}</p>
              )}

              <p>{w.city}: {booking.city}</p>

              {booking.location && (
                <p>{w.location}: {booking.location}</p>
              )}

              {booking.wishes && (
                <p>{w.wishes}: {booking.wishes}</p>
              )}

              <p>{w.name}: {booking.name}</p>

              <p>
                {getLabel(w.methods, booking.contactMethod)}:
                {' '}{booking.contactValue}
              </p>

              {booking.preferredDate && (
                <p>{w.preferredDate}: {booking.preferredDate}</p>
              )}

              {booking.preferredTime && (
                <p>{w.preferredTime}: {booking.preferredTime}</p>
              )}

              {booking.timezone && (
                <p>{w.timezone}: {booking.timezone}</p>
              )}

              {booking.alternativeMethod && (
                <p>
                  {getLabel(w.methods, booking.alternativeMethod)}:
                  {' '}{booking.alternativeContact}
                </p>
              )}
            </div>

            <p className={styles.description}>
  {w.reviewNotice}
</p>
{honeypotField}
<label className={styles.consent}>
  <input
    type="checkbox"
    checked={consent}
    disabled={isSending}
    onChange={(e) => setConsent(e.target.checked)}
  />

  <span>{w.consent}</span>
</label>
<a
  href={`/legal/${language}/privacy-policy.pdf`}
  target="_blank"
  rel="noopener noreferrer"
  className={styles.privacyLink}
>
  {t.Footer.legal.privacy}
</a>

{error && (
  <p className={styles.error} role="alert">
    {error}
  </p>
)}

<div className={styles.actions}>
  <button
    type="button"
    className={styles.backButton}
    disabled={isSending}
    onClick={() => editStep(5)}
  >
    ← {t.Common.back}
  </button>

  <button
    type="button"
    className={styles.nextButton}
    onClick={submitBooking}
    disabled={!consent || isSending || !BOOKING_API_READY}
  >
    {isSending ? w.sending : w.submit}
  </button>
</div>
          </div>

        ) : (

          <form
            className={styles.form}
            onSubmit={nextStep}
          >
            {honeypotField}
            {/* Progress */}

            <div className={styles.progress}>
              <div className={styles.progressHeader}>
                <span>WEDDING INQUIRY</span>

                <span>
                  {String(step + 1).padStart(2, '0')}
                  {' / 06'}
                </span>
              </div>

              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-label={w.progress}
                aria-valuemin={0}
                aria-valuemax={6}
                aria-valuenow={step + 1}
              >
                {images.map((image, index) => (
                  <span
                    key={image}
                    className={`${styles.progressItem} ${
                      index <= step
                        ? styles.progressActive
                        : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Step content */}

            <div key={step} className={styles.content}>

              <div className={styles.heading}>
                <h1 className={styles.title}>
                  {w.titles[step]}
                </h1>

                <p className={styles.description}>
                  {w.descriptions[step]}
                </p>
              </div>

              {/* Step 1 — Package */}

              {step === 0 && (
                <div className={styles.packages}>
                  {packages.map((item) => {
                    const id = item.id;
                    const content = t.Packages.items[id];

                    return (
                      <button
                        key={id}
                        type="button"
                        className={`${styles.package} ${
                          booking.package === id
                            ? styles.packageActive
                            : ''
                        }`}
                        aria-pressed={booking.package === id}
                        onClick={() =>
                          updateField('package', id)
                        }
                      >
                        <span className={styles.radio} />

                        <span className={styles.packageInfo}>
                          <span className={styles.packageTitle}>
                            {content.title}
                          </span>

                          <span className={styles.packageDescription}>
                            {content.description}
                          </span>
                        </span>

                        <span className={styles.price}>
                          {formatPrice(item.price)}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    className={`${styles.package} ${
                      booking.package === 'undecided'
                        ? styles.packageActive
                        : ''
                    }`}
                    aria-pressed={
                      booking.package === 'undecided'
                    }
                    onClick={() => {
                      if (booking.package !== 'undecided') {
                        updateField('package', 'undecided');
                        updateField('duration', '');
                      }
                    }}
                  >
                    <span className={styles.radio} />

                    <span className={styles.packageTitle}>
                      {w.helpChoose}
                    </span>
                  </button>
                </div>
              )}

              {/* Step 2 — Photoshoot */}

{step === 1 && (
  <div className={styles.fields}>

    <label className={styles.field}>
      <span>{w.photographyType} *</span>

      <select
        required
        value={booking.photographyType}
        onChange={(e) =>
          updateField(
            'photographyType',
            e.target.value
          )
        }
      >
        <option value="">
          {w.choose}
        </option>

        {Object.entries(w.formats).map(
          ([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          )
        )}
      </select>
    </label>

    {/* Duration — only without selected package */}

    {!selectedPackage && (
      <label className={styles.field}>
        <span>{w.duration} *</span>

        <select
          required
          value={booking.duration}
          onChange={(e) =>
            updateField('duration', e.target.value)
          }
        >
          <option value="">
            {w.choose}
          </option>

          {Object.entries(w.durations).map(
            ([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            )
          )}
        </select>
      </label>
    )}

  </div>
)}

              {/* Step 3 — Date & location */}

              {step === 2 && (
                <div className={styles.fields}>
                  {field(
                    'weddingDate',
                    w.weddingDate,
                    'date'
                  )}

                  {field('city', w.city, 'text', true)}

                  {field('location', w.location)}
                </div>
              )}

              {/* Step 4 — Wishes */}

              {step === 3 && (
                <label className={styles.field}>
                  <span>{w.wishes}</span>

                  <textarea
                    rows={5}
                    value={booking.wishes}
                    placeholder={w.wishesPlaceholder}
                    onChange={(e) =>
                      updateField('wishes', e.target.value)
                    }
                  />

                  <small>{w.optional}</small>
                </label>
              )}

              {/* Step 5 — Personal details */}

              {step === 4 && (
                <div className={styles.fields}>

                  {field('name', w.name, 'text', true)}

                  <label className={styles.field}>
                    <span>{w.contactMethod}</span>

                    <select
                      value={booking.contactMethod}
                      onChange={(e) => {
                        const method = e.target.value;

                        updateField('contactMethod', method);
                        updateField('contactValue', '');

                        if (
                          booking.alternativeMethod === method
                        ) {
                          updateField('alternativeMethod', '');
                          updateField('alternativeContact', '');
                        }
                      }}
                    >
                      {Object.entries(w.methods).map(
                        ([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        )
                      )}
                    </select>
                  </label>

                  {field(
                    'contactValue',
                    w.contactValue,
                    contactType(booking.contactMethod),
                    true,
                    booking.contactMethod === 'telegram'
                      ? '@username'
                      : ''
                  )}
                </div>
              )}

              {/* Step 6 — Contact preferences */}

              {step === 5 && (
                <div className={styles.fields}>
                  <div className={styles.fieldRow}>
                    {field(
                      'preferredDate',
                      w.preferredDate,
                      'date'
                    )}

                    {field(
                      'preferredTime',
                      w.preferredTime,
                      'time'
                    )}
                  </div>

                  {field(
                    'timezone',
                    w.timezone,
                    'text',
                    Boolean(booking.preferredTime),
                    'Madrid / UTC+1'
                  )}

                  <label className={styles.field}>
                    <span>{w.alternativeMethod}</span>

                    <select
                      value={booking.alternativeMethod}
                      onChange={(e) => {
                        updateField(
                          'alternativeMethod',
                          e.target.value
                        );

                        updateField('alternativeContact', '');
                      }}
                    >
                      <option value="">{w.none}</option>

                      {Object.entries(w.methods)
                        .filter(
                          ([value]) =>
                            value !== booking.contactMethod
                        )
                        .map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                    </select>
                  </label>

                  {booking.alternativeMethod &&
                    field(
                      'alternativeContact',
                      w.alternativeContact,
                      contactType(booking.alternativeMethod),
                      true
                    )}
                </div>
              )}

            </div>

            {/* Navigation */}

            <div className={styles.actions}>
              {step > 0 && (
                <button
                  type="button"
                  className={styles.backButton}
                  onClick={prevStep}
                >
                  ← {t.Common.back}
                </button>
              )}

              <button
                type="submit"
                className={styles.nextButton}
                disabled={step === 0 && !booking.package}
              >
                {step === images.length - 1
                  ? w.review
                  : t.Common.next}

                <span aria-hidden="true">→</span>
              </button>
            </div>

          </form>
        )}
      </div>
    </main>
  );
}

function BookingContent() {
  const searchParams = useSearchParams();

  const requestedPackage = searchParams.get('package');

  const selectedPackage =
    packageIds.find(
      (id) => id === requestedPackage
    ) || '';

  return (
    <BookingProvider
      key={selectedPackage}
      initialPackage={selectedPackage}
    >
      <BookingForm />
    </BookingProvider>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className={styles.page} />}>
      <BookingContent />
    </Suspense>
  );
}
