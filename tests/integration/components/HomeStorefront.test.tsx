import React from 'react';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { HomeStorefront } from '@/components/HomeStorefront';
import { SanctuaryDrawers } from '@/components/SanctuaryDrawers';
import { useAtelier } from '@/components/AtelierProvider';
import { renderWithAtelier } from '@/tests/utils/render';

function StorefrontHarness() {
  const { bagCount, wishlist, setDiscretionModalOpen } = useAtelier();
  return (
    <div>
      <span data-testid="bag-count">{bagCount}</span>
      <span data-testid="wishlist-count">{wishlist.length}</span>
      <button type="button" onClick={() => setDiscretionModalOpen(true)}>
        Abrir discreción
      </button>
      <HomeStorefront />
      <SanctuaryDrawers />
    </div>
  );
}

describe('HomeStorefront', () => {
  it('renderiza el hero editorial y las secciones principales', () => {
    renderWithAtelier(<HomeStorefront />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Intimidad seleccionada/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Placer esculpido.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explorar la colección' })).toHaveAttribute(
      'href',
      '#collection'
    );
    expect(
      screen.getByRole('link', { name: 'Nuestro compromiso de discreción' })
    ).toHaveAttribute('href', '#discretion-pledge');
    expect(screen.getByText('El archivo escultórico')).toBeInTheDocument();
    expect(screen.getByText('El arte de la discreción total')).toBeInTheDocument();
    expect(screen.getByText('Portales rituales seleccionados')).toBeInTheDocument();
  });

  it('muestra cuatro productos destacados por defecto y permite filtrar por categoría', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<HomeStorefront />);

    const tabs = screen.getByRole('tablist', { name: 'Filtrar colección' });
    expect(within(tabs).getByRole('tab', { name: 'Selección (4)' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByRole('link', { name: 'AURA WAVE' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'SOLACE ARCH' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'VELOUR TOUCH' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'NECTAR BOTANICA' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'THE NOCTURNE V' })).not.toBeInTheDocument();

    await user.click(within(tabs).getByRole('tab', { name: 'Todas las formas (8)' }));
    expect(screen.getByRole('link', { name: 'THE NOCTURNE V' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'EVENING SANCTUARY SUITE' })
    ).toBeInTheDocument();

    await user.click(within(tabs).getByRole('tab', { name: 'Firma' }));
    expect(screen.getByRole('link', { name: 'THE NOCTURNE V' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'AURA WAVE' })).not.toBeInTheDocument();

    await user.click(within(tabs).getByRole('tab', { name: 'Resonadores' }));
    expect(screen.getByRole('link', { name: 'AURA WAVE' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'NECTAR BOTANICA' })).not.toBeInTheDocument();

    await user.click(within(tabs).getByRole('tab', { name: 'Elixires y seda' }));
    expect(screen.getByRole('link', { name: 'NECTAR BOTANICA' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'EVENING SANCTUARY SUITE' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'AURA WAVE' })).not.toBeInTheDocument();
  });

  it('añade un producto a la bolsa con "Añadir rápido" y actualiza el contador', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<StorefrontHarness />);

    expect(screen.getByTestId('bag-count')).toHaveTextContent('2');

    const addButtons = screen.getAllByRole('button', { name: 'Añadir rápido a la bolsa' });
    await user.click(addButtons[0]);

    expect(screen.getByTestId('bag-count')).toHaveTextContent('3');
    expect(screen.getByText('Añadido a la bolsa')).toBeInTheDocument();
  });

  it('alterna favoritos con los botones de corazón', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<StorefrontHarness />);

    expect(screen.getByTestId('wishlist-count')).toHaveTextContent('2');
    const saveAura = screen.getByRole('button', { name: /Quitar The Aura Wave de favoritos/i });
    await user.click(saveAura);

    expect(screen.getByTestId('wishlist-count')).toHaveTextContent('1');
    expect(
      screen.getByRole('button', { name: /Guardar The Aura Wave en favoritos/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Guardar The Solace Arch en favoritos/i }));
    expect(screen.getByTestId('wishlist-count')).toHaveTextContent('2');
  });

  it('abre el modal de discreción desde la sección de compromiso', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<StorefrontHarness />);

    await user.click(screen.getByRole('button', { name: 'Abrir discreción' }));
    expect(screen.getByRole('dialog', { name: 'Protocolo de discreción' })).toBeInTheDocument();
  });

  it('muestra los portales rituales, reseñas verificadas y enlaces a productos', () => {
    renderWithAtelier(<HomeStorefront />);

    expect(screen.getByRole('link', { name: /Explorar Serena Alabaster/i })).toHaveAttribute(
      'href',
      '/products/the-serena-alabaster'
    );
    expect(screen.getByRole('link', { name: /Explorar The Nocturne V/i })).toHaveAttribute(
      'href',
      '/products/the-nocturne-v'
    );
    expect(screen.getByRole('link', { name: /Explorar botánicos/i })).toHaveAttribute(
      'href',
      '/products/nectar-botanica'
    );
    expect(screen.getByText(/The Aura Wave llegó en una caja mate/i)).toBeInTheDocument();
    expect(screen.getByText(/El aceite Nectar Botanica huele de maravilla/i)).toBeInTheDocument();
    expect(screen.getAllByText('Coleccionista verificada — Londres').length).toBe(1);
    expect(screen.getAllByLabelText('5 de 5 estrellas')).toHaveLength(2);
  });
});
