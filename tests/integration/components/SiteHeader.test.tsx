import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { usePathname } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { SanctuaryDrawers } from '@/components/SanctuaryDrawers';
import { renderWithAtelier } from '@/tests/utils/render';

describe('SiteHeader', () => {
  it('muestra la navegación principal y marca el enlace activo según la ruta', () => {
    vi.mocked(usePathname).mockReturnValue('/concierge');
    renderWithAtelier(<SiteHeader />);

    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    expect(nav).toBeInTheDocument();

    const links = screen.getAllByRole('link', { name: 'Concierge' });
    expect(links[0]).toHaveAttribute('href', '/concierge');
    expect(links[0].className).toContain('text-primary');
    expect(screen.getByRole('link', { name: 'Colección' })).toHaveAttribute('href', '/#collection');
    expect(screen.getByRole('link', { name: 'Discreción' })).toHaveAttribute('href', '/discretion');
  });

  it('muestra los contadores iniciales de bolsa y favoritos', () => {
    renderWithAtelier(<SiteHeader />);

    expect(screen.getByRole('button', { name: /Bolsa Santuario/ })).toHaveTextContent('2');
    const wishlistButton = screen.getByRole('button', { name: /Lista de favoritos/ });
    expect(wishlistButton).toHaveTextContent('2');
    expect(screen.getByText(/Embalaje 100 % discreto/)).toBeInTheDocument();
  });

  it('abre los paneles de búsqueda, favoritos y bolsa', async () => {
    const user = userEvent.setup();
    renderWithAtelier(
      <>
        <SiteHeader />
        <SanctuaryDrawers />
      </>
    );

    await user.click(screen.getByRole('button', { name: 'Buscar en el archivo' }));
    expect(
      screen.getByPlaceholderText('Busca dispositivos escultóricos, elixires botánicos, materiales...')
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cerrar búsqueda' }));

    await user.click(screen.getByRole('button', { name: /Lista de favoritos/ }));
    expect(screen.getByRole('heading', { name: 'Objetos guardados' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cerrar favoritos' }));

    await user.click(screen.getByRole('button', { name: /Bolsa Santuario/ }));
    expect(screen.getByRole('heading', { name: 'Selección Santuario' })).toBeInTheDocument();
  });

  it('alterna entre edición clara y oscura', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<SiteHeader />);

    const themeButton = screen.getByRole('button', { name: 'Cambiar a edición oscura' });
    await user.click(themeButton);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(
      screen.getByRole('button', { name: 'Cambiar a edición clara' })
    ).toBeInTheDocument();
  });

  it('abre y cierra el menú móvil', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<SiteHeader />);

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
    expect(screen.getByRole('navigation', { name: 'Navegación móvil' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Bolsa Santuario (2)' })).toHaveAttribute('href', '/bag');
    expect(screen.getByRole('button', { name: 'Guardados (2)' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cerrar menú' }));
    expect(screen.queryByRole('navigation', { name: 'Navegación móvil' })).not.toBeInTheDocument();
  });
});
