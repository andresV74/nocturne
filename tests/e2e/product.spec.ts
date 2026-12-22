import { test, expect } from '@playwright/test';

test.describe('Detalle de producto', () => {
  test('muestra toda la información editorial y técnica del producto', async ({ page }) => {
    await page.goto('/products/the-nocturne-v');

    await expect(
      page.getByRole('heading', { level: 1, name: 'The Nocturne V' })
    ).toBeVisible();
    await expect(page.getByText('$220').first()).toBeVisible();
    await expect(page.getByText('Escultura vibracional de doble armónico')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Objetos Santuario complementarios' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Diseñado para perdurar y ser discreto' })
    ).toBeVisible();
    await expect(page).toHaveTitle('The Nocturne V — Nocturne Velvet');
  });

  test('cambia de acabado, añade a la bolsa y abre el drawer', async ({ page }) => {
    await page.goto('/products/the-nocturne-v');

    await page.getByRole('button', { name: 'Berenjena intenso' }).click();
    await page.getByRole('button', { name: 'Añadir a la Bolsa Santuario' }).click();

    const dialog = page.getByRole('dialog', { name: 'Bolsa Santuario' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('The Nocturne V').first()).toBeVisible();
    await expect(dialog.getByText('Berenjena intenso').first()).toBeVisible();
    await expect(page.locator('#bag-count')).toHaveText('3');
  });

  test('cambia la galería a la tarjeta de embalaje y alterna favoritos', async ({ page }) => {
    await page.goto('/products/aura-wave');

    await page.getByRole('button', { name: /Embalaje/ }).first().click();
    await expect(page.getByText('Paquete Santuario de doble ciego')).toBeVisible();
    await expect(page.getByText('Descriptor: EL-STUDIO SERVICES')).toBeVisible();

    await expect(page.getByRole('button', { name: 'Quitar de guardados' })).toBeVisible();
    await page.getByRole('button', { name: 'Quitar de guardados' }).click();
    await expect(page.getByRole('button', { name: 'Guardar objeto' })).toBeVisible();
  });

  test('muestra objetos complementarios que enlazan a otros productos', async ({ page }) => {
    await page.goto('/products/nectar-botanica');

    await expect(page.getByText('Botánico silencioso')).toBeVisible();
    await page
      .getByRole('heading', { name: 'Objetos Santuario complementarios' })
      .scrollIntoViewIfNeeded();
    const companion = page
      .locator('section')
      .filter({ hasText: 'Objetos Santuario complementarios' })
      .getByRole('link')
      .first();
    await companion.click();
    await expect(page).toHaveURL(/\/products\//);
  });
});
