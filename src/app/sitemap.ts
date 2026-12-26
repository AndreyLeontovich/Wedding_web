import type { MetadataRoute } from 'next';

import { packages } from '@root/data/packages';

import {
  locales,
  getLocalizedUrl,
} from '@root/data/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/portfolio',

    ...packages.map((item) => item.href),
  ];

  const pages: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of paths) {
      const url = getLocalizedUrl(locale, path);

      if (!url) continue;

      pages.push({
        url,
      });
    }
  }

  return pages;
}