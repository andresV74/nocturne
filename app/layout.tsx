import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { AtelierProvider } from '@/components/AtelierProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SanctuaryDrawers } from '@/components/SanctuaryDrawers';

const manrope = localFont({
  src: './fonts/manrope-latin.woff2',
  weight: '300 700',
  style: 'normal',
  variable: '--font-manrope',
  display: 'swap',
});

const playfair = localFont({
  src: [
    {
      path: './fonts/playfair-display-latin.woff2',
      weight: '400 600',
      style: 'normal',
    },
    {
      path: './fonts/playfair-display-italic-latin.woff2',
      weight: '400 600',
      style: 'italic',
    },
  ],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nocturne Velvet — Bienestar íntimo seleccionado y objetos escultóricos',
  description:
    'Un santuario elevado de dispositivos de bienestar escultóricos de grado médico, aceites botánicos tibios y objetos de diseño discretos creados para una sensualidad consciente.',
  openGraph: {
    title: 'Nocturne Velvet — Bienestar íntimo seleccionado y objetos escultóricos',
    description:
      'Un santuario elevado de dispositivos de bienestar escultóricos de grado médico, aceites botánicos tibios y objetos de diseño discretos creados para una sensualidad consciente.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nocturne Velvet — Bienestar íntimo seleccionado y objetos escultóricos',
    description:
      'Un santuario elevado de dispositivos de bienestar escultóricos de grado médico, aceites botánicos tibios y objetos de diseño discretos creados para una sensualidad consciente.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${manrope.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
        <AtelierProvider>
          <SiteHeader />
          <main className="flex-1 w-full">{children}</main>
          <SiteFooter />
          <SanctuaryDrawers />
        </AtelierProvider>
      </body>
    </html>
  );
}
