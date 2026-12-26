import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Portfolio from './Portfolio';

import {
  isLocale,
  getDictionary,
  createSeoMetadata,
} from '@root/data/seo';

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = getDictionary(locale);

  return createSeoMetadata(
    t.SEO.portfolio,
    locale,
    '/portfolio'
  );
}

export default function PortfolioPage() {
  return <Portfolio />;
}