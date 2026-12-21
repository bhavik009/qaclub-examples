# Playwright + TypeScript Examples (UI & API)

Shared corporate-style Playwright + TypeScript framework for **[QAClub.io](https://qaclub.io)** articles.

## One-Time Setup

```bash
cd playwright-ts
npm install
npx playwright install chromium
```

## Running Examples

```bash
# Run a single article's example folder
npx playwright test tests/<article-slug>

# Run with visible browser
npx playwright test tests/<article-slug> --headed

# Run all API-tagged examples
npm run test:api

# Run the entire suite
npm test
```

## Layout

```text
playwright-ts/
├── src/
│   ├── fixtures/base.fixture.ts   # Shared Playwright fixture entrypoint
│   ├── pages/base.page.ts         # Lean BasePage
│   └── utils/env.ts               # Shared utilities
└── tests/
    └── <article-slug>/            # One self-contained feature folder per blog post
        ├── README.md              # Problem solved + QAClub.io article link + run cmd
        └── *.spec.ts              # Uses test.use(...) for article-specific config
```
