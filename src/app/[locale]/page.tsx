import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHomeStructuredData } from '@root/data/structuredData';

import Header from '@root/components/header/Header';
import Hero from '@root/components/hero/Hero';
import Portfolio from '@root/components/portfolio/Portfolio';
import Packages from '@root/components/packages/Packages';
import About from '@root/components/about/About';
import Booking from '@root/components/booking/Booking';
import Footer from '@root/components/footer/Footer';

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
    t.SEO.home,
    locale
  );
}

export default async function Home({
  params,
}: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const jsonLd = getHomeStructuredData(locale);

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd)
              .replace(/</g, '\\u003c'),
          }}
        />
      )}

      <Header />

      <main>
        <Hero />
        <Portfolio />
        <Packages />
        <About />
        <Booking />
      </main>

      <Footer />
    </>
  );
}