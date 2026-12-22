'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  BadgeCheck,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { getProductBySlug } from '@/lib/catalog';
import { useAtelier } from '@/components/AtelierProvider';

type PackagingTier = 'kraft' | 'linen';
type PaymentMethod = 'Tarjeta de crédito' | 'Apple Pay' | 'Transferencia privada';

export default function SanctuaryBagPage() {
  const { bagItems, bagCount, bagSubtotal, updateQty, removeFromBag, clearBag } = useAtelier();

  const [packaging, setPackaging] = useState<PackagingTier>('kraft');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Tarjeta de crédito');

  const [email, setEmail] = useState('');
  const [recipient, setRecipient] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const packagingCost = packaging === 'linen' ? 15 : 0;
  const total = bagSubtotal + packagingCost;

  const handleCompleteOrder = () => {
    if (bagItems.length === 0) {
      setFormError('Tu Bolsa Santuario está vacía. Añade un objeto antes de completar el pago.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setFormError('Introduce una dirección de correo válida para el seguimiento cifrado del mensajero.');
      return;
    }
    if (!recipient.trim() || !street.trim() || !city.trim()) {
      setFormError('Completa el nombre o seudónimo del destinatario, la dirección y la ciudad.');
      return;
    }

    setFormError(null);
    const refNumber = `EA-${Math.floor(10000 + Math.random() * 89999)}`;
    setConfirmedRef(refNumber);
  };

  const handleCloseConfirmation = () => {
    setConfirmedRef(null);
    clearBag();
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-12 md:py-16">
      {/* Page Header */}
      <div className="mb-10 md:mb-14">
        <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary mb-2">
          Pago privado
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] md:leading-[50px] text-on-surface">
          Bolsa Santuario
        </h1>
      </div>

      {/* 2-Column Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Bag Items, Discretion Preferences & Delivery */}
        <div className="lg:col-span-7 space-y-10">
          {/* Selected Objects List */}
          <section aria-labelledby="selected-objects-heading">
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/60">
              <h2
                id="selected-objects-heading"
                className="text-[11px] uppercase tracking-[0.14em] font-semibold text-on-surface-variant"
              >
                Objetos seleccionados
              </h2>
              <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant tabular-nums">
                {bagCount} {bagCount === 1 ? 'ARTÍCULO' : 'ARTÍCULOS'}
              </span>
            </div>

            {bagItems.length === 0 ? (
              <div className="py-12 text-center space-y-4 border-b border-outline-variant/40">
                <ShoppingBag className="w-10 h-10 mx-auto text-outline" />
                <p className="font-display text-2xl text-on-surface">Tu Bolsa Santuario está vacía</p>
                <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                  Explora dispositivos escultóricos y elixires botánicos seleccionados para una sensualidad consciente.
                </p>
                <Link
                  href="/#collection"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary-container text-on-primary text-xs uppercase tracking-[0.15em] font-semibold rounded"
                >
                  Volver a la colección
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-outline-variant/40">
                {bagItems.map((item) => {
                  const product = getProductBySlug(item.slug);
                  return (
                    <article
                      key={`${item.slug}-${item.finish}`}
                      className="py-7 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        className="relative w-28 h-32 sm:w-32 sm:h-36 shrink-0 bg-surface-container-low border border-outline-variant/50 overflow-hidden rounded group"
                      >
                        {product && (
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            referrerPolicy="no-referrer"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                      </Link>

                      <div className="flex-1 w-full">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <Link
                              href={`/products/${item.slug}`}
                              className="font-display text-xl text-on-surface hover:text-secondary dark:hover:text-primary transition-colors"
                            >
                              {item.name}
                            </Link>
                            <p className="text-[13px] text-on-surface-variant mt-1">
                              {item.subtitle} — {item.finish}
                            </p>
                          </div>
                          <p className="text-lg font-medium text-on-surface tabular-nums shrink-0">
                            ${item.price * item.qty}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-outline-variant/60 bg-surface-container-low rounded">
                            <button
                              type="button"
                              aria-label={`Disminuir cantidad de ${item.name}`}
                              onClick={() => updateQty(item.slug, item.finish, -1)}
                              className="px-3 py-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 py-1.5 text-xs font-semibold tabular-nums text-on-surface">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Aumentar cantidad de ${item.name}`}
                              onClick={() => updateQty(item.slug, item.finish, 1)}
                              className="px-3 py-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromBag(item.slug, item.finish)}
                            className="text-[11px] uppercase tracking-[0.14em] font-semibold text-on-surface-variant hover:text-secondary dark:hover:text-primary underline underline-offset-4 decoration-outline-variant transition-colors"
                          >
                            Quitar
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Discreet Packaging & Billing Card */}
          <section className="bg-surface-container-low border border-outline-variant/50 p-6 md:p-8 rounded-lg">
            <div className="flex items-center gap-2.5 mb-5">
              <ShieldCheck className="w-5 h-5 text-secondary dark:text-primary" />
              <h2 className="font-display text-xl text-on-surface">
                Embalaje y facturación discretos
              </h2>
            </div>

            <div className="space-y-3.5">
              <label
                className={`flex items-start gap-3.5 p-4 bg-surface border rounded cursor-pointer transition-colors ${
                  packaging === 'kraft'
                    ? 'border-secondary dark:border-primary'
                    : 'border-outline-variant/60 hover:border-secondary/60'
                }`}
              >
                <input
                  type="radio"
                  name="packaging"
                  checked={packaging === 'kraft'}
                  onChange={() => setPackaging('kraft')}
                  className="mt-1 accent-[var(--color-secondary)] dark:accent-[var(--color-primary-container)]"
                />
                <div className="flex-1 flex justify-between items-center gap-4">
                  <div>
                    <span className="block text-[15px] text-on-surface font-medium">
                      Paquete exterior kraft neutro
                    </span>
                    <span className="block text-[13px] text-on-surface-variant mt-0.5">
                      Caja de kraft de grado de archivo sin marcas y sin ningún tipo de marca exterior.
                    </span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-on-surface shrink-0">
                    Incluido
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-4 bg-surface border rounded cursor-pointer transition-colors ${
                  packaging === 'linen'
                    ? 'border-secondary dark:border-primary'
                    : 'border-outline-variant/60 hover:border-secondary/60'
                }`}
              >
                <input
                  type="radio"
                  name="packaging"
                  checked={packaging === 'linen'}
                  onChange={() => setPackaging('linen')}
                  className="mt-1 accent-[var(--color-secondary)] dark:accent-[var(--color-primary-container)]"
                />
                <div className="flex-1 flex justify-between items-center gap-4">
                  <div>
                    <span className="block text-[15px] text-on-surface font-medium">
                      Caja de recuerdo de lino sin marca
                    </span>
                    <span className="block text-[13px] text-on-surface-variant mt-0.5">
                      Estuche de presentación de lino belga crudo envuelto a mano dentro del paquete exterior neutro.
                    </span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-on-surface tabular-nums shrink-0">
                    +$15
                  </span>
                </div>
              </label>
            </div>

            <div className="mt-5 pt-4 border-t border-outline-variant/40 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-on-surface-variant mt-0.5 shrink-0" />
              <p className="text-[13px] text-on-surface-variant">
                Los extractos de facturación aparecen de forma discreta como{' '}
                <span className="text-on-surface font-medium">&lsquo;EA STUDIO HOLDINGS&rsquo;</span>, sin detallar el tipo de producto.
              </p>
            </div>
          </section>

          {/* Delivery Address Form */}
          <section>
            <h2 className="font-display text-xl text-on-surface mb-5">Dirección de entrega</h2>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                handleCompleteOrder();
              }}
            >
              <div>
                <label
                  htmlFor="bag-email"
                  className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant mb-2"
                >
                  Correo electrónico (para seguimiento cifrado)
                </label>
                <input
                  id="bag-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="santuario@privado.com"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-recipient"
                  className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant mb-2"
                >
                  Nombre o seudónimo del destinatario
                </label>
                <input
                  id="bag-recipient"
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="A. Vance"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-street"
                  className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant mb-2"
                >
                  Dirección
                </label>
                <input
                  id="bag-street"
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Calle Mercer 412, suite 4B"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-city"
                  className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant mb-2"
                >
                  Ciudad y código postal
                </label>
                <input
                  id="bag-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Nueva York, NY 10013"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors"
                />
              </div>
            </form>
          </section>
        </div>

        {/* Right Column: Order Summary Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="bg-surface-container-lowest dark:bg-surface-container-low border border-outline-variant/60 p-7 md:p-8 rounded-lg editorial-shadow">
            <div className="flex items-center justify-between pb-5 border-b border-outline-variant/50">
              <h2 className="font-display text-xl text-on-surface">Resumen del pedido</h2>
              <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-secondary dark:text-primary">
                Confidencial
              </span>
            </div>

            {/* Line Items */}
            <div className="py-6 space-y-3.5 border-b border-outline-variant/50 text-[15px]">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="text-on-surface tabular-nums">${bagSubtotal}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Mensajería discreta</span>
                <span className="text-on-surface">De cortesía</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Embalaje</span>
                <span className="text-on-surface tabular-nums">
                  {packagingCost === 0 ? 'Incluido' : `+$${packagingCost}`}
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="py-6 flex justify-between items-baseline">
              <span className="text-lg font-medium text-on-surface">Total</span>
              <span className="font-display text-3xl text-on-surface tabular-nums">${total}</span>
            </div>

            {/* Payment Method Selector */}
            <div className="mb-7">
              <p className="text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant mb-3">
                Método de pago
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {(['Tarjeta de crédito', 'Apple Pay', 'Transferencia privada'] as PaymentMethod[]).map((method) => {
                  const active = paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-2 border rounded text-[11px] font-semibold tracking-[0.06em] transition-colors whitespace-nowrap ${
                        active
                          ? 'border-secondary dark:border-primary-container bg-surface-container-low dark:bg-surface-container-high text-on-surface'
                          : 'border-outline-variant/60 bg-surface text-on-surface-variant hover:border-secondary/60'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded bg-error/10 border border-error/40 text-xs text-error"
              >
                {formError}
              </div>
            )}

            {/* Primary CTA */}
            <button
              type="button"
              onClick={handleCompleteOrder}
              className="w-full bg-primary-container text-on-primary py-4 px-6 rounded text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
            >
              Completar pedido privado
            </button>

            <p className="mt-4 text-center text-[13px] text-on-surface-variant">
              Pago cifrado de 256 bits · Garantía Santuario de 1 año
            </p>
          </div>
        </aside>
      </div>

      {/* Private Order Confirmation Modal */}
      {confirmedRef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pedido privado confirmado"
        >
          <div className="bg-surface border border-outline-variant/60 max-w-md w-full p-8 rounded-lg editorial-shadow text-center space-y-5">
            <BadgeCheck className="w-9 h-9 mx-auto text-secondary dark:text-primary" />
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
                Referencia {confirmedRef}
              </p>
              <h3 className="font-display text-3xl text-on-surface">Pedido privado confirmado</h3>
            </div>
            <p className="text-[15px] leading-6 text-on-surface-variant">
              Tu paquete Santuario discreto ({packaging === 'linen' ? 'Caja de recuerdo de lino belga' : 'Paquete exterior kraft neutro'}) se está preparando mediante {paymentMethod}. El seguimiento cifrado se ha enviado a{' '}
              <span className="text-on-surface font-medium">{email}</span>.
            </p>
            <p className="text-xs text-outline">
              Descriptor de facturación: EA STUDIO HOLDINGS
            </p>
            <Link
              href="/"
              onClick={handleCloseConfirmation}
              className="block w-full bg-primary-container text-on-primary py-3.5 px-6 rounded text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
            >
              Volver al Atelier
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
