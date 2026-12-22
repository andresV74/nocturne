import { describe, expect, it } from 'vitest';
import { HERO_MEDIA, PRODUCTS, getProductBySlug } from '@/lib/catalog';

describe('catálogo de productos', () => {
  it('expone los medios destacados esperados', () => {
    expect(Object.keys(HERO_MEDIA).sort()).toEqual(
      ['auraWave', 'nocturneObsidian', 'ritualSanctuary', 'serenaAlabaster'].sort()
    );
    for (const media of Object.values(HERO_MEDIA)) {
      expect(media).toBeTruthy();
    }
  });

  it('tiene slugs únicos', () => {
    const slugs = PRODUCTS.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('contiene ocho productos con datos completos y coherentes', () => {
    expect(PRODUCTS).toHaveLength(8);

    for (const product of PRODUCTS) {
      expect(product.slug).toMatch(/^[a-z0-9-]+$/);
      expect(product.displayTitle.length).toBeGreaterThan(0);
      expect(product.subtitle.length).toBeGreaterThan(0);
      expect(product.shortDesc.length).toBeGreaterThan(0);
      expect(product.editorialDescription.length).toBeGreaterThan(0);
      expect(product.secondaryDescription.length).toBeGreaterThan(0);
      expect(product.imageAlt.length).toBeGreaterThan(0);
      expect(product.materialLabel.length).toBeGreaterThan(0);
      expect(product.specHighlight.length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(0);
      expect(product.resonanceBarPercent).toBeGreaterThanOrEqual(0);
      expect(product.resonanceBarPercent).toBeLessThanOrEqual(100);
      expect(product.acousticDb).toBeGreaterThanOrEqual(0);
      expect(product.finishes.length).toBeGreaterThan(0);
      expect(product.gallery).toHaveLength(4);
      expect(product.specColumns).toHaveLength(3);
      expect(product.image).toBeTruthy();

      for (const finish of product.finishes) {
        expect(finish.name.length).toBeGreaterThan(0);
        expect(finish.swatchClass.length).toBeGreaterThan(0);
      }

      for (const column of product.specColumns) {
        expect(column.items.length).toBeGreaterThan(0);
        for (const item of column.items) {
          expect(item.heading.length).toBeGreaterThan(0);
          expect(item.detail.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('getProductBySlug devuelve el producto correcto o undefined', () => {
    expect(getProductBySlug('the-nocturne-v')?.displayTitle).toBe('The Nocturne V');
    expect(getProductBySlug('aura-wave')?.price).toBe(185);
    expect(getProductBySlug('no-existe')).toBeUndefined();
  });

  it('mantiene los cuatro productos destacados en la portada', () => {
    const featured = PRODUCTS.filter((product) => product.featuredOnHome);
    expect(featured).toHaveLength(4);
    expect(featured.map((product) => product.slug)).toEqual([
      'aura-wave',
      'solace-arch',
      'velour-touch',
      'nectar-botanica',
    ]);
  });
});
