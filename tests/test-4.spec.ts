import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rc-store.com.ua/');
  await page.getByRole('textbox', { name: 'Знайдіть свої товари тут' }).click();
  await page.getByRole('textbox', { name: 'Знайдіть свої товари тут' }).fill('FPV дрон');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByText('FPV Дрон 10 Дюймів').click();
});
