'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getProductBySlug } from '@/lib/catalog';

export type ThemeMode = 'light' | 'dark';

export interface BagItem {
  slug: string;
  name: string;
  subtitle: string;
  finish: string;
  price: number;
  qty: number;
}

interface AtelierContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  bagItems: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  addToBag: (item: Omit<BagItem, 'qty'>, qty?: number, openDrawer?: boolean) => void;
  updateQty: (slug: string, finish: string, delta: number) => void;
  removeFromBag: (slug: string, finish: string) => void;
  clearBag: () => void;
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  bagDrawerOpen: boolean;
  setBagDrawerOpen: (open: boolean) => void;
  wishlistDrawerOpen: boolean;
  setWishlistDrawerOpen: (open: boolean) => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  discretionModalOpen: boolean;
  setDiscretionModalOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DEFAULT_BAG: BagItem[] = [
  {
    slug: 'the-serena-alabaster',
    name: 'The Serena Alabaster',
    subtitle: 'Escultura vibracional de doble armónico',
    finish: 'Alabastro mate y oro',
    price: 220,
    qty: 1,
  },
  {
    slug: 'botanical-intimate-elixir',
    name: 'Botanical Intimate Elixir',
    subtitle: '50 ml — Escualano orgánico y manzanilla',
    finish: 'Ámbar esmerilado 50 ml',
    price: 68,
    qty: 1,
  },
];

const AtelierContext = createContext<AtelierContextValue | null>(null);

const STORAGE_KEYS = {
  theme: 'elan-atelier-theme-v1',
  bag: 'elan-atelier-bag-v1',
  wishlist: 'elan-atelier-wishlist-v1',
};

export function AtelierProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [bagItems, setBagItems] = useState<BagItem[]>(DEFAULT_BAG);
  const [wishlist, setWishlist] = useState<string[]>(['the-nocturne-v', 'aura-wave']);
  const [hydrated, setHydrated] = useState(false);

  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [discretionModalOpen, setDiscretionModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
        if (savedTheme === 'dark' || savedTheme === 'light') {
          setThemeState(savedTheme);
        }

        const savedBag = localStorage.getItem(STORAGE_KEYS.bag);
        if (savedBag) {
          const parsed = JSON.parse(savedBag) as BagItem[];
          if (Array.isArray(parsed)) {
            setBagItems(parsed);
          }
        }

        const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
        if (savedWishlist) {
          const parsedWish = JSON.parse(savedWishlist) as string[];
          if (Array.isArray(parsedWish)) {
            setWishlist(parsedWish);
          }
        }
      } catch {
        // Ignore storage failures in restricted contexts
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bagItems));
    } catch {
      // Ignore
    }
  }, [bagItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    document.documentElement.classList.toggle('dark', mode === 'dark');
    document.documentElement.classList.toggle('light', mode === 'light');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, mode);
    } catch {
      // Ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToBag = useCallback(
    (item: Omit<BagItem, 'qty'>, qty = 1, openDrawer = false) => {
      setBagItems((prev) => {
        const idx = prev.findIndex(
          (existing) => existing.slug === item.slug && existing.finish === item.finish
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { ...item, qty }];
      });
      showToast(`${item.name} añadido a la bolsa confidencial`);
      if (openDrawer) {
        setBagDrawerOpen(true);
      }
    },
    [showToast]
  );

  const updateQty = useCallback((slug: string, finish: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => {
          if (item.slug === slug && item.finish === finish) {
            const nextQty = item.qty + delta;
            return nextQty > 0 ? { ...item, qty: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is BagItem => item !== null)
    );
  }, []);

  const removeFromBag = useCallback((slug: string, finish: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.slug === slug && item.finish === finish))
    );
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      const product = getProductBySlug(slug);
      setWishlist((prev) => {
        const exists = prev.includes(slug);
        if (exists) {
          if (product) showToast(`${product.displayTitle} eliminado de guardados`);
          return prev.filter((s) => s !== slug);
        }
        if (product) showToast(`${product.displayTitle} guardado en favoritos`);
        return [...prev, slug];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);
  const bagSubtotal = bagItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <AtelierContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        bagItems,
        bagCount,
        bagSubtotal,
        addToBag,
        updateQty,
        removeFromBag,
        clearBag,
        wishlist,
        toggleWishlist,
        isWishlisted,
        bagDrawerOpen,
        setBagDrawerOpen,
        wishlistDrawerOpen,
        setWishlistDrawerOpen,
        searchModalOpen,
        setSearchModalOpen,
        discretionModalOpen,
        setDiscretionModalOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error('useAtelier debe utilizarse dentro de AtelierProvider');
  }
  return ctx;
}
