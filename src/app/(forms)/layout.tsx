import type { Metadata } from 'next';

import '@root/styles/globals.scss';

import { LangProvider } from '@root/store/langSettingsContext';

export const metadata: Metadata = {
  title: 'Wedding Stories — Booking',

  description: 'Wedding photography inquiry',

  robots: {
    index: false,
    follow: true,
  },
};

export default function FormsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}