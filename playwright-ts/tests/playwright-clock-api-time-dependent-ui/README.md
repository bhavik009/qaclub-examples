# Stop Waiting in Tests: Playwright's Clock API for Time-Dependent UI

> **Blog Post:** [QAClub.io — Playwright's Clock API for Time-Dependent UI](https://qaclub.io)

## Problem Solved

Time-dependent UI features — session timeout warnings, polling intervals, countdowns, and date-based banners — make tests slow when you wait in real time and flaky when you shorten timeouts or use `page.waitForTimeout()`.

This self-contained example demonstrates how to control browser time deterministically with Playwright's built-in `page.clock` API:

- **`install()` + `fastForward()`**: Jump across the exact 15-minute session timeout boundary (hidden at `14:00`, visible at `15:00`) in milliseconds.
- **`fastForward()` vs. `runFor()`**: Prove why `fastForward()` fires due timers **at most once** per jump, whereas `runFor()` ticks through **every** intermediate `setInterval` callback.
- **`setFixedTime()`**: Pin `Date` using an explicit UTC timestamp (`Z`) so date-dependent UI behaves identically across local machines and CI runners.

## Prerequisites

- Node.js 20+
- One-time setup in `playwright-ts/` (`npm install && npx playwright install chromium`)

## Run This Example

```bash
cd playwright-ts
npx playwright test tests/playwright-clock-api-time-dependent-ui
```

## What's Inside

- `clock-api.spec.ts` — 4 runnable Playwright tests covering `install`, `fastForward`, `runFor`, and `setFixedTime`.
- `fixtures/session-timeout.html` — Local demo page with a 15-minute `setTimeout` warning and a 5-minute `setInterval` poller.
- `fixtures/trial-banner.html` — Local demo page computing trial status against `2026-12-31` UTC.
