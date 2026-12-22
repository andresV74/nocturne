import React from 'react';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JournalPage from '@/app/journal/page';
import { renderWithAtelier } from '@/tests/utils/render';

describe('JournalPage', () => {
  it('muestra la gaceta editorial y sus tres monografías', () => {
    renderWithAtelier(<JournalPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Notas sobre sensualidad consciente' })
    ).toBeInTheDocument();
    expect(screen.getByText('Gaceta editorial')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);

    expect(
      screen.getByRole('heading', { name: 'Diseñar por debajo del umbral de la quietud' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Objetos que merecen un pedestal de travertino' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Rosa damascena prensada en frío y escualano vegetal' })
    ).toBeInTheDocument();
  });

  it('enlaza cada monografía con su producto correspondiente', () => {
    renderWithAtelier(<JournalPage />);

    expect(
      screen.getByRole('link', { name: 'Examinar The Nocturne V' })
    ).toHaveAttribute('href', '/products/the-nocturne-v');
    expect(
      screen.getByRole('link', { name: 'Examinar The Serena Alabaster' })
    ).toHaveAttribute('href', '/products/the-serena-alabaster');
    expect(screen.getByRole('link', { name: 'Explorar Nectar Botanica' })).toHaveAttribute(
      'href',
      '/products/nectar-botanica'
    );
  });
});
