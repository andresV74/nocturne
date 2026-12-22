import React from 'react';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DiscretionPage from '@/app/discretion/page';
import { renderWithAtelier } from '@/tests/utils/render';

describe('DiscretionPage', () => {
  it('renderiza el protocolo de discreción con sus tres garantías', () => {
    renderWithAtelier(<DiscretionPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'El protocolo de discreción de ÉLAN' })
    ).toBeInTheDocument();
    expect(screen.getByText('Paquete de doble ciego')).toBeInTheDocument();
    expect(screen.getByText('Descriptor de facturación neutro')).toBeInTheDocument();
    expect(screen.getByText('Purga de datos en 14 días')).toBeInTheDocument();
    expect(screen.getByText(/Fulfillment Studio C/)).toBeInTheDocument();
    expect(screen.getByText(/EL-STUDIO SERVICES/)).toBeInTheDocument();
  });

  it('enlaza con el concierge privado para solicitudes a medida', () => {
    renderWithAtelier(<DiscretionPage />);

    expect(
      screen.getByRole('heading', {
        name: '¿Necesitas retención en mensajería o indicaciones para usar un seudónimo?',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Contactar con concierge privado' })
    ).toHaveAttribute('href', '/concierge');
  });
});
