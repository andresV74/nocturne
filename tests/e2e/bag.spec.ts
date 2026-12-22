import { test, expect } from '@playwright/test';

test.describe('Bolsa y pago', () => {
  test('muestra la bolsa por defecto y permite ajustar cantidades y eliminar artículos', async ({
    page,
  }) => {
    await page.goto('/bag');

    const main = page.locator('main');
    await expect(page.getByRole('heading', { level: 1, name: 'Bolsa Santuario' })).toBeVisible();
    await expect(main.getByRole('link', { name: 'The Serena Alabaster', exact: true })).toBeVisible();
    await expect(main.getByText('Botanical Intimate Elixir')).toBeVisible();
    await expect(main.getByText('2 ARTÍCULOS')).toBeVisible();

    await page
      .getByRole('button', { name: 'Aumentar cantidad de The Serena Alabaster' })
      .click();
    await expect(main.getByText('3 ARTÍCULOS')).toBeVisible();
    await expect(main.getByText('$508').first()).toBeVisible();

    await page.getByRole('button', { name: 'Quitar' }).first().click();
    await expect(main.getByText('The Serena Alabaster')).toHaveCount(0);

    await page.getByRole('button', { name: 'Quitar' }).first().click();
    await expect(page.getByText('Tu Bolsa Santuario está vacía')).toBeVisible();

    await page.getByRole('button', { name: 'Completar pedido privado' }).click();
    await expect(
      page.getByText('Tu Bolsa Santuario está vacía. Añade un objeto antes de completar el pago.')
    ).toBeVisible();
  });

  test('valida el formulario y completa un pedido privado', async ({ page }) => {
    await page.goto('/bag');

    const submit = page.getByRole('button', { name: 'Completar pedido privado' });
    await submit.click();
    await expect(
      page.getByText(
        'Introduce una dirección de correo válida para el seguimiento cifrado del mensajero.'
      )
    ).toBeVisible();

    await page.getByLabel(/Correo electrónico/).fill('cliente@ejemplo.com');
    await submit.click();
    await expect(
      page.getByText(
        'Completa el nombre o seudónimo del destinatario, la dirección y la ciudad.'
      )
    ).toBeVisible();

    await page.getByLabel(/Nombre o seudónimo/).fill('A. Vance');
    await page.getByLabel('Dirección').fill('Calle Mercer 412, suite 4B');
    await page.getByLabel(/Ciudad y código postal/).fill('Nueva York, NY 10013');

    await page.getByText('Caja de recuerdo de lino sin marca').click();
    await expect(page.getByText('$303')).toBeVisible();

    await page.getByRole('button', { name: 'Transferencia privada' }).click();
    await submit.click();

    const dialog = page.getByRole('dialog', { name: 'Pedido privado confirmado' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/Referencia EA-/)).toBeVisible();
    await expect(dialog.getByText(/Caja de recuerdo de lino belga/)).toBeVisible();
    await expect(dialog.getByText(/mediante Transferencia privada/)).toBeVisible();
    await expect(dialog.getByText('Descriptor de facturación: EA STUDIO HOLDINGS')).toBeVisible();

    await dialog.getByRole('link', { name: 'Volver al Atelier' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
