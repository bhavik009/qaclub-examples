import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, expect } from '../../src/fixtures/base.fixture';

const fixturesDir = path.join(__dirname, 'fixtures');
const sessionTimeoutUrl = pathToFileURL(path.join(fixturesDir, 'session-timeout.html')).href;
const trialBannerUrl = pathToFileURL(path.join(fixturesDir, 'trial-banner.html')).href;

test.describe("Playwright's Clock API for Time-Dependent UI", () => {
  test('fastForward checks the exact 15-minute session timeout boundary', async ({ page }) => {
    const startTime = new Date('2026-12-21T10:00:00Z');
    // Install and pause before navigation so real wall-clock time never leaks into assertions.
    await page.clock.install({ time: startTime });
    await page.clock.pauseAt(startTime);
    await page.goto(sessionTimeoutUrl);

    // Jump 14 minutes: still before the 15-minute threshold
    await page.clock.fastForward('14:00');
    await expect(page.getByText('Your session is about to expire')).toBeHidden();

    // One more minute crosses the exact 15-minute boundary
    await page.clock.fastForward('01:00');
    await expect(page.getByText('Your session is about to expire')).toBeVisible();
  });

  test('runFor fires every intermediate interval tick (unlike fastForward)', async ({ page }) => {
    const startTime = new Date('2026-12-21T10:00:00Z');
    await page.clock.install({ time: startTime });
    await page.clock.pauseAt(startTime);
    await page.goto(sessionTimeoutUrl);

    // fastForward fires due timers at most once per jump:
    // jumping 15 minutes at once triggers only 1 interval callback.
    await page.clock.fastForward('15:00');
    await expect(page.locator('#poll-count')).toHaveText('1');

    // runFor ticks through every scheduled interval callback:
    // another 15 minutes at a 5-minute interval adds 3 more polls (1 + 3 = 4).
    await page.clock.runFor('15:00');
    await expect(page.locator('#poll-count')).toHaveText('4');
  });

  test('setFixedTime pins Date for date-dependent UI across UTC boundaries', async ({ page }) => {
    // Use an explicit UTC timestamp ('Z') so results never shift across CI timezones.
    await page.clock.setFixedTime(new Date('2026-12-31T23:59:00Z'));
    await page.goto(trialBannerUrl);

    await expect(page.getByText('Your trial ends today')).toBeVisible();
  });

  test('setFixedTime shows expired state immediately after midnight UTC', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2027-01-01T00:01:00Z'));
    await page.goto(trialBannerUrl);

    await expect(page.getByText('Your trial has expired')).toBeVisible();
  });
});
