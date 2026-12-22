import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('combina clases condicionales y descarta valores falsy', () => {
    expect(cn('p-2', 'text-sm', false && 'hidden', undefined, null)).toBe('p-2 text-sm');
  });

  it('resuelve conflictos de Tailwind quedándose con la última clase', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
    expect(cn('text-sm', 'text-lg')).toBe('text-lg');
  });

  it('acepta objetos con booleanos', () => {
    expect(cn({ activo: true, oculto: false }, 'rounded')).toBe('activo rounded');
  });
});
