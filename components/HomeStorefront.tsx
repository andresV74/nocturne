'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Package,
  Sparkles,
  VolumeX,
  BadgeCheck,
  Heart,
  ShoppingBag,
  Lock,
  Mail,
  Fingerprint,
  Star,
  Check,
  Waves,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_MEDIA, PRODUCTS, type SanctuaryProduct } from '@/lib/catalog';
import { useAtelier } from './AtelierProvider';

type FilterTab = 'featured' | 'all' | 'signature' | 'resonators' | 'elixirs';

export function HomeStorefront() {
  const { addToBag, toggleWishlist, isWishlisted, setDiscretionModalOpen } = useAtelier();
  const [activeTab, setActiveTab] = useState<FilterTab>('featured');
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeTab === 'featured') return p.featuredOnHome;
    if (activeTab === 'all') return true;
    if (activeTab === 'signature') return p.category === 'signature';
    if (activeTab === 'resonators') return p.category === 'resonators';
    if (activeTab === 'elixirs') return p.category === 'elixirs' || p.category === 'intimates';
    return true;
  });

  const handleQuickAdd = (e: React.MouseEvent, product: SanctuaryProduct) => {
    e.preventDefault();
    e.stopPropagation();
    addToBag({
      slug: product.slug,
      name: product.displayTitle,
      subtitle: product.subtitle,
      finish: product.finishes[0].name,
      price: product.price,
    });
    setAddedSlug(product.slug);
    setTimeout(() => {
      setAddedSlug((curr) => (curr === product.slug ? null : curr));
    }, 1800);
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Editorial Hero Section */}
      <section className="relative w-full pt-10 pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-gradient-to-b from-surface-container-lowest via-surface to-surface-container-low">
        {/* Ambient Light Diffusion */}
        <div className="absolute inset-0 pointer-events-none opacity-45" aria-hidden="true">
          <div className="absolute -top-32 -left-20 w-[540px] h-[540px] rounded-full bg-secondary-container/35 blur-[130px]" />
          <div className="absolute top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-primary-fixed/40 dark:bg-primary-container/10 blur-[140px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Content */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col items-start gap-6 lg:gap-8"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
                Cápsula Nocturne · Colección 2025
              </p>

              <div className="flex flex-col gap-4">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] tracking-tight text-on-surface text-balance">
                  Intimidad seleccionada.
                  <br />
                  <span className="italic font-normal text-secondary dark:text-primary">
                    Placer esculpido.
                  </span>
                </h1>
                <p className="text-base sm:text-[17px] leading-7 text-on-surface-variant max-w-xl font-light">
                  Un santuario elevado de dispositivos de bienestar de silicona de grado médico, aceites botánicos tibios y objetos de diseño discretos creados para una sensualidad consciente.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#collection"
                  className="group px-7 py-3.5 bg-primary-container text-on-primary text-xs uppercase tracking-[0.15em] font-semibold rounded-lg flex items-center gap-3 shadow-md hover:opacity-90 transition-all duration-200 whitespace-nowrap"
                >
                  <span>Explorar la colección</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="#discretion-pledge"
                  className="px-6 py-3.5 bg-surface-container-lowest/90 dark:bg-surface-container-high/70 border border-outline-variant/50 hover:border-secondary text-on-surface hover:text-primary text-xs uppercase tracking-[0.15em] font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4 text-secondary dark:text-primary" />
                  <span>Nuestro compromiso de discreción</span>
                </a>
              </div>

              {/* Editorial Meta Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-outline font-semibold">
                    Nivel acústico
                  </span>
                  <span className="text-on-surface font-medium tabular-nums">&lt; 38 dB en silencio</span>
                </div>
                <span className="text-outline-variant" aria-hidden="true">·</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-outline font-semibold">
                    Certificación Santuario
                  </span>
                  <span className="text-on-surface font-medium">Dispositivo médico de clase II</span>
                </div>
              </div>
            </motion.div>

            {/* Asymmetric Hero Imagery Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <Link
                href="/products/aura-wave"
                className="block relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-outline-variant/30 bg-surface-container-low group"
              >
                <Image
                  src={HERO_MEDIA.auraWave}
                  alt="Objeto de bienestar ergonómico y escultórico de silicona color berenjena mate sobre piedra volcánica"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-lg bg-surface-container-lowest/90 dark:bg-surface-container-high/90 backdrop-blur-xl border border-outline-variant/40 shadow-xl flex items-center justify-between gap-4">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-secondary dark:text-primary">
                      Forma escultórica n.º 01
                    </span>
                    <span className="font-display text-xl text-on-surface truncate">
                      The Aura Wave
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-secondary-container/70 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <Waves className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Highlight Strip Below Hero */}
        <div className="mt-16 lg:mt-20 w-full bg-surface-container-low/90 border-y border-outline-variant/30 py-5">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-surface-container-lowest dark:bg-surface-container-high border border-outline-variant/40 flex items-center justify-center shrink-0">
                <Package className="w-[18px] h-[18px] text-secondary dark:text-primary" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-on-surface">
                  Paquete exterior neutro
                </span>
                <span className="text-[13px] text-on-surface-variant truncate">
                  Embalaje kraft mate no rastreable
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-surface-container-lowest dark:bg-surface-container-high border border-outline-variant/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-[18px] h-[18px] text-secondary dark:text-primary" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-on-surface">
                  Silicona de grado médico
                </span>
                <span className="text-[13px] text-on-surface-variant truncate">
                  100 % libre de ftalatos y látex
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-surface-container-lowest dark:bg-surface-container-high border border-outline-variant/40 flex items-center justify-center shrink-0">
                <VolumeX className="w-[18px] h-[18px] text-secondary dark:text-primary" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-on-surface">
                  Motor ultrasilencioso
                </span>
                <span className="text-[13px] text-on-surface-variant truncate">
                  Resonancia acústica inferior a 38 dB
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-surface-container-lowest dark:bg-surface-container-high border border-outline-variant/40 flex items-center justify-center shrink-0">
                <BadgeCheck className="w-[18px] h-[18px] text-secondary dark:text-primary" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-on-surface">
                  Protección global de 5 años
                </span>
                <span className="text-[13px] text-on-surface-variant truncate">
                  Garantía de reemplazo con atención de conserjería
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Highlight (The Sculptural Archive) */}
      <section className="w-full py-20 lg:py-28 bg-surface" id="collection">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary dark:text-primary">
                Serie seleccionada 04
              </span>
              <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface tracking-tight">
                El archivo escultórico
              </h2>
              <p className="text-[15px] leading-6 text-on-surface-variant">
                Dispositivos íntimos premiados, camuflados como objetos de arte contemporáneo. Fabricados con elastómeros de tacto aterciopelado, metales cepillados y elixires botánicos puros.
              </p>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar colección">
              {(
                [
                  { id: 'featured', label: 'Selección (4)' },
                  { id: 'all', label: 'Todas las formas (8)' },
                  { id: 'signature', label: 'Firma' },
                  { id: 'resonators', label: 'Resonadores' },
                  { id: 'elixirs', label: 'Elixires y seda' },
                ] as { id: FilterTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'bg-surface-container-high border border-outline-variant/40 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Column Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {filteredProducts.map((product) => {
              const saved = isWishlisted(product.slug);
              const justAdded = addedSlug === product.slug;

              return (
                <article
                  key={product.slug}
                  className="group flex flex-col bg-surface-container-lowest dark:bg-surface-container-low border border-outline-variant/40 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="relative w-full aspect-[3/4] bg-surface-container-low overflow-hidden">
                    <Link href={`/products/${product.slug}`} className="block w-full h-full">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    {/* Single subtle text tag */}
                    {product.tag && (
                      <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-surface-container-lowest/90 dark:bg-surface-container-highest/85 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.14em] text-on-surface pointer-events-none">
                        {product.tag}
                      </span>
                    )}

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.slug)}
                      aria-label={saved ? `Quitar ${product.displayTitle} de favoritos` : `Guardar ${product.displayTitle} en favoritos`}
                      className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow-sm ${
                        saved
                          ? 'bg-secondary-container text-on-secondary-fixed dark:bg-primary-container dark:text-on-primary'
                          : 'bg-surface-container-lowest/85 dark:bg-surface-container-lowest/70 text-on-surface hover:text-secondary dark:hover:text-primary'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick Add Overlay */}
                    <div className="absolute inset-x-3.5 bottom-3.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, product)}
                        className="w-full py-3 bg-primary-container text-on-primary rounded font-semibold text-[11px] uppercase tracking-[0.14em] shadow-lg flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                      >
                        {justAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Añadido a la bolsa</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>Añadir rápido a la bolsa</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <Link
                          href={`/products/${product.slug}`}
                          className="font-display text-lg text-on-surface group-hover:text-secondary dark:group-hover:text-primary transition-colors truncate"
                        >
                          {product.name}
                        </Link>
                        <span className="font-display text-lg text-primary tabular-nums shrink-0">
                          ${product.price}
                        </span>
                      </div>
                      <p className="text-[13px] text-on-surface-variant line-clamp-1">
                        {product.shortDesc}
                      </p>
                    </div>

                    <div className="pt-1 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] font-semibold text-on-surface-variant">
                        <span className="truncate">{product.materialLabel}</span>
                        <span className="text-secondary dark:text-primary shrink-0">
                          {product.specHighlight}
                        </span>
                      </div>
                      <div className="w-full bg-surface-container-high h-1 rounded-full overflow-hidden">
                        <div
                          className="bg-primary-container h-full rounded-full"
                          style={{ width: `${product.resonanceBarPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Discretion & Design Philosophy Banner */}
      <section className="w-full py-20 lg:py-24 bg-surface-container-low relative overflow-hidden" id="discretion-pledge">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/40 rounded-2xl overflow-hidden shadow-xl">
            {/* Left Panel: Discretion Pledge */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-2 text-secondary dark:text-primary text-[11px] font-semibold uppercase tracking-[0.16em]">
                  <ShieldCheck className="w-[18px] h-[18px]" />
                  <span>Estándar de confianza inviolable</span>
                </div>
                <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface text-balance">
                  El arte de la discreción total
                </h2>
                <p className="text-base leading-7 text-on-surface-variant font-light">
                  El bienestar sensual nunca debe comprometer tu serenidad personal. Hemos diseñado cada faceta del transporte, el desempaquetado y los registros financieros con estrictas garantías de anonimato.
                </p>

                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant/30">
                    <div className="w-8 h-8 rounded-full bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/40 flex items-center justify-center shrink-0 text-secondary dark:text-primary">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface mb-1">
                        Descriptor de tarjeta neutro
                      </h3>
                      <p className="text-[13px] leading-5 text-on-surface-variant">
                        Los extractos bancarios aparecen únicamente como{' '}
                        <span className="text-primary font-medium">&laquo;EL-STUDIO SERVICES&raquo;</span>. Sin ninguna mención a artículos íntimos ni a su categoría.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant/30">
                    <div className="w-8 h-8 rounded-full bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/40 flex items-center justify-center shrink-0 text-secondary dark:text-primary">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface mb-1">
                        Paquete de envío de doble ciego
                      </h3>
                      <p className="text-[13px] leading-5 text-on-surface-variant">
                        Cajas de kraft corrugado gruesas con cinta de seguridad sin marcas y bolsas interiores opacas al vacío.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant/30">
                    <div className="w-8 h-8 rounded-full bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/40 flex items-center justify-center shrink-0 text-secondary dark:text-primary">
                      <Fingerprint className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface mb-1">
                        Purga de datos sin huella
                      </h3>
                      <p className="text-[13px] leading-5 text-on-surface-variant">
                        Opción de eliminación automática de la dirección con un clic, 14 días después de la entrega certificada por el mensajero.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setDiscretionModalOpen(true)}
                  className="px-6 py-3 rounded bg-primary-container text-on-primary text-[11px] font-semibold uppercase tracking-[0.15em] hover:opacity-90 transition-opacity shadow-md"
                >
                  Leer protocolo de discreción
                </button>
                <span className="text-[10px] uppercase tracking-[0.16em] text-outline font-semibold">
                  Cifrado mediante SSL de 256 bits
                </span>
              </div>
            </div>

            {/* Right Panel: Design & Acoustic Engineering Visualization */}
            <div className="lg:col-span-6 relative min-h-[440px] bg-surface-container-high flex flex-col justify-end p-7 sm:p-10 lg:p-14 overflow-hidden">
              <Image
                src={HERO_MEDIA.nocturneObsidian}
                alt="Acabado macro de escultura de obsidiana mate con collar de oro champán"
                fill
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

              <div className="relative z-10 max-w-md">
                <div className="p-6 rounded-xl bg-surface-container-lowest/95 dark:bg-surface-container-high/95 backdrop-blur-xl border border-outline-variant/40 shadow-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                      Referencia acústica de laboratorio
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-on-surface-variant">
                      Barrido de frecuencias
                    </span>
                  </div>

                  {/* Decibel Comparison Meter */}
                  <div className="flex items-end justify-between gap-3 pt-1">
                    <div className="flex flex-col items-center gap-1.5 w-1/3">
                      <div className="w-full bg-surface-container-high h-24 rounded flex items-end p-1">
                        <div className="w-full bg-outline h-3/4 rounded-sm" />
                      </div>
                      <span className="text-xs font-medium text-on-surface-variant tabular-nums">52 dB</span>
                      <span className="text-[9px] uppercase tracking-[0.12em] text-outline text-center">
                        Mercado estándar
                      </span>
                    </div>

                    <div className="flex flex-col items-center gap-1.5 w-1/3">
                      <div className="w-full bg-surface-container-high h-24 rounded flex items-end p-1">
                        <div className="w-full bg-surface-tint dark:bg-secondary h-1/2 rounded-sm" />
                      </div>
                      <span className="text-xs font-medium text-on-surface-variant tabular-nums">42 dB</span>
                      <span className="text-[9px] uppercase tracking-[0.12em] text-outline text-center">
                        Silencio de biblioteca
                      </span>
                    </div>

                    <div className="flex flex-col items-center gap-1.5 w-1/3">
                      <div className="w-full bg-surface-container-high h-24 rounded flex items-end p-1">
                        <div className="w-full bg-secondary dark:bg-primary-container h-1/3 rounded-sm" />
                      </div>
                      <span className="text-xs font-semibold text-secondary dark:text-primary tabular-nums">
                        &lt; 38 dB
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.12em] text-secondary dark:text-primary text-center font-semibold">
                        Núcleo ÉLAN
                      </span>
                    </div>
                  </div>

                  <p className="text-[13px] text-on-surface-variant text-center">
                    Imperceptible a través de puertas cerradas y en la quietud nocturna del ambiente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Ritual Portals */}
      <section className="w-full py-20 lg:py-28 bg-surface">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col items-center text-center gap-3 mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary dark:text-primary">
              Caminos de sensación
            </span>
            <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface text-balance">
              Portales rituales seleccionados
            </h2>
            <p className="text-[15px] leading-6 text-on-surface-variant max-w-lg">
              Disciplinas cuidadosamente dispuestas para elevar la experiencia corporal personal, la sinergia compartida o la inmersión de botica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            <Link
              href="/products/the-serena-alabaster"
              className="group relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container-low border border-outline-variant/40 shadow-lg"
            >
              <Image
                src={HERO_MEDIA.serenaAlabaster}
                alt="Objeto escultórico de alabastro para exploración en solitario sobre pedestal de travertino"
                fill
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute inset-0 p-7 flex flex-col justify-end gap-2.5 z-10 text-white">
                <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#ffe0b1]">
                  Santuario 01
                </span>
                <h3 className="font-display text-2xl sm:text-[28px] text-white">
                  Exploración en solitario
                </h3>
                <p className="text-[13px] leading-5 text-white/85">
                  Frecuencias calibradas y dispositivos meditativos de biorretroalimentación creados para la autonomía privada.
                </p>
                <div className="pt-2 flex items-center gap-2 text-[#ffe0b1] text-[11px] uppercase tracking-[0.15em] font-semibold">
                  <span>Explorar Serena Alabaster</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            <Link
              href="/products/the-nocturne-v"
              className="group relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container-low border border-outline-variant/40 shadow-lg"
            >
              <Image
                src={HERO_MEDIA.nocturneObsidian}
                alt="Objeto escultórico de obsidiana mate para armonías en pareja con collar de oro cepillado"
                fill
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute inset-0 p-7 flex flex-col justify-end gap-2.5 z-10 text-white">
                <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#ffe0b1]">
                  Santuario 02
                </span>
                <h3 className="font-display text-2xl sm:text-[28px] text-white">
                  Armonías en pareja
                </h3>
                <p className="text-[13px] leading-5 text-white/85">
                  Formas ergonómicas compartidas, contornos táctiles de doble enlace y ritmos de vibración sincronizados.
                </p>
                <div className="pt-2 flex items-center gap-2 text-[#ffe0b1] text-[11px] uppercase tracking-[0.15em] font-semibold">
                  <span>Explorar The Nocturne V</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            <Link
              href="/products/nectar-botanica"
              className="group relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container-low border border-outline-variant/40 shadow-lg"
            >
              <Image
                src={HERO_MEDIA.ritualSanctuary}
                alt="Rituales sensoriales con recipiente cerámico, botella de vidrio de botica y vela cálida"
                fill
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute inset-0 p-7 flex flex-col justify-end gap-2.5 z-10 text-white">
                <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#ffe0b1]">
                  Santuario 03
                </span>
                <h3 className="font-display text-2xl sm:text-[28px] text-white">
                  Rituales sensoriales
                </h3>
                <p className="text-[13px] leading-5 text-white/85">
                  Elixires botánicos vegetales prensados en frío, antifaces de seda y velas tibias vertidas a mano.
                </p>
                <div className="pt-2 flex items-center gap-2 text-[#ffe0b1] text-[11px] uppercase tracking-[0.15em] font-semibold">
                  <span>Explorar botánicos</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Verified Patron Reflections */}
      <section className="w-full py-20 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            <div className="p-7 sm:p-9 rounded-xl bg-surface-container-lowest dark:bg-surface-container-high/50 border border-outline-variant/40 shadow-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center gap-1 text-secondary dark:text-primary" role="img" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-[15px] leading-6 text-on-surface">
                  &laquo;The Aura Wave llegó en una caja mate totalmente anodina que parecía un paquete de papelería corriente. El dispositivo es sedoso, silencioso y profundamente eficaz. Realmente un objeto de veneración.&raquo;
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.15em] font-semibold text-on-surface-variant">
                <span>Coleccionista verificada — Londres</span>
                <Link href="/products/aura-wave" className="text-outline hover:text-primary transition-colors">
                  Adquirió Aura Wave
                </Link>
              </div>
            </div>

            <div className="p-7 sm:p-9 rounded-xl bg-surface-container-lowest dark:bg-surface-container-high/50 border border-outline-variant/40 shadow-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center gap-1 text-secondary dark:text-primary" role="img" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-[15px] leading-6 text-on-surface">
                  &laquo;El aceite Nectar Botanica huele de maravilla: rosa damascena sutil, sin resultar demasiado perfumado. Se calienta suavemente al contacto. El frasco cuentagotas de vidrio se siente robusto y exquisitamente discreto en mi tocador.&raquo;
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.15em] font-semibold text-on-surface-variant">
                <span>Coleccionista verificada — Nueva York</span>
                <Link href="/products/nectar-botanica" className="text-outline hover:text-primary transition-colors">
                  Adquirió Nectar Botanica
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
