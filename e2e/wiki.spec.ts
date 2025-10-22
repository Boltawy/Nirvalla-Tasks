import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');
  await page.getByRole('link', { name: 'Deutsch 3.056.000+ Artikel' }).click();
  await page.getByRole('link', { name: 'Religion' }).click();
  await page.getByRole('link', { name: 'Gesellschaft' }).click();
  await page.getByTitle('Portal:Psychologie').click();
  await page.getByRole('radio', { name: 'Dunkel' }).check();
  await page.getByRole('searchbox', { name: 'Wikipedia durchsuchen' }).click();
  await page.getByRole('combobox', { name: 'Wikipedia durchsuchen' }).fill('Hilf mir');
  await page.getByRole('link', { name: 'Hilf mir doch! deutsche' }).click();
  await expect(page).toHaveTitle('Hilf mir doch! - Wikipedia');
});