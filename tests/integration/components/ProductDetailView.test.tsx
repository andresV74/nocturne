import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ProductDetailView } from '@/components/ProductDetailView';
import { useAtelier } from '@/components/AtelierProvider';
import { getProductBySlug } from '@/lib/catalog';
import { renderWithAtelier } from '@/tests/utils/render';

const nocturne = getProductBySlug('the-nocturne-v')!;
const aura = getProductBySlug('aura-wave')!;
const elixir = getProductBySlug('nectar-botanica')!;

function ProductHarness({ product = nocturne }: { product?: typeof nocturne }) {
  const { bagItems, bagCount, wishlist, bagDrawerOpen } = useAtelier();
  return (
    <div>
      <span data-testid="bag-count">{bagCount}</span>
      <span data-testid="bag-items">{bagItems.length}</span>
      <span data-testid="wishlist-count">{wishlist.length}</span>
      <span data-testid="bag-open">{String(bagDrawerOpen)}</span>
      <ProductDetailView product={product} />
    </div>
  );
}

describe('ProductDetailView', () => {
  it('renderiza la información principal del producto, precio y descripción', () => {
    renderWithAtelier(<ProductHarness />);

    expect(screen.getByRole('heading', { level: 1, name: 'The Nocturne V' })).toBeInTheDocument();
    expect(screen.getAllByText('$220').length).toBeGreaterThan(0);
    expect(screen.getByText('Escultura vibracional de doble armónico')).toBeInTheDocument();
    expect(screen.getByText(nocturne.editorialDescription)).toBeInTheDocument();
    expect(screen.getByText(nocturne.secondaryDescription)).toBeInTheDocument();
    expect(screen.getByText('Mensajería discreta de cortesía')).toBeInTheDocument();
    expect(screen.getByText('Referencia acústica y de ingeniería')).toBeInTheDocument();
    expect(screen.getByText('Especificaciones arquitectónicas')).toBeInTheDocument();
  });

  it('permite seleccionar un acabado y añadirlo a la Bolsa Santuario abriendo el drawer', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<ProductHarness />);

    expect(screen.getByTestId('bag-count')).toHaveTextContent('2');
    await user.click(screen.getByRole('button', { name: 'Berenjena intenso' }));
    expect(screen.getAllByText('Berenjena intenso').length).toBeGreaterThanOrEqual(2);

    await user.click(screen.getByRole('button', { name: /Añadir a la Bolsa Santuario/i }));

    expect(screen.getByTestId('bag-count')).toHaveTextContent('3');
    expect(screen.getByTestId('bag-items')).toHaveTextContent('3');
    expect(screen.getByTestId('bag-open')).toHaveTextContent('true');
    expect(screen.getByText('Añadido a la Bolsa Santuario')).toBeInTheDocument();
  });

  it('alterna el estado de favoritos del producto', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<ProductHarness />);

    expect(screen.getByTestId('wishlist-count')).toHaveTextContent('2');
    await user.click(screen.getByRole('button', { name: 'Quitar de guardados' }));

    expect(screen.getByTestId('wishlist-count')).toHaveTextContent('1');
    expect(screen.getByRole('button', { name: 'Guardar objeto' })).toBeInTheDocument();
  });

  it('cambia la imagen activa al pulsar las miniaturas de la galería', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<ProductHarness product={aura} />);

    const thumbnails = screen.getAllByRole('button').filter((button) =>
      ['Perfil', 'Detalle', 'Embalaje', 'Ritual'].some((label) => button.textContent?.includes(label))
    );
    expect(thumbnails).toHaveLength(4);

    await user.click(thumbnails[2]);

    expect(screen.getByText('Paquete Santuario de doble ciego')).toBeInTheDocument();
    expect(screen.getByText('Caja kraft')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Llega en una caja exterior de kraft corrugado sin marcas, sellada con cinta de papel de archivo. Sin logotipos ni descriptores de producto en el exterior.'
      )
    ).toBeInTheDocument();
  });

  it('adapta las etiquetas técnicas para productos botánicos sin motor acústico', () => {
    renderWithAtelier(<ProductHarness product={elixir} />);

    expect(screen.getByText('Especificación de fórmula')).toBeInTheDocument();
    expect(screen.getByText('Estándar de pureza')).toBeInTheDocument();
    expect(screen.getByText('Botánico silencioso')).toBeInTheDocument();
    expect(screen.getByText('Pureza botánica prensada en frío')).toBeInTheDocument();
  });

  it('muestra tres objetos complementarios que enlazan a otros productos', () => {
    renderWithAtelier(<ProductHarness />);

    const related = screen.getByRole('heading', { name: 'Objetos Santuario complementarios' });
    expect(related).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver archivo completo' })).toHaveAttribute(
      'href',
      '/#collection'
    );
    expect(screen.getByRole('link', { name: /The Aura Wave/i })).toHaveAttribute(
      'href',
      '/products/aura-wave'
    );
    expect(screen.getByRole('link', { name: /The Solace Arch/i })).toHaveAttribute(
      'href',
      '/products/solace-arch'
    );
    expect(screen.getByRole('link', { name: /The Velour Touch/i })).toHaveAttribute(
      'href',
      '/products/velour-touch'
    );
  });
});
