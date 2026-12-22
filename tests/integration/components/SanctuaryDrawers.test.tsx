import React from 'react';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { SanctuaryDrawers } from '@/components/SanctuaryDrawers';
import { useAtelier } from '@/components/AtelierProvider';
import { renderWithAtelier } from '@/tests/utils/render';

function DrawerHarness() {
  const {
    bagItems,
    setBagDrawerOpen,
    setWishlistDrawerOpen,
    setSearchModalOpen,
    setDiscretionModalOpen,
    clearBag,
  } = useAtelier();

  return (
    <div>
      <span data-testid="bag-item-count">{bagItems.length}</span>
      <button type="button" onClick={() => setBagDrawerOpen(true)}>
        Abrir bolsa
      </button>
      <button type="button" onClick={() => setWishlistDrawerOpen(true)}>
        Abrir favoritos
      </button>
      <button type="button" onClick={() => setSearchModalOpen(true)}>
        Abrir búsqueda
      </button>
      <button type="button" onClick={() => setDiscretionModalOpen(true)}>
        Abrir protocolo
      </button>
      <button type="button" onClick={clearBag}>
        Vaciar bolsa
      </button>
      <SanctuaryDrawers />
    </div>
  );
}

describe('SanctuaryDrawers', () => {
  it('muestra la bolsa con sus artículos, subtotal y controles de cantidad', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<DrawerHarness />);

    await user.click(screen.getByRole('button', { name: 'Abrir bolsa' }));

    const dialog = screen.getByRole('dialog', { name: 'Bolsa Santuario' });
    expect(within(dialog).getByRole('heading', { name: 'Selección Santuario' })).toBeInTheDocument();
    expect(within(dialog).getByText('The Serena Alabaster')).toBeInTheDocument();
    expect(within(dialog).getByText('Botanical Intimate Elixir')).toBeInTheDocument();
    expect(within(dialog).getByText('$288')).toBeInTheDocument();
    expect(within(dialog).getByText('Los extractos aparecen como «EL-STUDIO SERVICES»')).toBeInTheDocument();

    await user.click(within(dialog).getAllByRole('button', { name: 'Aumentar cantidad' })[0]);
    expect(within(dialog).getByText('$508')).toBeInTheDocument();

    await user.click(within(dialog).getAllByRole('button', { name: 'Quitar artículo' })[0]);
    expect(within(dialog).queryByText('The Serena Alabaster')).not.toBeInTheDocument();
    expect(within(dialog).getAllByText('$68')).toHaveLength(2);

    await user.click(within(dialog).getAllByRole('button', { name: 'Disminuir cantidad' })[0]);
    expect(within(dialog).getByText('Tu Bolsa Santuario está vacía')).toBeInTheDocument();
  });

  it('muestra el estado vacío de la bolsa y enlaza a la colección', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<DrawerHarness />);

    await user.click(screen.getByRole('button', { name: 'Vaciar bolsa' }));
    await user.click(screen.getByRole('button', { name: 'Abrir bolsa' }));

    expect(screen.getByText('Tu Bolsa Santuario está vacía')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explorar colección' })).toHaveAttribute(
      'href',
      '/#collection'
    );
  });

  it('muestra y gestiona la lista de favoritos', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<DrawerHarness />);

    await user.click(screen.getByRole('button', { name: 'Abrir favoritos' }));
    const dialog = screen.getByRole('dialog', { name: 'Objetos guardados' });
    expect(within(dialog).getByText('The Nocturne V')).toBeInTheDocument();
    expect(within(dialog).getByText('The Aura Wave')).toBeInTheDocument();

    await user.click(within(dialog).getAllByRole('button', { name: 'Mover a la bolsa' })[0]);
    expect(screen.getByTestId('bag-item-count')).toHaveTextContent('3');
    expect(screen.getByRole('heading', { name: 'Selección Santuario' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cerrar bolsa' }));
    await user.click(screen.getByRole('button', { name: 'Abrir favoritos' }));
    const reopened = screen.getByRole('dialog', { name: 'Objetos guardados' });
    await user.click(within(reopened).getAllByRole('button', { name: 'Quitar' })[0]);
    await user.click(within(reopened).getAllByRole('button', { name: 'Quitar' })[0]);
    expect(within(reopened).getByText('Aún no hay objetos guardados')).toBeInTheDocument();
  });

  it('filtra el archivo en el modal de búsqueda y muestra el estado sin resultados', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<DrawerHarness />);

    await user.click(screen.getByRole('button', { name: 'Abrir búsqueda' }));
    const dialog = screen.getByRole('dialog', { name: 'Buscar en el archivo' });
    const input = within(dialog).getByPlaceholderText(
      'Busca dispositivos escultóricos, elixires botánicos, materiales...'
    );

    expect(within(dialog).getByText('The Aura Wave')).toBeInTheDocument();
    expect(within(dialog).getByText('Evening Sanctuary Suite')).toBeInTheDocument();

    await user.type(input, 'nocturne');
    expect(within(dialog).getByText('The Nocturne V')).toBeInTheDocument();
    expect(within(dialog).queryByText('The Aura Wave')).not.toBeInTheDocument();

    await user.clear(input);
    await user.type(input, 'resonadores');
    expect(within(dialog).getByText('The Solace Arch')).toBeInTheDocument();
    expect(within(dialog).queryByText('Nectar Botanica')).not.toBeInTheDocument();

    await user.clear(input);
    await user.type(input, 'zzzz');
    expect(
      within(dialog).getByText('Ningún objeto Santuario coincide con «zzzz».')
    ).toBeInTheDocument();
  });

  it('abre y cierra el modal del protocolo de discreción', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<DrawerHarness />);

    await user.click(screen.getByRole('button', { name: 'Abrir protocolo' }));
    const dialog = screen.getByRole('dialog', { name: 'Protocolo de discreción' });
    expect(
      within(dialog).getByRole('heading', { name: 'Protocolo de discreción de ÉLAN' })
    ).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: 'Leer protocolo completo' })).toHaveAttribute(
      'href',
      '/discretion'
    );

    await user.click(within(dialog).getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByRole('dialog', { name: 'Protocolo de discreción' })).not.toBeInTheDocument();
  });
});
