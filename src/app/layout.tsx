
import type { Metadata } from 'next';

import '../../styles/globals.scss';

import { LangProvider } from '../../store/langSettingsContext';

export const metadata: Metadata = {
  title: 'Wedding Stories',
  description: 'Wedding photography',
};

export default function RootLayout({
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
