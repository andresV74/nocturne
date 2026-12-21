'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Search,
  Heart,
  ShieldCheck,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS, getProductBySlug } from '@/lib/catalog';
import { useAtelier } from './AtelierProvider';

export function SanctuaryDrawers() {
  const {
    bagItems,
    bagSubtotal,
    updateQty,
    removeFromBag,
    addToBag,
    wishlist,
    toggleWishlist,
    bagDrawerOpen,
    setBagDrawerOpen,
    wishlistDrawerOpen,
    setWishlistDrawerOpen,
    searchModalOpen,
    setSearchModalOpen,
    discretionModalOpen,
    setDiscretionModalOpen,
    toastMessage,
  } = useAtelier();

  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.displayTitle.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.materialLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      {/* 1. Slide-Over Sanctuary Bag Drawer */}
      <AnimatePresence>
        {bagDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Sanctuary Bag">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setBagDrawerOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md bg-surface border-l border-outline-variant/50 h-full flex flex-col shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-outline-variant/40 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
                    Confidential Bag
                  </p>
                  <h2 className="font-display text-2xl text-on-surface">Sanctuary Selection</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBagDrawerOpen(false)}
                  aria-label="Close bag"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-outline-variant/30">
                {bagItems.length === 0 ? (
                  <div className="py-16 text-center space-y-4">
                    <ShoppingBag className="w-10 h-10 mx-auto text-outline" />
                    <p className="font-display text-xl text-on-surface">Your Sanctuary Bag is empty</p>
                    <p className="text-sm text-on-surface-variant">
                      Explore sculptural devices and botanical elixirs curated for mindful embodiment.
                    </p>
                    <Link
                      href="/#collection"
                      onClick={() => setBagDrawerOpen(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary-container text-on-primary text-xs uppercase tracking-[0.15em] font-semibold rounded"
                    >
                      Explore Collection
                    </Link>
                  </div>
                ) : (
                  bagItems.map((item) => {
                    const product = getProductBySlug(item.slug);
                    return (
                      <div key={`${item.slug}-${item.finish}`} className="py-5 flex gap-4">
                        <div className="relative w-20 h-24 rounded overflow-hidden bg-surface-container-low border border-outline-variant/40 shrink-0">
                          {product && (
                            <Image
                              src={product.image}
                              alt={product.imageAlt}
                              fill
                              referrerPolicy="no-referrer"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setBagDrawerOpen(false)}
                                className="font-display text-base text-on-surface hover:text-secondary dark:hover:text-primary transition-colors truncate"
                              >
                                {item.name}
                              </Link>
                              <span className="text-sm font-medium text-on-surface tabular-nums shrink-0">
                                ${item.price * item.qty}
                              </span>
                            </div>
                            <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                              {item.finish}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3">
                            <div className="inline-flex items-center border border-outline-variant/60 bg-surface-container-low rounded">
                              <button
                                type="button"
                                onClick={() => updateQty(item.slug, item.finish, -1)}
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1 text-on-surface-variant hover:text-on-surface"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 py-1 text-xs font-medium tabular-nums text-on-surface">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.slug, item.finish, 1)}
                                aria-label="Increase quantity"
                                className="px-2.5 py-1 text-on-surface-variant hover:text-on-surface"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromBag(item.slug, item.finish)}
                              aria-label="Remove item"
                              className="text-xs text-on-surface-variant hover:text-error flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {bagItems.length > 0 && (
                <div className="p-6 bg-surface-container-low border-t border-outline-variant/40 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-on-surface-variant">Discreet Parcel Subtotal</span>
                    <span className="font-display text-xl text-on-surface tabular-nums">${bagSubtotal}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-secondary dark:text-primary shrink-0" />
                    <span>Statements appear as &ldquo;EL-STUDIO SERVICES&rdquo;</span>
                  </p>
                  <Link
                    href="/bag"
                    onClick={() => setBagDrawerOpen(false)}
                    className="w-full py-3.5 px-6 bg-primary-container text-on-primary rounded flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Proceed to Discreet Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Slide-Over Wishlist Drawer */}
      <AnimatePresence>
        {wishlistDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Saved Objects">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setWishlistDrawerOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md bg-surface border-l border-outline-variant/50 h-full flex flex-col shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-outline-variant/40 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
                    Private Curation
                  </p>
                  <h2 className="font-display text-2xl text-on-surface">Saved Objects</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setWishlistDrawerOpen(false)}
                  aria-label="Close wishlist"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-outline-variant/30">
                {wishlist.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <Heart className="w-10 h-10 mx-auto text-outline" />
                    <p className="font-display text-xl text-on-surface">No saved objects yet</p>
                    <p className="text-sm text-on-surface-variant">
                      Select the heart icon on any sculptural form or elixir to curate your personal archive.
                    </p>
                  </div>
                ) : (
                  wishlist.map((slug) => {
                    const product = getProductBySlug(slug);
                    if (!product) return null;
                    return (
                      <div key={slug} className="py-5 flex gap-4">
                        <div className="relative w-20 h-24 rounded overflow-hidden bg-surface-container-low border border-outline-variant/40 shrink-0">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={() => setWishlistDrawerOpen(false)}
                                className="font-display text-base text-on-surface hover:text-secondary dark:hover:text-primary truncate"
                              >
                                {product.displayTitle}
                              </Link>
                              <span className="text-sm font-medium text-on-surface tabular-nums">
                                ${product.price}
                              </span>
                            </div>
                            <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                              {product.materialLabel}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3 gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                addToBag({
                                  slug: product.slug,
                                  name: product.displayTitle,
                                  subtitle: product.subtitle,
                                  finish: product.finishes[0].name,
                                  price: product.price,
                                });
                                setWishlistDrawerOpen(false);
                                setBagDrawerOpen(true);
                              }}
                              className="px-3.5 py-1.5 bg-primary-container text-on-primary rounded text-[11px] uppercase tracking-[0.14em] font-semibold hover:opacity-90 transition-opacity"
                            >
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(slug)}
                              className="text-xs text-on-surface-variant hover:text-on-surface underline underline-offset-4"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Search Archive Modal */}
      <AnimatePresence>
        {searchModalOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4" role="dialog" aria-modal="true" aria-label="Search Archive">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSearchModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl bg-surface border border-outline-variant/60 rounded-xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant/40">
                <Search className="w-5 h-5 text-secondary dark:text-primary shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sculptural devices, botanical elixirs, materials..."
                  className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(false)}
                  aria-label="Close search"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto divide-y divide-outline-variant/25">
                {searchResults.length === 0 ? (
                  <p className="py-10 text-center text-sm text-on-surface-variant">
                    No sanctuary objects match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  searchResults.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/products/${item.slug}`}
                      onClick={() => setSearchModalOpen(false)}
                      className="flex items-center gap-4 px-5 py-3.5 hover:bg-surface-container-low transition-colors"
                    >
                      <div className="relative w-12 h-14 rounded overflow-hidden bg-surface-container-low border border-outline-variant/30 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-base text-on-surface truncate">
                          {item.displayTitle}
                        </p>
                        <p className="text-xs text-on-surface-variant truncate">{item.subtitle}</p>
                      </div>
                      <span className="text-sm font-medium text-primary tabular-nums">
                        ${item.price}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Discretion Protocol Modal */}
      <AnimatePresence>
        {discretionModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Discretion Protocol">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDiscretionModalOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg bg-surface border border-outline-variant/60 rounded-xl p-7 sm:p-9 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Inviolable Trust Standard
                  </span>
                  <h3 className="font-display text-2xl text-on-surface">
                    ÉLAN Discretion Protocol
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDiscretionModalOpen(false)}
                  aria-label="Close protocol"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
                <p>
                  <strong className="text-on-surface font-medium">1. Double-Blind Parcels:</strong> Every shipment leaves our climate-controlled studio in plain corrugated kraft boxes sealed with unmarked archival tape. Return labels list solely &ldquo;Fulfillment Studio C&rdquo;.
                </p>
                <p>
                  <strong className="text-on-surface font-medium">2. Neutral Ledger Descriptors:</strong> Card and private wire statements read exclusively as <span className="text-on-surface font-medium">&ldquo;EL-STUDIO SERVICES&rdquo;</span> or <span className="text-on-surface font-medium">&ldquo;EA STUDIO HOLDINGS&rdquo;</span>.
                </p>
                <p>
                  <strong className="text-on-surface font-medium">3. Automated Data Purge:</strong> Delivery coordinates and courier tokens are automatically scrubbed 14 days following confirmed handoff.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <Link
                  href="/discretion"
                  onClick={() => setDiscretionModalOpen(false)}
                  className="text-xs uppercase tracking-[0.14em] font-semibold text-secondary dark:text-primary underline underline-offset-4"
                >
                  Read Full Protocol
                </Link>
                <button
                  type="button"
                  onClick={() => setDiscretionModalOpen(false)}
                  className="px-6 py-2.5 bg-primary-container text-on-primary text-xs uppercase tracking-[0.14em] font-semibold rounded"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 pointer-events-none"
          >
            <div className="px-5 py-3.5 rounded-lg bg-surface-container-lowest/95 dark:bg-surface-container-highest/95 border border-outline-variant/50 backdrop-blur-xl shadow-2xl flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-secondary dark:text-primary shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
                  Discreet Parcel Updated
                </span>
                <span className="text-[13px] font-medium text-on-surface">{toastMessage}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
