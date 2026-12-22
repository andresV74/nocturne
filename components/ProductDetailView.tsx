'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Diamond,
  Droplets,
  Lock,
  Heart,
  Package,
  Check,
} from 'lucide-react';
import { PRODUCTS, type SanctuaryProduct } from '@/lib/catalog';
import { useAtelier } from './AtelierProvider';

export function ProductDetailView({ product }: { product: SanctuaryProduct }) {
  const { addToBag, toggleWishlist, isWishlisted } = useAtelier();
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0].name);
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeThumb = product.gallery[activeThumbIdx] ?? product.gallery[0];
  const saved = isWishlisted(product.slug);

  const handleAddToBag = () => {
    addToBag(
      {
        slug: product.slug,
        name: product.displayTitle,
        subtitle: product.subtitle,
        finish: selectedFinish,
        price: product.price,
      },
      1,
      true
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const renderSpecIcon = (icon: 'diamond' | 'droplets' | 'lock') => {
    if (icon === 'diamond') return <Diamond className="w-5 h-5 text-secondary dark:text-primary" />;
    if (icon === 'droplets') return <Droplets className="w-5 h-5 text-secondary dark:text-primary" />;
    return <Lock className="w-5 h-5 text-secondary dark:text-primary" />;
  };

  const siblingProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="pt-8 pb-20 md:pt-12 md:pb-28">
      {/* Hero PDP Split */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] md:aspect-[5/4] w-full overflow-hidden rounded-lg bg-surface-container-low border border-outline-variant/40 group">
              {activeThumb.kind === 'packaging-card' ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container-high">
                  <div className="max-w-sm w-full border border-outline-variant/60 rounded-lg p-8 bg-surface/90 shadow-lg space-y-5">
                    <div className="w-12 h-12 rounded-full mx-auto bg-surface-container-high border border-outline-variant/50 flex items-center justify-center text-secondary dark:text-primary">
                      <Package className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-secondary dark:text-primary">
                        Paquete Santuario de doble ciego
                      </p>
                      <h3 className="font-display text-2xl text-on-surface">
                        {activeThumb.caption}
                      </h3>
                    </div>
                    <p className="text-[13px] leading-5 text-on-surface-variant">
                      Llega en una caja exterior de kraft corrugado sin marcas, sellada con cinta de papel de archivo. Sin logotipos ni descriptores de producto en el exterior.
                    </p>
                    <div className="pt-3 border-t border-outline-variant/40 text-[10px] uppercase tracking-[0.16em] text-outline font-semibold">
                      Descriptor: EL-STUDIO SERVICES
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <Image
                    src={activeThumb.image ?? product.image}
                    alt={activeThumb.caption}
                    fill
                    priority
                    referrerPolicy="no-referrer"
                    className={`object-cover transition-transform duration-700 ease-out ${
                      activeThumb.kind === 'detail-crop'
                        ? 'scale-125 group-hover:scale-[1.3]'
                        : 'group-hover:scale-[1.03]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                </>
              )}

              <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm border border-outline-variant/60 px-3 py-1 rounded-full">
                <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface">
                  {product.editionLabel}
                </span>
              </div>
            </div>

            {/* 4 Thumbnail Previews */}
            <div className="grid grid-cols-4 gap-3 md:gap-4">
              {product.gallery.map((thumb, idx) => {
                const isActive = idx === activeThumbIdx;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveThumbIdx(idx)}
                    className={`group relative aspect-square overflow-hidden rounded border bg-surface-container-low transition-all duration-200 text-left ${
                      isActive
                        ? 'border-secondary dark:border-primary ring-1 ring-secondary/40 dark:ring-primary/40'
                        : 'border-outline-variant/40 hover:border-secondary/60 dark:hover:border-primary/60'
                    }`}
                  >
                    {thumb.kind === 'packaging-card' ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-surface-container p-2 text-center">
                        <Package className="w-5 h-5 text-secondary dark:text-primary mb-1" />
                        <span className="text-[9px] uppercase tracking-[0.12em] text-on-surface-variant">
                          Caja kraft
                        </span>
                      </div>
                    ) : (
                      <Image
                        src={thumb.image ?? product.image}
                        alt={thumb.caption}
                        fill
                        referrerPolicy="no-referrer"
                        className={`object-cover transition-opacity ${
                          thumb.kind === 'detail-crop' ? 'scale-125' : ''
                        } ${isActive ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'}`}
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 py-1.5">
                      <span
                        className={`text-[10px] uppercase tracking-[0.14em] font-semibold ${
                          isActive ? 'text-[#ffe0b1]' : 'text-white/85'
                        }`}
                      >
                        {thumb.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Product Details & Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7 pt-1">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
                {product.editionLabel}
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-[52px] lg:leading-[58px] text-on-surface text-balance">
                {product.displayTitle}
              </h1>
              <p className="text-lg text-on-surface-variant font-light">{product.subtitle}</p>
              <div className="pt-2 flex items-baseline gap-4 border-b border-outline-variant/40 pb-5">
                <span className="font-display text-3xl text-primary tabular-nums">
                  ${product.price}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-secondary dark:text-primary">
                  Mensajería discreta de cortesía
                </span>
              </div>
            </div>

            {/* Finish Selector */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[11px] uppercase tracking-[0.15em] font-semibold text-on-surface-variant">
                  Acabado
                </span>
                <span className="text-[13px] text-primary font-medium">{selectedFinish}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {product.finishes.map((finish) => {
                  const active = selectedFinish === finish.name;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => setSelectedFinish(finish.name)}
                      className={`flex items-center gap-3 p-3 rounded border text-left transition-all duration-200 ${
                        active
                          ? 'border-secondary dark:border-primary bg-surface-container-low dark:bg-surface-container'
                          : 'border-outline-variant/50 hover:border-secondary/60 dark:hover:border-primary/50 bg-surface'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border border-outline-variant shrink-0 ${finish.swatchClass}`}
                      />
                      <span
                        className={`text-[13px] truncate ${
                          active ? 'text-on-surface font-medium' : 'text-on-surface-variant'
                        }`}
                      >
                        {finish.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTA + Wishlist */}
            <div className="space-y-4">
              <div className="flex items-stretch gap-3">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex-1 py-4 px-6 bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-[0.16em] rounded hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-md"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Añadido a la Bolsa Santuario</span>
                    </>
                  ) : (
                    <>
                      <span>Añadir a la Bolsa Santuario</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug)}
                  aria-label={saved ? 'Quitar de guardados' : 'Guardar objeto'}
                  className={`w-14 rounded border flex items-center justify-center transition-colors ${
                    saved
                      ? 'border-secondary dark:border-primary bg-secondary-container/40 dark:bg-primary/15 text-secondary dark:text-primary'
                      : 'border-outline-variant/60 bg-surface-container-low text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Micro-badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 border border-outline-variant/50 bg-surface-container-low/70 px-3 py-2.5 rounded">
                  <Truck className="w-4 h-4 text-secondary dark:text-primary shrink-0" />
                  <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-on-surface-variant truncate">
                    Envío discreto
                  </span>
                </div>
                <div className="flex items-center gap-2 border border-outline-variant/50 bg-surface-container-low/70 px-3 py-2.5 rounded">
                  <ShieldCheck className="w-4 h-4 text-secondary dark:text-primary shrink-0" />
                  <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-on-surface-variant truncate">
                    Grado médico clase II
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Description */}
            <div className="pt-5 border-t border-outline-variant/40 space-y-3">
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                {product.editorialDescription}
              </p>
              <p className="text-[13px] leading-relaxed text-on-surface-variant/90">
                {product.secondaryDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Acoustic & Engineering Benchmark */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 mt-20 md:mt-28">
        <div className="bg-surface-container-low border border-outline-variant/40 rounded-xl p-7 sm:p-10 md:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary block">
                Referencia acústica y de ingeniería
              </span>
              <h2 className="font-display text-3xl md:text-[40px] md:leading-[48px] text-on-surface">
                {product.acousticLabel}
              </h2>
              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                La verdadera intimidad exige una presencia sin interrupciones. Cada formulación de ÉLAN y cada cámara de doble armónico están refinadas para eliminar distracciones y preservar la calidez táctil natural.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
                <div>
                  <div className="font-display text-2xl sm:text-3xl text-primary tabular-nums">
                    {product.harmonicRange}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.15em] font-semibold text-on-surface-variant mt-1">
                    {product.acousticDb > 0 ? 'Salida armónica' : 'Especificación de fórmula'}
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl text-primary tabular-nums">
                    {product.harmonicModes}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.15em] font-semibold text-on-surface-variant mt-1">
                    {product.acousticDb > 0 ? 'Reserva de cadencia' : 'Estándar de pureza'}
                  </div>
                </div>
              </div>
            </div>

            {/* Frequency Comparison Card */}
            <div className="lg:col-span-6 bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/40 rounded-lg p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center border-b border-outline-variant/30 pb-4">
                <span className="text-xs uppercase tracking-[0.14em] font-semibold text-on-surface">
                  Perfil de resonancia acústica
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-secondary dark:text-primary">
                  Verificado en laboratorio
                </span>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-on-surface font-medium">{product.displayTitle}</span>
                    <span className="text-secondary dark:text-primary font-semibold tabular-nums">
                      {product.acousticDb > 0 ? `${product.acousticDb} dB` : 'Botánico silencioso'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-container rounded-full"
                      style={{ width: product.acousticDb > 0 ? `${product.acousticDb}%` : '12%' }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-on-surface-variant">Conversación susurrada</span>
                    <span className="text-on-surface-variant tabular-nums">42 dB</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="h-full bg-outline-variant dark:bg-secondary-container rounded-full w-[48%]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-on-surface-variant">Motores convencionales</span>
                    <span className="text-on-surface-variant tabular-nums">64 dB</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="h-full bg-surface-dim dark:bg-outline-variant rounded-full w-[78%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Specifications & Care Ritual */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 mt-20 md:mt-28">
        <div className="mb-10">
          <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
            Especificaciones arquitectónicas
          </span>
          <h2 className="font-display text-3xl md:text-[40px] md:leading-[48px] text-on-surface mt-2">
            Diseñado para perdurar y ser discreto
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {product.specColumns.map((col) => (
            <div
              key={col.index}
              className="bg-surface-container-low border border-outline-variant/40 rounded-lg p-7 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-on-surface">
                  {col.index}
                </span>
                {renderSpecIcon(col.icon)}
              </div>
              <ul className="space-y-4">
                {col.items.map((item) => (
                  <li key={item.heading}>
                    <p className="font-display text-lg text-on-surface">{item.heading}</p>
                    <p className="text-[13px] leading-5 text-on-surface-variant mt-1">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Companion Sanctuary Objects */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 mt-20 md:mt-28">
        <div className="flex items-baseline justify-between mb-8 border-b border-outline-variant/30 pb-4">
          <h2 className="font-display text-2xl sm:text-3xl text-on-surface">
            Objetos Santuario complementarios
          </h2>
          <Link
            href="/#collection"
            className="text-xs uppercase tracking-[0.15em] font-semibold text-secondary dark:text-primary hover:opacity-80"
          >
            Ver archivo completo
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {siblingProducts.map((sibling) => (
            <Link
              key={sibling.slug}
              href={`/products/${sibling.slug}`}
              className="group flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/40 hover:border-secondary dark:hover:border-primary transition-colors"
            >
              <div className="relative w-20 h-24 rounded overflow-hidden bg-surface-container shrink-0">
                <Image
                  src={sibling.image}
                  alt={sibling.imageAlt}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.14em] text-secondary dark:text-primary font-semibold">
                  {sibling.materialLabel}
                </p>
                <h3 className="font-display text-lg text-on-surface truncate">
                  {sibling.displayTitle}
                </h3>
                <p className="text-sm text-primary tabular-nums mt-1">${sibling.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
