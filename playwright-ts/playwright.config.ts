import { defineConfig, devices } from '@playwright/test';

/**
 * Lean, shared Playwright configuration for QAClub.io examples.
 *
 * Guidelines:
 * - Keep global defaults minimal and stable.
 * - Put article-specific overrides (baseURL, storageState, viewport, extraHTTPHeaders)
 *   inside that article's spec using `test.use({ ... })`.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
