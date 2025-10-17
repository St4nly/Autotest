import { Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://fpvua.com/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async search(productName: string) {
    // Знаходимо поле пошуку через CSS або placeholder
    const searchInput = this.page.locator('input[placeholder="Я шукаю..."]');

    // Очікуємо, поки поле стане видимим
    await expect(searchInput).toBeVisible({ timeout: 10000 });

    // Клікаємо та вводимо текст
    await searchInput.click();
    await searchInput.fill(productName);

    // Натискаємо Enter для запуску пошуку
    await this.page.keyboard.press('Enter');

    // Очікуємо, поки з'явиться блок з результатами
    const firstItem = this.page.locator('.single-product').first();
    await firstItem.waitFor({ state: 'visible', timeout: 20000 });
  }

  async openFirstProduct() {
    const firstItem = this.page.locator('.single-product').first();
    await firstItem.waitFor({ state: 'visible', timeout: 20000 });

    await firstItem.click();
  }
}
