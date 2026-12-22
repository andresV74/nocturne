import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import './globals.css';
import { AtelierProvider } from '@/components/AtelierProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SanctuaryDrawers } from '@/components/SanctuaryDrawers';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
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
