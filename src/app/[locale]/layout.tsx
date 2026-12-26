import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import '@root/styles/globals.scss';

import { LangProvider } from '@root/store/langSettingsContext';

export const metadata: Metadata = {
  title: 'Wedding Stories',
  description: 'Professional wedding photography',
};

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ru' },
    { locale: 'es' },
    { locale: 'no' },
  ];
}

type LayoutProps = {
  children: React.ReactNode;

  params: Promise<{
    locale: string;
  }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps) {
  const { locale } = await params;

  if (
    locale !== 'en' &&
    locale !== 'ru' &&
    locale !== 'es' &&
    locale !== 'no'
  ) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <LangProvider locale={locale}>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}