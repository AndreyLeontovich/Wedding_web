import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Package from './Package';

import { packages } from '@root/data/packages';

import {
  isLocale,
  getPackageMetadata,
} from '@root/data/seo';

type PageProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

export function generateStaticParams() {
  return packages.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, id } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const selectedPackage = packages.find(
    (item) => item.id === id
  );

  if (!selectedPackage) {
    notFound();
  }

  return getPackageMetadata(
    locale,
    selectedPackage.id
  );
}

export default async function PackagePage({
  params,
}: PageProps) {
  const { locale, id } = await params;

  if (
    !isLocale(locale) ||
    !packages.some((item) => item.id === id)
  ) {
    notFound();
  }

  return <Package />;
}