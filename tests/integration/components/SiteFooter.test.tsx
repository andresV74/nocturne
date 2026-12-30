import React from 'react';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteFooter } from '@/components/SiteFooter';
import { renderWithAtelier } from '@/tests/utils/render';

describe('SiteFooter', () => {
  it('incluye las columnas de navegación con enlaces correctos', () => {
    renderWithAtelier(<SiteFooter />);
    const footer = screen.getByRole('contentinfo');

    expect(within(footer).getByText('Santuarios seleccionados')).toBeInTheDocument();
    expect(within(footer).getByText('Garantías y cuidados')).toBeInTheDocument();
    expect(within(footer).getByText('Concierge a medida')).toBeInTheDocument();

    expect(
      within(footer).getByRole('link', { name: 'The Nocturne V' })
    ).toHaveAttribute('href', '/products/the-nocturne-v');
    expect(
      within(footer).getByRole('link', { name: 'Guía de facturación discreta' })
    ).toHaveAttribute('href', '/discretion');
    expect(
      within(footer).getByRole('link', { name: 'Gaceta editorial' })
    ).toHaveAttribute('href', '/journal');
    expect(
      within(footer).getByRole('link', { name: 'Bolsa Santuario y pago' })
    ).toHaveAttribute('href', '/bag');
    expect(
      within(footer).getByRole('link', { name: 'Consulta privada' })
    ).toHaveAttribute('href', '/contact');
    expect(
      within(footer).getByRole('link', { name: 'Consulta segura' })
    ).toHaveAttribute('href', '/contact');
    expect(
      within(footer).getByRole('link', { name: 'concierge@elanatelier.com' })
    ).toHaveAttribute('href', 'mailto:concierge@elanatelier.com');
  });

  it('muestra la barra legal, redes sociales y copyright', () => {
    renderWithAtelier(<SiteFooter />);
    const footer = screen.getByRole('contentinfo');

    expect(
      within(footer).getByRole('link', { name: 'Privacidad y discreción' })
    ).toHaveAttribute('href', '/discretion');
    expect(
      within(footer).getByRole('link', { name: 'Términos del santuario' })
    ).toHaveAttribute('href', '/discretion');
    expect(within(footer).getByText('Confirmación de mayores de 21 años')).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'Instagram IG' })).toHaveAttribute('href', '/journal');
    expect(within(footer).getByRole('link', { name: 'TikTok TT' })).toHaveAttribute('href', '/journal');
    expect(within(footer).getByRole('link', { name: 'Concierge directo WA' })).toHaveAttribute(
      'href',
      '/contact'
    );
    expect(
      within(footer).getByText('© 2025 Nocturne Velvet. TODOS LOS DERECHOS RESERVADOS.')
    ).toBeInTheDocument();
  });
});
