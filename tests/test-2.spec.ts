import { test, expect } from '@playwright/test';

test('search without triggering captcha', async ({ page }) => {
  // Запуск з більш «людськими» параметрами
  await page.goto('https://rozetka.com.ua/', { waitUntil: 'domcontentloaded' });

  // Дрібна пауза, імітація реальної поведінки користувача
  await page.waitForTimeout(1000);

  const input = page.getByTestId('search-suggest-input');
  await input.click();
  await page.waitForTimeout(1500);
  await input.fill('FPV дрон');

  await page.waitForTimeout(1500);
  await page.getByTestId('search-suggest-submit').click();

  await expect(page).toHaveURL(/search/);
});
