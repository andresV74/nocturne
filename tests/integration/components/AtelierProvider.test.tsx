import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AtelierProvider, useAtelier, type BagItem } from '@/components/AtelierProvider';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AtelierProvider>{children}</AtelierProvider>
);

const newItem: Omit<BagItem, 'qty'> = {
  slug: 'aura-wave',
  name: 'The Aura Wave',
  subtitle: 'Varita arquitectónica de doble estimulación',
  finish: 'Berenjena y oro',
  price: 185,
};

describe('AtelierProvider', () => {
  it('expone el estado inicial esperado', () => {
    const { result } = renderHook(() => useAtelier(), { wrapper });

    expect(result.current.theme).toBe('light');
    expect(result.current.bagCount).toBe(2);
    expect(result.current.bagSubtotal).toBe(288);
    expect(result.current.wishlist).toEqual(['the-nocturne-v', 'aura-wave']);
    expect(result.current.isWishlisted('the-nocturne-v')).toBe(true);
    expect(result.current.isWishlisted('solace-arch')).toBe(false);
    expect(document.documentElement.classList.contains('light')).toBe(true);
  });

  it('cambia el tema, actualiza las clases del documento y persiste la preferencia', () => {
    const { result } = renderHook(() => useAtelier(), { wrapper });

    act(() => {
      result.current.setTheme('dark');
    });

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(false);
    expect(localStorage.getItem('elan-atelier-theme-v1')).toBe('dark');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('elan-atelier-theme-v1')).toBe('light');
  });

  it('añade artículos a la bolsa, agrupa por slug y acabado y abre el drawer', () => {
    const { result } = renderHook(() => useAtelier(), { wrapper });

    act(() => {
      result.current.addToBag(newItem, 1, true);
    });

    expect(result.current.bagCount).toBe(3);
    expect(result.current.bagSubtotal).toBe(473);
    expect(result.current.bagDrawerOpen).toBe(true);
    expect(result.current.toastMessage).toBe(
      'The Aura Wave añadido a la bolsa confidencial'
    );
    expect(result.current.bagItems.find((item) => item.slug === 'aura-wave')?.qty).toBe(1);

    act(() => {
      result.current.addToBag(newItem, 2);
    });

    const added = result.current.bagItems.find((item) => item.slug === 'aura-wave');
    expect(result.current.bagCount).toBe(5);
    expect(added?.qty).toBe(3);

    act(() => {
      result.current.addToBag({ ...newItem, finish: 'Obsidiana mate' }, 1);
    });

    expect(result.current.bagItems.filter((item) => item.slug === 'aura-wave')).toHaveLength(2);
  });

  it('actualiza cantidades, elimina artículos y vacía la bolsa', () => {
    const { result } = renderHook(() => useAtelier(), { wrapper });

    act(() => {
      result.current.updateQty('the-serena-alabaster', 'Alabastro mate y oro', 1);
    });
    expect(result.current.bagCount).toBe(3);
    expect(result.current.bagSubtotal).toBe(508);

    act(() => {
      result.current.updateQty('the-serena-alabaster', 'Alabastro mate y oro', -1);
    });
    expect(result.current.bagCount).toBe(2);

    act(() => {
      result.current.updateQty('the-serena-alabaster', 'Alabastro mate y oro', -1);
    });
    expect(result.current.bagItems.some((item) => item.slug === 'the-serena-alabaster')).toBe(
      false
    );
    expect(result.current.bagSubtotal).toBe(68);

    act(() => {
      result.current.removeFromBag('botanical-intimate-elixir', 'Ámbar esmerilado 50 ml');
    });
    expect(result.current.bagItems).toHaveLength(0);

    act(() => {
      result.current.addToBag(newItem);
      result.current.clearBag();
    });
    expect(result.current.bagCount).toBe(0);
    expect(result.current.bagSubtotal).toBe(0);
  });

  it('gestiona favoritos y muestra toasts descriptivos', () => {
    const { result } = renderHook(() => useAtelier(), { wrapper });

    act(() => {
      result.current.toggleWishlist('solace-arch');
    });
    expect(result.current.isWishlisted('solace-arch')).toBe(true);
    expect(result.current.toastMessage).toBe('The Solace Arch guardado en favoritos');

    act(() => {
      result.current.toggleWishlist('solace-arch');
    });
    expect(result.current.isWishlisted('solace-arch')).toBe(false);
    expect(result.current.toastMessage).toBe('The Solace Arch eliminado de guardados');
  });

  it('limpia el toast automáticamente a los 3200 ms', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useAtelier(), { wrapper });

    act(() => {
      result.current.showToast('Mensaje temporal');
    });
    expect(result.current.toastMessage).toBe('Mensaje temporal');

    act(() => {
      vi.advanceTimersByTime(3200);
    });
    expect(result.current.toastMessage).toBeNull();
  });

  it('hidrata tema, bolsa y favoritos desde localStorage', async () => {
    const savedBag: BagItem[] = [
      {
        slug: 'aura-wave',
        name: 'The Aura Wave',
        subtitle: 'Varita arquitectónica de doble estimulación',
        finish: 'Berenjena y oro',
        price: 185,
        qty: 2,
      },
    ];
    localStorage.setItem('elan-atelier-theme-v1', 'dark');
    localStorage.setItem('elan-atelier-bag-v1', JSON.stringify(savedBag));
    localStorage.setItem('elan-atelier-wishlist-v1', JSON.stringify(['solace-arch']));

    const { result } = renderHook(() => useAtelier(), { wrapper });

    await waitFor(() => {
      expect(result.current.theme).toBe('dark');
      expect(result.current.bagItems).toEqual(savedBag);
      expect(result.current.wishlist).toEqual(['solace-arch']);
    });
    expect(result.current.bagCount).toBe(2);
    expect(result.current.bagSubtotal).toBe(370);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('persiste los cambios de bolsa y favoritos tras la hidratación', async () => {
    const { result } = renderHook(() => useAtelier(), { wrapper });

    await waitFor(() => {
      expect(localStorage.getItem('elan-atelier-bag-v1')).toContain('the-serena-alabaster');
    });

    act(() => {
      result.current.addToBag(newItem);
      result.current.toggleWishlist('solace-arch');
    });

    await waitFor(() => {
      const persistedBag = JSON.parse(localStorage.getItem('elan-atelier-bag-v1') ?? '[]');
      expect(
        persistedBag.some((item: BagItem) => item.slug === 'aura-wave')
      ).toBe(true);
      const persistedWishlist = JSON.parse(
        localStorage.getItem('elan-atelier-wishlist-v1') ?? '[]'
      );
      expect(persistedWishlist).toContain('solace-arch');
    });
  });

  it('tolera datos corruptos o inválidos en localStorage', async () => {
    localStorage.setItem('elan-atelier-theme-v1', 'azul');
    localStorage.setItem('elan-atelier-bag-v1', '{no-es-json');
    localStorage.setItem('elan-atelier-wishlist-v1', 'tampoco-es-json');

    const { result } = renderHook(() => useAtelier(), { wrapper });

    await waitFor(() => {
      expect(localStorage.getItem('elan-atelier-bag-v1')).toContain('the-serena-alabaster');
    });
    expect(result.current.theme).toBe('light');
    expect(result.current.bagCount).toBe(2);
    expect(result.current.wishlist).toEqual(['the-nocturne-v', 'aura-wave']);
  });

  it('lanza un error si useAtelier se usa fuera del provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useAtelier())).toThrow(
      'useAtelier debe utilizarse dentro de AtelierProvider'
    );
    consoleError.mockRestore();
  });
});
