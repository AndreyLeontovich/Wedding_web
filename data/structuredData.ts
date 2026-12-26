import { packages } from './packages';

import {
  siteName,
  serviceArea,
  locales,
  getSiteUrl,
  getLocalizedUrl,
  getDictionary,
  type Locale,
} from './seo';

export function getHomeStructuredData(
  locale: Locale
) {
  const siteUrl = getSiteUrl();

  if (!siteUrl) return null;

  const t = getDictionary(locale);

  const organizationId =
    `${siteUrl}/#organization`;

    const areas = [
        ...serviceArea.regions.map((region) => ({
          '@type': 'Place',
          name: region,
          containedInPlace: {
            '@type': 'Country',
            name: serviceArea.country,
          },
        })),
      
        ...serviceArea.cities.map((city) => ({
          '@type': 'City',
          name: city,
          containedInPlace: {
            '@type': 'Country',
            name: serviceArea.country,
          },
        })),
      ];

  return {
    '@context': 'https://schema.org',

    '@graph': [
      {
        '@type': 'Organization',

        '@id': organizationId,

        name: siteName,

        url: siteUrl,

        description: t.SEO.home.description,

        areaServed: areas,

        knowsLanguage: [...locales],
      },

      {
        '@type': 'WebSite',

        '@id': `${siteUrl}/#website`,

        name: siteName,

        url: siteUrl,

        inLanguage: [...locales],

        publisher: {
          '@id': organizationId,
        },
      },

      ...packages.map((item) => ({
        '@type': 'Service',

        '@id': `${siteUrl}/#package-${item.id}`,

        name: t.Packages.items[item.id].title,

        description:
          t.SEO.packages[item.id].description,

        url: getLocalizedUrl(
          locale,
          item.href
        ),

        provider: {
          '@id': organizationId,
        },

        areaServed: areas,
      })),
    ],
  };
}