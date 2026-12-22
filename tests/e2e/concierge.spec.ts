import { test, expect } from '@playwright/test';

test.describe('Concierge privado', () => {
  test('muestra la información del servicio y valida el formulario', async ({ page }) => {
    await page.goto('/concierge');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Consultas discretas' })
    ).toBeVisible();
    await expect(page.getByText('Respuesta cifrada en 24 horas')).toBeVisible();

    const submit = page.getByRole('button', { name: 'Enviar consulta privada' });
    await submit.click();
    await expect(
      page.getByRole('alert').getByText('Introduce tu nombre o seudónimo preferido.')
    ).toBeVisible();

    await page.getByLabel('Nombre').fill('A. Vance');
    await page.getByLabel('Correo electrónico').fill('privado@dominio.com');
    await page.getByLabel('Mensaje').fill('Me gustaría recibir orientación privada.');
    await submit.click();
    await expect(
      page.getByText('Confirma los términos de comunicación discreta para continuar.')
    ).toBeVisible();

    await page.getByLabel(/Acepto la Política de Privacidad/).check();
    await submit.click();

    await expect(page.getByRole('heading', { name: 'Consulta recibida' })).toBeVisible();
    await expect(page.getByText(/Gracias, A. Vance/)).toBeVisible();
    await expect(page.getByText('privado@dominio.com')).toBeVisible();

    await page.getByRole('button', { name: 'Enviar otra consulta' }).click();
    await expect(page.getByRole('button', { name: 'Enviar consulta privada' })).toBeVisible();
  });
});
