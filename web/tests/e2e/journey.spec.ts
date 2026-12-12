import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const flight = { id: 1, origin: 'Madrid', destination: 'Roma', departureTime: '2030-06-05T12:00:00Z', finalPrice: 100, basePrice: 100, price: 100, availableSeats: 10, capacity: 180 };

test.beforeEach(async ({ page }) => {
  await page.route('**/api/auth/session', (route) => route.fulfill({ json: { user: { id: 1, name: 'Traveller', email: 'test@example.invalid', isVip: true } } }));
  await page.route('**/api/flights', (route) => route.fulfill({ json: [flight] }));
});
test('searches flights, selects real API seats and sends them to checkout', async ({ page }) => {
  await page.route('**/api/flights/seats?*', (route) => route.fulfill({ json: [
    { number: '1A', supplement: 1800, available: true }, { number: '1B', supplement: 1800, available: false },
  ] }));
  await page.route('**/api/payments/checkout-session', async (route) => {
    expect(route.request().postDataJSON().selectedSeats).toEqual(['1A']);
    await route.fulfill({ json: { checkoutUrl: 'http://localhost:3100/success?session_id=cs_test_example12345' } });
  });
  await page.route('**/api/payments/session?*', (route) => route.fulfill({ json: { status: 'PAID' } }));
  await page.goto('/');
  await page.getByRole('button', { name: 'Elegir vuelo' }).click();
  await expect(page.getByRole('dialog')).toContainText('No se realizan cargos reales');
  await expect(page.getByRole('button', { name: '1B · 18.00 EUR' })).toBeDisabled();
  await page.getByRole('button', { name: '1A · 18.00 EUR' }).click();
  await page.getByRole('button', { name: 'Continuar en Stripe' }).click();
  await expect(page.getByRole('heading', { name: 'Tu reserva está confirmada.' })).toBeVisible();
});
test('never announces success for an unverified session', async ({ page }) => {
  await page.route('**/api/payments/session?*', (route) => route.fulfill({ status: 404, json: { error: 'Not found' } }));
  await page.goto('/success?session_id=cs_test_unknown12345');
  await expect(page.getByRole('status')).toContainText('No se pudo verificar');
  await expect(page.getByRole('heading', { name: 'Tu reserva está confirmada.' })).toHaveCount(0);
});
test('retains language across navigation and reload without hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await expect(page.getByRole('heading', { name: 'Available flights' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Available flights' })).toBeVisible();
  expect(errors).toEqual([]);
});
test('downloads a boarding pass with the correct total', async ({ page }) => {
  await page.route('**/api/bookings/my-bookings', (route) => route.fulfill({ json: [{
    id: 1, bookingReference: 'YA-TEST', status: 'PAID', finalPrice: 100, totalAmount: 21800, currency: 'eur',
    adults: 2, children: 0, infants: 0, selectedSeats: ['1A', '3A'], flight,
  }] }));
  await page.goto('/my-bookings');
  await expect(page.getByText('Total pagado:')).toContainText('218');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar pase PDF' }).click();
  expect((await download).suggestedFilename()).toBe('boarding-pass-YA-TEST.pdf');
  const path = await (await download).path();
  expect(path).not.toBeNull();
  expect((await readFile(path!)).toString('latin1')).toContain('Sin validez para viajar.');
});
test('keeps the mobile booking dialog accessible and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/api/flights/seats?*', (route) => route.fulfill({ json: [
    { number: '1A', supplement: 1800, available: true },
  ] }));
  await page.goto('/');
  const book = page.getByRole('button', { name: 'Elegir vuelo' });
  await book.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('keeps the home free of technical labels and clarifies payment in both languages', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/flights/seats?*', (route) => route.fulfill({ json: [
    { number: '1A', supplement: 1800, available: true },
  ] }));
  await page.goto('/');
  await expect(page.getByRole('main')).not.toContainText(/portfolio|modo de prueba|\bDEMO\b/i);
  await page.getByRole('button', { name: 'Elegir vuelo' }).click();
  await expect(page.getByRole('dialog')).toContainText('No se realizan cargos reales');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await page.getByRole('button', { name: 'Choose flight' }).click();
  await expect(page.getByRole('dialog')).toContainText('No real charges are made');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('preserves instant route filters, available dates and clear action', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('combobox', { name: 'Origen', exact: true }).fill('mád');
  await expect(page.getByRole('heading', { name: 'Roma', exact: true })).toBeVisible();
  await page.getByRole('combobox', { name: 'Destino', exact: true }).fill('Paris');
  await expect(page.getByText('No hay vuelos disponibles para esta búsqueda.')).toBeVisible();
  await page.getByRole('button', { name: 'Limpiar', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Elegir vuelo' })).toBeVisible();
  await page.getByRole('button', { name: '5 jun' }).click();
  await expect(page.getByRole('button', { name: '5 jun' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Elegir vuelo' })).toBeVisible();
});

test('uses real inventory prices for destination cards and filters on selection', async ({ page }) => {
  await page.goto('/');
  const destination = page.getByRole('button', { name: /Destino Roma/ });
  await expect(destination).toContainText('100,00');
  await destination.click();
  await expect(destination).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('combobox', { name: 'Destino', exact: true })).toHaveValue('Roma');
  await expect(page.getByRole('button', { name: 'Elegir vuelo' })).toBeVisible();
});

test('preserves a saved dark theme and toggles back to light across reload', async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('yellow-airline-theme')) localStorage.setItem('yellow-airline-theme', 'dark');
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Activar modo claro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('supports the mobile navigation and keyboard skip link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /Saltar al contenido/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const menu = page.getByRole('button', { name: 'Menú de navegación' });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mobile-navigation').getByRole('button', { name: 'Vuelos', exact: true }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('handles empty inventory and network failures without invented offers', async ({ page }) => {
  await page.route('**/api/flights', (route) => route.fulfill({ json: [] }));
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Elegir vuelo' })).toHaveCount(0);
  await expect(page.locator('.destination-card')).toHaveCount(0);
  await expect(page.getByText('No hay vuelos disponibles para esta búsqueda.')).toHaveCount(2);
  await page.route('**/api/flights', (route) => route.fulfill({ status: 503, json: { error: 'Unavailable' } }));
  await page.reload();
  await expect(page.getByRole('alert').filter({ hasText: 'No pudimos cargar los vuelos.' })).toHaveCount(2);
  await expect(page.locator('.destination-card')).toHaveCount(0);
});

test('keeps account screens responsive at narrow widths in both languages', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/login');
  await expect(page.getByRole('button', { name: 'Entrar en mi cuenta' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await page.getByRole('contentinfo').getByRole('link', { name: 'Join Yellow Gold' }).click();
  await expect(page.getByRole('button', { name: 'Create my account' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('keeps four destinations and flight rows within the viewport across themes and languages', async ({ page }) => {
  await page.route('**/api/flights', (route) => route.fulfill({ json: ['Roma', 'París', 'Barcelona', 'Madrid'].map((destination, index) => ({
    ...flight, id: index + 1, destination, origin: index === 3 ? 'Barcelona' : 'Madrid',
  })) }));
  await page.goto('/');
  await expect(page.locator('.destination-card')).toHaveCount(4);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Spanish light theme at ${width}px`).toBe(true);
  }
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await page.getByRole('button', { name: 'Enable dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `English dark theme at ${width}px`).toBe(true);
  }
});
