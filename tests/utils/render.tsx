import React from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { AtelierProvider } from '@/components/AtelierProvider';

export function renderWithAtelier(
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, {
    wrapper: ({ children }) => <AtelierProvider>{children}</AtelierProvider>,
    ...options,
  });
}
