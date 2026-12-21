# QAClub.io — Runnable Code Examples

Real, runnable, problem-solving code examples accompanying articles on **[QAClub.io](https://qaclub.io)**.

Unlike blogs with isolated pseudo-code snippets, every stack here follows a **real-world corporate test framework** (shared fixtures, `BasePage`, `TestBase`, `conftest.py`, utilities) with each blog post cleanly isolated in its own feature folder — install once per stack, then run any article's example with a single command.

---

## Examples Catalog

| Problem / Topic | Stack | Location | Run Command | Article |
| :--- | :--- | :--- | :--- | :--- |
| Selenium 4 Relative Locators | Java / Selenium 4 / JUnit 5 | [RelativeLocatorsTest.java](./java-selenium/src/test/java/qaclub/RelativeLocatorsTest.java) | `cd java-selenium && mvn test -Dtest=RelativeLocatorsTest` | [QAClub.io](https://qaclub.io) |
| HTTP Redirect Verification | Java / Selenium 4 / JUnit 5 | [HttpRedirects.java](./java-selenium/src/test/java/qaclub/HttpRedirects.java) | `cd java-selenium && mvn test -Dtest=HttpRedirects` | [QAClub.io](https://qaclub.io) |
| Clock API for Time-Dependent UI | Playwright / TypeScript | [playwright-clock-api-time-dependent-ui](./playwright-ts/tests/playwright-clock-api-time-dependent-ui) | `cd playwright-ts && npx playwright test tests/playwright-clock-api-time-dependent-ui` | [QAClub.io](https://qaclub.io) |

---

## Repository Structure

```text
qaclub-examples/
├── playwright-ts/        # Shared Playwright + TypeScript framework (UI & API) — single package.json
├── java-selenium/        # Shared Java + Selenium 4 + JUnit 5 framework — single pom.xml
├── python-playwright/    # Shared Python + pytest + Playwright framework — single pyproject.toml
├── standalone/           # Escape hatch for one-off stacks (Cucumber BDD, TestNG, Docker, etc.)
├── scripts/              # 1-command scaffolding for new blog examples
└── .github/workflows/    # Ad-hoc (manual) verification workflow
```

---

## Quick Start

Clone once, pick your stack, install once, and run any example:

```bash
git clone https://github.com/bhavik009/qaclub-examples.git
cd qaclub-examples
```

- **Playwright + TypeScript (UI & API)**: see [playwright-ts/README.md](./playwright-ts/README.md)
- **Java + Selenium 4**: see [java-selenium/README.md](./java-selenium/README.md)
- **Python + Playwright**: see [python-playwright/README.md](./python-playwright/README.md)
- **Standalone / Special setups**: see [standalone/README.md](./standalone/README.md)

---

## Authoring a New Example

Scaffold a new article folder inside the right stack with one command:

```bash
node scripts/new-example.mjs <stack> <article-slug>
```

Available stacks: `playwright-ts`, `playwright-api`, `python-playwright`, `java-selenium`, `standalone`.

Examples:

```bash
node scripts/new-example.mjs playwright-ts reuse-auth-state
node scripts/new-example.mjs playwright-api contract-validation
node scripts/new-example.mjs python-playwright intercept-network
node scripts/new-example.mjs java-selenium handle-shadow-dom
```

### Authoring Guardrails

1. **Keep shared `core` (`fixtures/`, `BasePage`, `TestBase`, `conftest.py`) lean and stable** — put article-specific page objects, helpers, and `test.use(...)` overrides inside the article's own folder.
2. **One problem, one runnable command** — every article folder includes a `README.md` with the problem statement, QAClub.io article link, and exact single-command run instruction.
3. **Update the catalog** — add a row to the **Examples Catalog** table above.
