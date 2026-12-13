// Fumaça: cada exercício carrega e posa em 3 posições sem erro; as abas e o calendário funcionam.
import { test, expect } from '@playwright/test';

test('todos os exercícios animam sem erro', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/'); await page.waitForFunction(() => (window as any).__app?.viewer);
  const ids: string[] = await page.evaluate(() => (window as any).__app.ids);
  expect(ids.length).toBeGreaterThanOrEqual(45);
  for (const id of ids) {
    await page.evaluate(i => (window as any).__app.show(i), id);
    for (const u of [0, .5, 1]) await page.evaluate(u => (window as any).__app.viewer.setU(u), u);
  }
  expect(errors).toEqual([]);
});

test('calendário em ciclos e aba de alimentação', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('#weeks button')).toHaveCount(5);
  await page.click('#cnext'); await expect(page.locator('#clabel')).toContainText('Ciclo 2');
  await page.click('#tabs button[data-tab="comida"]'); await expect(page.locator('.meal')).toHaveCount(5);
  await page.locator('.meal').first().click(); await expect(page.locator('#sheet')).toBeVisible();
  expect(errors).toEqual([]);
});
