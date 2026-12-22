import React from 'react';
import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { notFound } from 'next/navigation';
import ProductPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/products/[slug]/page';
import { PRODUCTS } from '@/lib/catalog';
import { renderWithAtelier } from '@/tests/utils/render';

describe('ProductPage', () => {
  it('genera los parámetros estáticos para todos los productos', () => {
    expect(generateStaticParams()).toEqual(PRODUCTS.map((product) => ({ slug: product.slug })));
  });

  it('genera metadatos con el título y la descripción del producto', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: 'the-nocturne-v' }),
    });

    expect(metadata.title).toBe('The Nocturne V — Nocturne Velvet');
    expect(metadata.description).toBe(PRODUCTS.find((p) => p.slug === 'the-nocturne-v')?.editorialDescription);
  });

  it('devuelve metadatos de no encontrado para un slug desconocido', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: 'no-existe' }),
    });

    expect(metadata.title).toBe('Objeto no encontrado — Nocturne Velvet');
  });

  it('renderiza la vista de detalle para un slug válido', async () => {
    const element = await ProductPage({ params: Promise.resolve({ slug: 'the-nocturne-v' }) });
    renderWithAtelier(element);

    expect(screen.getByRole('heading', { level: 1, name: 'The Nocturne V' })).toBeInTheDocument();
  });

  it('invoca notFound para un slug desconocido', async () => {
    const notFoundMock = vi.mocked(notFound);
    notFoundMock.mockClear();
    notFoundMock.mockImplementationOnce(() => {
      throw new Error('NEXT_NOT_FOUND');
    });

    await expect(
      ProductPage({ params: Promise.resolve({ slug: 'no-existe' }) })
    ).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFoundMock).toHaveBeenCalledTimes(1);
  });
});
