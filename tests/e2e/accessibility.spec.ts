import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  { path: '/', name: 'portada' },
  { path: '/products/the-nocturne-v', name: 'detalle The Nocturne V' },
  { path: '/bag', name: 'bolsa' },
  { path: '/concierge', name: 'concierge' },
  { path: '/discretion', name: 'discreción' },
  { path: '/journal', name: 'diario' },
];

for (const { path, name } of pages) {
  test(`la página "${name}" no tiene infracciones de accesibilidad`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
