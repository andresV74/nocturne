import React from 'react';
import { describe, expect, it } from 'vitest';
import RootLayout, { metadata } from '@/app/layout';
import HomePage from '@/app/page';

describe('layout raíz', () => {
  it('declara el idioma español en el documento', () => {
    const element = RootLayout({ children: <div>contenido</div> });

    expect(element.type).toBe('html');
    expect(element.props.lang).toBe('es');
  });

  it('define metadatos en español para SEO y redes sociales', () => {
    expect(metadata.title).toBe(
      'Nocturne Velvet — Bienestar íntimo seleccionado y objetos escultóricos'
    );
    expect(metadata.description).toContain('santuario elevado de dispositivos de bienestar');
    expect(metadata.openGraph?.title).toBe(metadata.title);
    expect(metadata.twitter?.title).toBe(metadata.title);
  });

  it('la página de inicio renderiza el escaparate', () => {
    const element = HomePage();
    expect(element).toBeTruthy();
  });
});
