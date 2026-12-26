import type { Metadata } from 'next';
import type { PackageId } from './packages';

import en from '../languages/en.json';
import ru from '../languages/ru.json';
import es from '../languages/es.json';
import no from '../languages/no.json';

// Website

export const siteName = 'Wedding Stories';

// Service area

export const serviceArea = {
    country: 'Spain',
  
    base: 'Torrevieja',
  
    regions: [
      'Costa Blanca',
      'Costa Cálida',
      'Región de Murcia',
    ],
  
    cities: [
      'Torrevieja',
      'Orihuela',
      'Guardamar del Segura',
      'Santa Pola',
      'Elche',
      'Alicante',
      'Villajoyosa',
      'Benidorm',
      'Altea',
      'Calpe',
      'Jávea',
      'Dénia',
      'Murcia',
      'Cartagena',
      'Lorca',
      'San Javier',
      'San Pedro del Pinatar',
      'Los Alcázares',
      'Mazarrón',
      'Águilas',
    ],
  } as const;

// Languages

export const locales = [
  'en',
  'ru',
  'es',
  'no',
] as const;

export type Locale = typeof locales[number];

export const defaultLocale: Locale = 'en';

const dictionaries = { en, ru, es, no };

// Locale validation

export function isLocale(
  locale: string
): locale is Locale {
  return locales.some((item) => item === locale);
}

// Translations

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

// Website URL

export function getSiteUrl(): string | undefined {
  const value = process.env.SITE_URL?.trim();

  if (!value) return undefined;

  const url = new URL(value);

  if (
    url.protocol !== 'https:' &&
    url.protocol !== 'http:'
  ) {
    throw new Error('Invalid SITE_URL');
  }

  return url.origin;
}

// Localized URLs

export function getLocalizedUrl(
  locale: Locale,
  path = ''
): string | undefined {
  const siteUrl = getSiteUrl();

  if (!siteUrl) return undefined;

  const normalizedPath = path
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');

  return normalizedPath
    ? `${siteUrl}/${locale}/${normalizedPath}`
    : `${siteUrl}/${locale}`;
}

// Canonical and Hreflang

export function getAlternates(
  locale: Locale,
  path = ''
): Metadata['alternates'] {
  const canonical = getLocalizedUrl(locale, path);

  if (!canonical) return undefined;

  const languages: Record<string, string> = {};

  for (const language of locales) {
    const url = getLocalizedUrl(language, path);

    if (url) {
      languages[language] = url;
    }
  }

  const defaultUrl = getLocalizedUrl(
    defaultLocale,
    path
  );

  if (defaultUrl) {
    languages['x-default'] = defaultUrl;
  }

  return {
    canonical,
    languages,
  };
}

// Metadata

type SeoContent = {
  title: string;
  description: string;
};

const openGraphLocales: Record<Locale, string> = {
    en: 'en_GB',
    ru: 'ru_RU',
    es: 'es_ES',
    no: 'nb_NO',
  };

  export function createSeoMetadata(
    { title, description }: SeoContent,
    locale: Locale,
    path = ''
  ): Metadata {
    const siteUrl = getSiteUrl();
  
    const pageUrl = getLocalizedUrl(locale, path);
  
    const fullTitle = `${title} | ${siteName}`;
  
    const image = siteUrl
      ? `${siteUrl}/images/seo/wedding-stories.jpg`
      : undefined;
  
    return {
      title: fullTitle,
  
      description,
  
      alternates: getAlternates(locale, path),
  
      openGraph: {
        type: 'website',
  
        siteName,
  
        title: fullTitle,
  
        description,
  
        url: pageUrl,
  
        locale: openGraphLocales[locale],
  
        alternateLocale: locales
          .filter((item) => item !== locale)
          .map((item) => openGraphLocales[item]),
  
        images: image
          ? [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: siteName,
              },
            ]
          : undefined,
      },
  
      twitter: {
        card: 'summary_large_image',
  
        title: fullTitle,
  
        description,
  
        images: image ? [image] : undefined,
      },
    };
  }

// Package metadata

export function getPackageMetadata(
  locale: Locale,
  id: PackageId
): Metadata {
  const t = getDictionary(locale);

  return createSeoMetadata(
    t.SEO.packages[id],
    locale,
    `/packages/${id}`
  );
}