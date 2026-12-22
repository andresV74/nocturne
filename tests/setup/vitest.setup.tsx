import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import { usePathname } from 'next/navigation';

vi.mock('next/font/google', () => ({
  Manrope: () => ({ variable: '--font-manrope', className: '' }),
  Playfair_Display: () => ({ variable: '--font-playfair', className: '' }),
}));

vi.mock('next/image', async () => {
  const ReactModule = await import('react');
  return {
    default: function MockImage({
      src,
      alt,
      fill: _fill,
      priority: _priority,
      ...props
    }: {
      src: string | { src: string };
      alt: string;
      fill?: boolean;
      priority?: boolean;
      [key: string]: unknown;
    }) {
      const resolvedSrc = typeof src === 'string' ? src : src?.src ?? '';
      return ReactModule.createElement('img', { ...props, src: resolvedSrc, alt });
    },
  };
});

vi.mock('next/link', async () => {
  const ReactModule = await import('react');
  return {
    default: function MockLink({
      href,
      children,
      ...props
    }: {
      href: string | { pathname?: string };
      children?: React.ReactNode;
      [key: string]: unknown;
    }) {
      const resolvedHref = typeof href === 'string' ? href : href?.pathname ?? '#';
      return ReactModule.createElement('a', { ...props, href: resolvedHref }, children);
    },
  };
});

vi.mock('next/navigation', async () => {
  const { vi: vitest } = await import('vitest');
  return {
    usePathname: vitest.fn(() => '/'),
    useRouter: vitest.fn(() => ({
      push: vitest.fn(),
      replace: vitest.fn(),
      back: vitest.fn(),
      forward: vitest.fn(),
      prefetch: vitest.fn(),
      refresh: vitest.fn(),
    })),
    useParams: vitest.fn(() => ({})),
    useSearchParams: vitest.fn(() => new URLSearchParams()),
    notFound: vitest.fn(),
    redirect: vitest.fn(),
  };
});

vi.mock('motion/react', async () => {
  const ReactModule = await import('react');
  const cache = new Map<string, React.ComponentType<Record<string, unknown>>>();

  const motion = new Proxy(
    {},
    {
      get: (_target, tag: string) => {
        const existing = cache.get(tag);
        if (existing) return existing;

        const Component = ReactModule.forwardRef<HTMLElement, Record<string, unknown>>(
          function MotionComponent(props, ref) {
            const { children, initial, animate, exit, transition, ...domProps } = props;
            void initial;
            void animate;
            void exit;
            void transition;
            return ReactModule.createElement(
              tag,
              { ...domProps, ref },
              children as React.ReactNode
            );
          }
        );
        Component.displayName = `Motion(${tag})`;
        cache.set(tag, Component as React.ComponentType<Record<string, unknown>>);
        return Component;
      },
    }
  );

  return {
    motion,
    AnimatePresence: function MockAnimatePresence({
      children,
    }: {
      children?: React.ReactNode;
    }) {
      return ReactModule.createElement(ReactModule.Fragment, null, children);
    },
  };
});

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class MockIntersectionObserver {
  root = null;
  rootMargin = '';
  thresholds = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

if (!window.ResizeObserver) {
  Object.defineProperty(window, 'ResizeObserver', {
    writable: true,
    value: MockResizeObserver,
  });
}

if (!window.IntersectionObserver) {
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    value: MockIntersectionObserver,
  });
}

if (!window.scrollTo) {
  Object.defineProperty(window, 'scrollTo', {
    writable: true,
    value: vi.fn(),
  });
}

beforeEach(() => {
  vi.mocked(usePathname).mockReturnValue('/');
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.className = '';
  vi.useRealTimers();
});
