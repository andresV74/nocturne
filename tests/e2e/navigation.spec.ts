import { test, expect } from '@playwright/test';

test.describe('Navegación', () => {
  test('navega por los enlaces principales en escritorio', async ({ page, isMobile }) => {
    test.skip(isMobile, 'La barra de navegación de escritorio se oculta en móvil');
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: 'Navegación principal' });
    await nav.getByRole('link', { name: 'Nocturne V' }).click();
    await expect(page).toHaveURL(/\/products\/the-nocturne-v$/);
    await expect(page.getByRole('heading', { level: 1, name: 'The Nocturne V' })).toBeVisible();

    await nav.getByRole('link', { name: 'Discreción' }).click();
    await expect(page).toHaveURL(/\/discretion$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'El protocolo de discreción de ÉLAN' })
    ).toBeVisible();

    await nav.getByRole('link', { name: 'Concierge' }).click();
    await expect(page).toHaveURL(/\/concierge$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Consultas discretas' })).toBeVisible();
  });

  test('navega mediante el menú móvil', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'El menú móvil solo se muestra en viewports pequeños');
    await page.goto('/');

    await page.getByRole('button', { name: 'Abrir menú' }).click();
    const mobileNav = page.getByRole('navigation', { name: 'Navegación móvil' });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole('link', { name: 'Serena' }).click();
    await expect(page).toHaveURL(/\/products\/the-serena-alabaster$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'The Serena Alabaster' })
    ).toBeVisible();
  });

  test('busca en el archivo desde el modal de búsqueda', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Buscar en el archivo' }).click();
    const dialog = page.getByRole('dialog', { name: 'Buscar en el archivo' });
    const input = dialog.getByPlaceholder(
      'Busca dispositivos escultóricos, elixires botánicos, materiales...'
    );
    await expect(input).toBeVisible();

    await input.fill('nocturne');
    await expect(dialog.getByRole('link', { name: /The Nocturne V/ })).toBeVisible();
    await expect(dialog.getByRole('link', { name: /The Aura Wave/ })).toHaveCount(0);

    await input.fill('zzzz');
    await expect(dialog.getByText(/Ningún objeto Santuario coincide/)).toBeVisible();

    await input.fill('nocturne');
    await dialog.getByRole('link', { name: /The Nocturne V/ }).click();
    await expect(page).toHaveURL(/\/products\/the-nocturne-v$/);
  });

  test('abre la bolsa desde la cabecera y continúa al pago', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Bolsa Santuario' }).click();
    const dialog = page.getByRole('dialog', { name: 'Bolsa Santuario' });
    await expect(dialog.getByRole('heading', { name: 'Selección Santuario' })).toBeVisible();
    await expect(dialog.getByText('The Serena Alabaster')).toBeVisible();

    await dialog.getByRole('link', { name: 'Continuar al pago discreto' }).click();
    await expect(page).toHaveURL(/\/bag$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Bolsa Santuario' })).toBeVisible();
  });

  test('gestiona la lista de favoritos en escritorio', async ({ page, isMobile }) => {
    test.skip(isMobile, 'El acceso a favoritos se oculta en la cabecera móvil');
    await page.goto('/');

    await page.getByRole('button', { name: 'Lista de favoritos' }).click();
    const dialog = page.getByRole('dialog', { name: 'Objetos guardados' });
    await expect(dialog.getByRole('heading', { name: 'Objetos guardados' })).toBeVisible();
    await expect(dialog.getByText('The Nocturne V')).toBeVisible();

    await dialog.getByRole('button', { name: 'Mover a la bolsa' }).first().click();
    await expect(page.locator('#bag-count')).toHaveText('3');
    await expect(page.getByRole('heading', { name: 'Selección Santuario' })).toBeVisible();
  });

  test('navega al diario y al pie de página', async ({ page }) => {
    await page.goto('/');

    const footer = page.getByRole('contentinfo');
    await footer.getByRole('link', { name: 'Gaceta editorial' }).click();
    await expect(page).toHaveURL(/\/journal$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Notas sobre sensualidad consciente' })
    ).toBeVisible();
  });
});
