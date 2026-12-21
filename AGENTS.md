# AGENTS.md — QAClub.io Runnable Examples

This repository holds **real, verified, runnable code examples** for articles published on **[QAClub.io](https://qaclub.io)**.

## Repository Structure

```text
qaclub-examples/
├── playwright-ts/      # Shared Playwright + TypeScript framework (UI & API) — single package.json
├── java-selenium/      # Shared Java + Selenium 4 + JUnit 5 framework — single pom.xml
├── python-playwright/  # Shared Python + pytest + Playwright framework — single pyproject.toml
├── standalone/         # Escape hatch for one-off stacks (Cucumber BDD, TestNG, Docker, etc.)
├── scripts/            # Scaffolding script (node scripts/new-example.mjs <stack> <slug>)
└── .github/workflows/  # Ad-hoc only (workflow_dispatch) — do not add auto-triggers unless asked
```

## Rules for Adding or Updating Examples

1. **Follow the shared per-stack framework:**
   - Playwright TS: import `{ test, expect }` from `../../src/fixtures/base.fixture` and place each article in `playwright-ts/tests/<slug>/`.
   - Java Selenium: place each article in `java-selenium/src/test/java/qaclub/<articlepackage>/` extending `qaclub.TestBase`.
   - Python Playwright: place each article in `python-playwright/tests/<slug>/` using shared `conftest.py` and `src/pages/base_page.py`.
   - Use `standalone/` only when a different runner/toolchain would pollute the shared framework.
2. **Keep shared `core` lean and stable:** put article-specific fixtures, page objects, mocks, and `test.use(...)` overrides inside the article's own folder.
3. **Prefer deterministic local fixtures:** use local HTML files or mocks instead of placeholder URLs (`example.com`) or fragile third-party sites.
4. **Verify before finishing:** run the tests and typecheck/build for the modified stack, and verify API behavior against official documentation.
5. **Document & index:** include a concise `README.md` inside each article folder (problem solved, QAClub.io link, exact single-command run instruction) and add a row to the root `README.md` catalog.
6. **Keep blog media out of this repo:** do **not** commit blog prose, cover images, or stitched editorial screenshots here. Those belong in the `qaclub` Astro repo (local scratch files go in gitignored `article-assets/`).
7. **Keep CI ad-hoc:** `.github/workflows/verify-examples.yml` is intentionally `workflow_dispatch` only. Do not enable push/PR/schedule triggers unless explicitly requested.
