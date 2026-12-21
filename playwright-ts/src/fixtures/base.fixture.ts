import { test as base, expect } from '@playwright/test';

/**
 * Shared Playwright test entrypoint for QAClub.io examples.
 *
 * Import `{ test, expect }` from this file in article specs so all examples
 * follow a real-world corporate fixture architecture.
 *
 * Keep this file intentionally lean — put article-specific fixtures inside
 * `tests/<article-slug>/`.
 */
export const test = base.extend<{
  // Add universal, cross-article fixtures here as the framework grows
}>({});

export { expect };
