import { test, expect } from '@playwright/test';

test('example scenario', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
