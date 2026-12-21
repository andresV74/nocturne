import React from 'react';
import Link from 'next/link';
import { Shield, CreditCard, BadgeCheck } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant border-t border-outline-variant/30">
      {/* 3-Column Trust Strip */}
      <div className="w-full bg-surface-container-low/80 border-b border-outline-variant/30 py-7 px-5 md:px-10 lg:px-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-surface-container-lowest border border-outline-variant/40 rounded-full shrink-0">
              <Shield className="w-5 h-5 text-secondary dark:text-primary" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface mb-1">
                Plain Outer Parcel
              </h4>
              <p className="text-[13px] leading-5 text-on-surface-variant">
                Unmarked recyclable luxury packaging with neutral, anonymous sender identifiers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-surface-container-lowest border border-outline-variant/40 rounded-full shrink-0">
              <CreditCard className="w-5 h-5 text-secondary dark:text-primary" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface mb-1">
                Discreet Billing
              </h4>
              <p className="text-[13px] leading-5 text-on-surface-variant">
                Ledger reflects discreetly as EL-STUDIO SERVICES without product taxonomy.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-surface-container-lowest border border-outline-variant/40 rounded-full shrink-0">
              <BadgeCheck className="w-5 h-5 text-secondary dark:text-primary" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface mb-1">
                Medical Grade Silicone
              </h4>
              <p className="text-[13px] leading-5 text-on-surface-variant">
                Body-safe, dermatologically validated materials engineered for human skin harmony.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main 5-Column Directory */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Link href="/" className="font-display text-2xl text-primary tracking-widest font-normal">
                ÉLAN
              </Link>
              <span className="text-outline text-xl font-light">/</span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-medium">
                Atelier
              </span>
            </div>
            <p className="text-[13px] leading-5 text-on-surface-variant max-w-sm">
              An intimate wellness sanctuary bridging modern sensual design, discreet ergonomics, and apothecary rituals for mindful embodiment.
            </p>
            <div className="flex items-center gap-3 pt-1 text-[10px] uppercase tracking-[0.16em] font-semibold">
              <span className="text-outline">Sanctuary Cert</span>
              <span className="text-outline-variant">·</span>
              <span className="text-secondary dark:text-primary">Class-II Verified</span>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface mb-4">
              Curated Sanctuaries
            </h4>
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
                  Silk &amp; Vessel Suite
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface mb-4">
              Guarantees &amp; Care
            </h4>
            <ul className="flex flex-col gap-2.5 text-[13px]">
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Packaging Details
                </Link>
              </li>
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Discreet Billing Guide
                </Link>
              </li>
              <li>
                <Link href="/products/the-serena-alabaster" className="hover:text-primary transition-colors">
                  Hygiene &amp; Care
                </Link>
              </li>
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  5-Year Sanctuary Shield
                </Link>
              </li>
              <li>
                <Link href="/discretion" className="hover:text-primary transition-colors">
                  Data Purge Protocol
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface mb-4">
              Bespoke Concierge
            </h4>
            <ul className="flex flex-col gap-2.5 text-[13px]">
              <li>
                <Link href="/concierge" className="hover:text-primary transition-colors">
                  Private Consultation
                </Link>
              </li>
              <li>
                <Link href="/bag" className="hover:text-primary transition-colors">
                  Sanctuary Bag &amp; Checkout
                </Link>
              </li>
              <li>
                <Link href="/concierge" className="hover:text-primary transition-colors">
                  Secure Inquiry
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-primary transition-colors">
                  Editorial Gazette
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
              Privacy &amp; Discretion
            </Link>
            <span className="text-outline-variant">·</span>
            <Link href="/discretion" className="hover:text-primary transition-colors">
              Terms of Sanctuary
            </Link>
            <span className="text-outline-variant">·</span>
            <Link href="/discretion" className="hover:text-primary transition-colors">
              Billing Statement Policy
            </Link>
            <span className="text-outline-variant">·</span>
            <span>Adults 21+ Assurance</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <Link
                href="/journal"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-outline-variant/60 bg-surface-container-low flex items-center justify-center text-[10px] font-semibold tracking-wider text-on-surface-variant hover:border-secondary hover:text-primary transition-colors"
              >
                IG
              </Link>
              <Link
                href="/journal"
                aria-label="TikTok"
                className="w-8 h-8 rounded-full border border-outline-variant/60 bg-surface-container-low flex items-center justify-center text-[10px] font-semibold tracking-wider text-on-surface-variant hover:border-secondary hover:text-primary transition-colors"
              >
                TT
              </Link>
              <Link
                href="/concierge"
                aria-label="Concierge Direct"
                className="w-8 h-8 rounded-full border border-outline-variant/60 bg-surface-container-low flex items-center justify-center text-[10px] font-semibold tracking-wider text-on-surface-variant hover:border-secondary hover:text-primary transition-colors"
              >
                WA
              </Link>
            </div>
            <span className="text-[10px] uppercase tracking-[0.14em] text-outline font-semibold">
              © 2025 ÉLAN ATELIER. ALL RIGHTS RESERVED.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
