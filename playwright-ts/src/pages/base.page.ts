import type { Page } from '@playwright/test';

/**
 * Minimal BasePage shared across Playwright TypeScript examples.
 * Keep only truly universal navigation/utility helpers here so article
 * examples remain decoupled and easy to read.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async open(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async title(): Promise<string> {
    return this.page.title();
  }
}
