import { describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useIsMobile } from '@/hooks/use-mobile';

function installMatchMediaMock() {
  const listeners = new Set<() => void>();
  const addEventListener = vi.fn((event: string, callback: () => void) => {
    if (event === 'change') listeners.add(callback);
  });
  const removeEventListener = vi.fn((event: string, callback: () => void) => {
    if (event === 'change') listeners.delete(callback);
  });

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn(() => ({
      matches: false,
      media: '',
      onchange: null,
      addEventListener,
      removeEventListener,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  return {
    listeners,
    addEventListener,
    removeEventListener,
    notify: () => {
      for (const listener of listeners) listener();
    },
  };
}

describe('useIsMobile', () => {
  it('devuelve true por debajo del breakpoint de 768px', () => {
    installMatchMediaMock();
    Object.defineProperty(window, 'innerWidth', { writable: true, value: 500 });

    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it('devuelve false a partir del breakpoint de 768px', () => {
    installMatchMediaMock();
    Object.defineProperty(window, 'innerWidth', { writable: true, value: 1024 });

    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it('reacciona a cambios de matchMedia y limpia la suscripción', () => {
    const media = installMatchMediaMock();
    Object.defineProperty(window, 'innerWidth', { writable: true, value: 500 });

    const { result, unmount } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
    expect(media.addEventListener).toHaveBeenCalledTimes(1);

    act(() => {
      Object.defineProperty(window, 'innerWidth', { writable: true, value: 900 });
      media.notify();
    });
    expect(result.current).toBe(false);

    unmount();
    expect(media.removeEventListener).toHaveBeenCalledTimes(1);
    expect(media.listeners.size).toBe(0);
  });
});
