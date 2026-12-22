import React from 'react';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import SanctuaryBagPage from '@/app/bag/page';
import { useAtelier } from '@/components/AtelierProvider';
import { renderWithAtelier } from '@/tests/utils/render';

function BagHarness() {
  const { bagItems, bagCount, clearBag } = useAtelier();
  return (
    <div>
      <span data-testid="bag-items">{bagItems.length}</span>
      <span data-testid="bag-count">{bagCount}</span>
      <button type="button" onClick={clearBag}>
        Vaciar bolsa
      </button>
      <SanctuaryBagPage />
    </div>
  );
}

describe('SanctuaryBagPage', () => {
  it('muestra la cabecera, los artículos iniciales y el resumen del pedido', () => {
    renderWithAtelier(<BagHarness />);

    expect(screen.getByRole('heading', { level: 1, name: 'Bolsa Santuario' })).toBeInTheDocument();
    expect(screen.getByText('The Serena Alabaster')).toBeInTheDocument();
    expect(screen.getByText('Botanical Intimate Elixir')).toBeInTheDocument();
    expect(screen.getByText('2 ARTÍCULOS')).toBeInTheDocument();
    expect(screen.getAllByText('$288').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('heading', { name: 'Resumen del pedido' })).toBeInTheDocument();
    expect(screen.getByText('Pago cifrado de 256 bits · Garantía Santuario de 1 año')).toBeInTheDocument();
  });

  it('muestra el estado vacío cuando no hay artículos', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<BagHarness />);

    await user.click(screen.getByRole('button', { name: 'Vaciar bolsa' }));

    expect(screen.getByText('Tu Bolsa Santuario está vacía')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a la colección' })).toHaveAttribute(
      'href',
      '/#collection'
    );
  });

  it('valida el formulario de entrega antes de confirmar el pedido', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<SanctuaryBagPage />);

    const submit = screen.getByRole('button', { name: 'Completar pedido privado' });

    await user.click(submit);
    expect(
      screen.getByText(
        'Introduce una dirección de correo válida para el seguimiento cifrado del mensajero.'
      )
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Correo electrónico/i), 'cliente@ejemplo.com');
    await user.click(submit);
    expect(
      screen.getByText('Completa el nombre o seudónimo del destinatario, la dirección y la ciudad.')
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Nombre o seudónimo/i), 'A. Vance');
    await user.type(screen.getByLabelText('Dirección'), 'Calle Mercer 412, suite 4B');
    await user.click(submit);
    expect(
      screen.getByText('Completa el nombre o seudónimo del destinatario, la dirección y la ciudad.')
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Ciudad y código postal/i), 'Nueva York, NY 10013');
    await user.click(submit);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Pedido privado confirmado' })).toBeInTheDocument();
  });

  it('muestra error si se intenta confirmar una bolsa vacía', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<BagHarness />);

    await user.click(screen.getByRole('button', { name: 'Vaciar bolsa' }));
    await user.click(screen.getByRole('button', { name: 'Completar pedido privado' }));

    expect(
      screen.getByText('Tu Bolsa Santuario está vacía. Añade un objeto antes de completar el pago.')
    ).toBeInTheDocument();
  });

  it('actualiza el total con el embalaje de lino y confirma el pedido con sus datos', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<BagHarness />);

    await user.click(screen.getByText(/Caja de recuerdo de lino sin marca/i));
    expect(screen.getByText('$303')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Transferencia privada' }));
    await user.type(screen.getByLabelText(/Correo electrónico/i), 'cliente@ejemplo.com');
    await user.type(screen.getByLabelText(/Nombre o seudónimo/i), 'A. Vance');
    await user.type(screen.getByLabelText('Dirección'), 'Calle Mercer 412');
    await user.type(screen.getByLabelText(/Ciudad y código postal/i), 'Nueva York, NY 10013');
    await user.click(screen.getByRole('button', { name: 'Completar pedido privado' }));

    const dialog = screen.getByRole('dialog', { name: 'Pedido privado confirmado' });
    expect(within(dialog).getByRole('heading', { name: 'Pedido privado confirmado' })).toBeInTheDocument();
    expect(within(dialog).getByText(/Referencia EA-/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/Caja de recuerdo de lino belga/)).toBeInTheDocument();
    expect(within(dialog).getByText(/mediante Transferencia privada/)).toBeInTheDocument();
    expect(within(dialog).getByText('cliente@ejemplo.com')).toBeInTheDocument();
    expect(within(dialog).getByText('Descriptor de facturación: EA STUDIO HOLDINGS')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: 'Volver al Atelier' })).toHaveAttribute(
      'href',
      '/'
    );
  });

  it('permite aumentar, disminuir y quitar artículos', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<BagHarness />);

    await user.click(
      screen.getByRole('button', { name: 'Aumentar cantidad de The Serena Alabaster' })
    );
    expect(screen.getByTestId('bag-count')).toHaveTextContent('3');
    expect(screen.getByText('3 ARTÍCULOS')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Disminuir cantidad de The Serena Alabaster' })
    );
    expect(screen.getByTestId('bag-count')).toHaveTextContent('2');

    await user.click(
      screen.getByRole('button', { name: 'Disminuir cantidad de The Serena Alabaster' })
    );
    expect(screen.queryByText('The Serena Alabaster')).not.toBeInTheDocument();
    expect(screen.getByTestId('bag-items')).toHaveTextContent('1');

    await user.click(screen.getAllByRole('button', { name: 'Quitar' })[0]);
    expect(screen.getByTestId('bag-items')).toHaveTextContent('0');
  });
});
