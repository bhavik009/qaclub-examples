# QAClub.io — Runnable Code Examples

Real, runnable, problem-solving code examples accompanying articles on **[QAClub.io](https://qaclub.io)**.

Every example in this repository is **100% self-contained** — no pseudo-code, no missing imports, and no hidden monorepo workspace magic. Pick any example folder, install its dependencies, and run it.

---

## Examples Catalog

> Each folder solves one specific problem and links directly to its full walkthrough on QAClub.io.

| Problem / Topic | Stack | Example | Article |
| :--- | :--- | :--- | :--- |
| Selenium 4 Relative Locators & HTTP Redirects | Java / Selenium 4 / JUnit 5 | [selenium4-relative-locators-and-redirects](./examples/java/selenium4-relative-locators-and-redirects) | [QAClub.io](https://qaclub.io) |

---

## Repository Structure

```text
.
├── examples/
│   ├── playwright-ts/    # Playwright + TypeScript examples (primary)
│   ├── python/           # Python (pytest, Playwright Python, etc.)
│   ├── java/             # Java (Maven, JUnit 5, Playwright / REST Assured)
│   └── api/              # API testing & automation examples
├── _templates/           # Starter scaffolds for creating new examples
├── scripts/              # Helper scripts (scaffolding new examples)
└── .github/workflows/    # Automated CI to keep every example runnable
```

---

## How to Run an Example

### Option 1: Download just one example (Recommended for readers)

You don't need to clone the entire repository. Use `degit` to grab a single example folder:

```bash
npx degit bhavik009/qaclub-examples/examples/playwright-ts/<example-slug> my-example
cd my-example
npm install
npx playwright install
npx playwright test
```

### Option 2: Clone the full repository

```bash
git clone https://github.com/bhavik009/qaclub-examples.git
cd <repo-name>/examples/playwright-ts/<example-slug>
```

Follow the `README.md` inside that specific example folder for exact setup and run commands.

---

## Authoring a New Example

Scaffold a new self-contained example from the built-in templates:

```bash
node scripts/new-example.mjs <template> <example-slug>
```

Available templates: `playwright-ts`, `python`, `java`, `api`.

Example:

```bash
node scripts/new-example.mjs playwright-ts reuse-auth-state
```

### Example Checklist

Before publishing an article and merging an example:

1. **Self-contained**: All dependencies live inside the example folder (`package.json`, `pyproject.toml`, or `pom.xml`).
2. **Deterministic**: Tests pass cleanly from a fresh install (`npm ci && npx playwright test`, `pytest`, or `mvn test`).
3. **Clear `README.md`**: Includes the problem solved, link to the QAClub.io article, prerequisites, and exact run commands.
4. **Indexed**: Add a row to the **Examples Catalog** table above.
