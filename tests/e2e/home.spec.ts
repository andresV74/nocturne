import { test, expect } from '@playwright/test';

test.describe('Portada', () => {
  test('carga en español con el hero, la colección y las secciones editoriales', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(
      page.getByRole('heading', { level: 1, name: /Intimidad seleccionada/i })
    ).toBeVisible();
    await expect(page.getByText('Placer esculpido.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'El archivo escultórico' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'El arte de la discreción total' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Portales rituales seleccionados' })
    ).toBeVisible();
    await expect(page).toHaveTitle(/Nocturne Velvet/);
  });

  test('filtra la colección y añade un producto rápido a la bolsa', async ({ page }) => {
    await page.goto('/');

    const main = page.locator('main');

    const bagCount = page.locator('#bag-count');
    await expect(bagCount).toHaveText('2');

    await page.getByRole('tab', { name: 'Todas las formas (8)' }).click();
    await expect(main.getByRole('link', { name: 'THE NOCTURNE V', exact: true })).toBeVisible();

    await page.getByRole('tab', { name: 'Elixires y seda' }).click();
    await expect(main.getByRole('link', { name: 'NECTAR BOTANICA', exact: true })).toBeVisible();
    await expect(main.getByRole('link', { name: 'AURA WAVE', exact: true })).toHaveCount(0);

    await page.getByRole('tab', { name: 'Selección (4)' }).click();
    await page.getByRole('button', { name: 'Añadir rápido a la bolsa' }).first().click();

    await expect(bagCount).toHaveText('3');
    await expect(page.getByText('The Aura Wave añadido a la bolsa confidencial')).toBeVisible();
  });

  test('alterna entre edición clara y oscura', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Cambiar a edición oscura' }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(
      page.getByRole('button', { name: 'Cambiar a edición clara' })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Cambiar a edición clara' }).click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });

  test('abre y muestra el protocolo de discreción', async ({ page }) => {
    await page.goto('/');

    await page
      .getByRole('button', { name: 'Leer protocolo de discreción' })
      .click();
    const dialog = page.getByRole('dialog', { name: 'Protocolo de discreción' });
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('heading', { name: 'Protocolo de discreción de ÉLAN' })
    ).toBeVisible();

    await dialog.getByRole('button', { name: 'Cerrar', exact: true }).click();
    await expect(dialog).toHaveCount(0);
  });
});
