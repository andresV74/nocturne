import React from 'react';
import Link from 'next/link';
import { Shield, CreditCard, BadgeCheck } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant border-t border-outline-variant/30">
      {/* Main 5-Column Directory */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Link href="/" className="font-display text-2xl text-primary tracking-widest font-normal">
                NOCTURNE
              </Link>
              <span className="text-outline text-xl font-light">/</span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-medium">
                VELVET
              </span>
            </div>
            <p className="text-[13px] leading-5 text-on-surface-variant max-w-sm">
              Un santuario de productos de bienestar creados para una sensualidad consciente.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface mb-4">
              Santuarios seleccionados
            </h2>
            <ul className="flex flex-col gap-2.5 text-[13px]">
              <li>
                <Link href="/products/the-nocturne-v" className="hover:text-primary transition-colors">
                  The Nocturne V
                </Link>
              </li>
              <li>
                <Link href="/products/the-serena-alabaster" className="hover:text-primary transition-colors">
                  The Serena Alabaster
                </Link>
              </li>
              <li>
                <Link href="/products/aura-wave" className="hover:text-primary transition-colors">
                  The Aura Wave
                </Link>
              </li>
              <li>
                <Link href="/products/nectar-botanica" className="hover:text-primary transition-colors">
                  Nectar Botanica
                </Link>
              </li>
              <li>
                <Link href="/products/evening-sanctuary-suite" className="hover:text-primary transition-colors">
                  Evening Sanctuary Suite
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface mb-4">
              Garantías y cuidados
            </h2>
            <ul className="flex flex-col gap-2.5 text-[13px]">
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Detalles del embalaje
                </Link>
              </li>
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Guía de facturación discreta
                </Link>
              </li>
              <li>
                <Link href="/products/the-serena-alabaster" className="hover:text-primary transition-colors">
                  Higiene y cuidados
                </Link>
              </li>
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Protección Santuario de 5 años
                </Link>
              </li>
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Protocolo de purga de datos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface mb-4">
              Concierge a medida
            </h2>
            <ul className="flex flex-col gap-2.5 text-[13px]">
              <li>
                <Link href="/concierge" className="hover:text-primary transition-colors">
                  Consulta privada
                </Link>
              </li>
              <li>
                <Link href="/bag" className="hover:text-primary transition-colors">
                  Bolsa Santuario y pago
                </Link>
              </li>
              <li>
                <Link href="/concierge" className="hover:text-primary transition-colors">
                  Consulta segura
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-primary transition-colors">
                  Gaceta editorial
                </Link>
              </li>
              <li>
                <a
                  href="mailto:concierge@elanatelier.com"
                  className="text-on-surface underline underline-offset-4 decoration-secondary/60 hover:text-primary transition-colors"
                >
                  concierge@elanatelier.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-7 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-outline font-semibold">
            <Link href="/discretion" className="hover:text-primary transition-colors">
              Privacidad y discreción
            </Link>
            <span className="text-outline-variant">·</span>
            <Link href="/discretion" className="hover:text-primary transition-colors">
              Términos del santuario
            </Link>
            <span className="text-outline-variant">·</span>
            <span>Confirmación de mayores de 21 años</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <Link
                href="/journal"
                aria-label="Instagram IG"
                className="w-8 h-8 rounded-full border border-outline-variant/60 bg-surface-container-low flex items-center justify-center text-[10px] font-semibold tracking-wider text-on-surface-variant hover:border-secondary hover:text-primary transition-colors"
              >
                IG
              </Link>
              <Link
                href="/journal"
                aria-label="TikTok TT"
                className="w-8 h-8 rounded-full border border-outline-variant/60 bg-surface-container-low flex items-center justify-center text-[10px] font-semibold tracking-wider text-on-surface-variant hover:border-secondary hover:text-primary transition-colors"
              >
                TT
              </Link>
              <Link
                href="/concierge"
                aria-label="Concierge directo WA"
                className="w-8 h-8 rounded-full border border-outline-variant/60 bg-surface-container-low flex items-center justify-center text-[10px] font-semibold tracking-wider text-on-surface-variant hover:border-secondary hover:text-primary transition-colors"
              >
                WA
              </Link>
            </div>
            <span className="text-[10px] uppercase tracking-[0.14em] text-outline font-semibold w-52">
              © 2025 Nocturne Velvet. TODOS LOS DERECHOS RESERVADOS.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
