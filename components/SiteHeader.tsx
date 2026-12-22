'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Lock,
  Moon,
  Sun,
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from 'lucide-react';
import { useAtelier } from './AtelierProvider';
import { HEADER_MEDIA } from '@/lib/catalog';


export function SiteHeader() {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    bagCount,
    wishlist,
    setBagDrawerOpen,
    setWishlistDrawerOpen,
    setSearchModalOpen,
  } = useAtelier();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Colección', href: '/#collection', active: pathname === '/' },
    { label: 'Nocturne V', href: '/products/the-nocturne-v', active: pathname === '/products/the-nocturne-v' },
    { label: 'Serena', href: '/products/the-serena-alabaster', active: pathname === '/products/the-serena-alabaster' },
    { label: 'Discreción', href: '/discretion', active: pathname === '/discretion' },
    { label: 'Concierge', href: '/concierge', active: pathname === '/concierge' },
  ];

  return (
    <>
      {/* Top Discretion Strip (non-sticky so mobile sticky cap remains <= 10%) */}
      <aside
        aria-label="Aviso de discreción"
        className="w-full bg-surface-container-lowest dark:bg-surface-container-lowest border-b border-outline-variant/40 px-4 py-1.5 text-center flex items-center justify-center gap-2"
      >
        <Lock className="w-3.5 h-3.5 text-secondary dark:text-primary shrink-0" aria-hidden="true" />
        <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-on-surface-variant whitespace-nowrap truncate">
          Embalaje 100 % discreto y facturación imposible de rastrear garantizados
        </span>
      </aside>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-0 left-0 w-full z-40 h-16 lg:h-20 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 transition-colors duration-200">
        <div className="max-w-[1440px] mx-auto h-full px-5 md:px-10 lg:px-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="font-display text-xl lg:text-2xl tracking-[0.14em] text-primary hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
          >
            <Image
              src={HEADER_MEDIA.logo}
              alt="Nocturne Velvet Logo"
              width={204}
              priority
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center justify-center gap-7" aria-label="Navegación principal">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-[0.08em] font-display whitespace-nowrap shrink-0 transition-colors duration-200 border-b ${
                  item.active
                    ? 'text-primary border-secondary dark:border-primary pb-0.5'
                    : 'text-on-surface-variant border-transparent hover:text-primary hover:border-outline-variant pb-0.5'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: Utility Controls & Bag Action */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a edición clara' : 'Cambiar a edición oscura'}
              title={theme === 'dark' ? 'Edición clara' : 'Edición oscura'}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Buscar en el archivo"
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setWishlistDrawerOpen(true)}
              aria-label={`Lista de favoritos, ${wishlist.length} ${wishlist.length === 1 ? 'elemento' : 'elementos'}`}
              className="hidden sm:flex relative w-10 h-10 rounded-full items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-surface-container-high border border-outline-variant/60 text-[9px] font-semibold tabular-nums flex items-center justify-center text-on-surface">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagDrawerOpen(true)}
              aria-label={`Bolsa Santuario, ${bagCount} ${bagCount === 1 ? 'artículo' : 'artículos'}`}
              className="relative h-10 px-3 rounded-full flex items-center gap-2 text-on-surface hover:text-primary bg-surface-container-low border border-outline-variant/50 hover:border-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[17px] h-[17px]" />
              <span className="text-xs font-semibold tabular-nums" id="bag-count">
                {bagCount}
              </span>
            </button>

            <Link
              href="/concierge"
              aria-label="Concierge privado"
              className="hidden sm:flex w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant/50 items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/50 transition-colors shrink-0"
            >
              <User className="w-[17px] h-[17px]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface border-b border-outline-variant/40 px-6 py-5 shadow-lg">
            <nav className="flex flex-col gap-3" aria-label="Navegación móvil">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 font-display text-lg text-on-surface hover:text-primary border-b border-outline-variant/20"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 flex items-center gap-4">
                <Link
                  href="/bag"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-widest font-semibold text-secondary dark:text-primary"
                >
                  Bolsa Santuario ({bagCount})
                </Link>
                <span className="text-outline-variant">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setWishlistDrawerOpen(true);
                  }}
                  className="text-xs uppercase tracking-widest font-semibold text-on-surface-variant"
                >
                  Guardados ({wishlist.length})
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
