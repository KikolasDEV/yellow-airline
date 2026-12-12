import type { Metadata } from 'next';
import { Barlow_Condensed, Source_Sans_3 } from 'next/font/google';
import { AppProviders } from '@/components/providers/AppProviders';
import { AppShell } from '@/components/layout/AppShell';
import { env } from '@/lib/env';
import './globals.css';

const bodyFont = Source_Sans_3({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

const displayFont = Barlow_Condensed({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yellow Airline · Gold',
  description: 'Encuentra vuelos, elige tu asiento y consulta tus reservas con Yellow Airline.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <AppProviders demoMode={env.stripeMode() === 'test'}>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
