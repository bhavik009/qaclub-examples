import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const STACKS = ['playwright-ts', 'playwright-api', 'python-playwright', 'java-selenium', 'standalone'];

const [stack, slug] = process.argv.slice(2);

if (!stack || !slug || !STACKS.includes(stack)) {
  console.error('Usage: node scripts/new-example.mjs <stack> <article-slug>');
  console.error(`Stacks:  ${STACKS.join(', ')}`);
  console.error('Example: node scripts/new-example.mjs playwright-ts reuse-auth-state');
  process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error(`Error: "${slug}" must be lowercase kebab-case (e.g., "reuse-auth-state").`);
  process.exit(1);
}

const title = slug
  .split('-')
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join(' ');
const snake = slug.replaceAll('-', '_');
const pascal = slug
  .split('-')
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join('');
const javaPkg = slug.replaceAll('-', '');

function writeFiles(baseDir, files) {
  if (fs.existsSync(baseDir)) {
    console.error(`Error: Target already exists at ${path.relative(rootDir, baseDir)}`);
    process.exit(1);
  }
  for (const [relFile, content] of Object.entries(files)) {
    const fullPath = path.join(baseDir, relFile);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }
  return path.relative(rootDir, baseDir).replaceAll('\\', '/');
}

let createdPath = '';
let runCmd = '';

if (stack === 'playwright-ts') {
  const dir = path.join(rootDir, 'playwright-ts', 'tests', slug);
  runCmd = `cd playwright-ts && npx playwright test tests/${slug}`;
  createdPath = writeFiles(dir, {
    'README.md': `# ${title}\n\n> **Blog Post:** [Read on QAClub.io](https://qaclub.io)\n\n## Problem Solved\n\nDescribe the exact real-world problem this example solves.\n\n## Run This Example\n\n\`\`\`bash\n${runCmd}\n\`\`\`\n`,
    [`${slug}.spec.ts`]: `import { test, expect } from '../../src/fixtures/base.fixture';\n\ntest.describe('${title}', () => {\n  test('solves the scenario', async ({ page }) => {\n    await page.goto('https://playwright.dev/');\n    await expect(page).toHaveTitle(/Playwright/);\n  });\n});\n`,
  });
} else if (stack === 'playwright-api') {
  const dir = path.join(rootDir, 'playwright-ts', 'tests', slug);
  runCmd = `cd playwright-ts && npx playwright test tests/${slug}`;
  createdPath = writeFiles(dir, {
    'README.md': `# ${title}\n\n> **Blog Post:** [Read on QAClub.io](https://qaclub.io)\n\n## Problem Solved\n\nDescribe the exact API testing problem this example solves.\n\n## Run This Example\n\n\`\`\`bash\n${runCmd}\n\`\`\`\n`,
    [`${slug}.spec.ts`]: `import { test, expect } from '../../src/fixtures/base.fixture';\n\ntest.use({\n  baseURL: 'https://jsonplaceholder.typicode.com',\n  extraHTTPHeaders: { Accept: 'application/json' },\n});\n\ntest.describe('${title}', { tag: '@api' }, () => {\n  test('GET /posts/1 returns expected payload', async ({ request }) => {\n    const response = await request.get('/posts/1');\n    expect(response.ok()).toBeTruthy();\n    const body = await response.json();\n    expect(body).toMatchObject({ id: 1, userId: 1 });\n  });\n});\n`,
  });
} else if (stack === 'python-playwright') {
  const dir = path.join(rootDir, 'python-playwright', 'tests', snake);
  runCmd = `cd python-playwright && pytest tests/${snake}`;
  createdPath = writeFiles(dir, {
    'README.md': `# ${title}\n\n> **Blog Post:** [Read on QAClub.io](https://qaclub.io)\n\n## Problem Solved\n\nDescribe the exact real-world problem this Python example solves.\n\n## Run This Example\n\n\`\`\`bash\n${runCmd}\n\`\`\`\n`,
    [`test_${snake}.py`]: `import re\nfrom playwright.sync_api import Page, expect\n\n\ndef test_${snake}(page: Page) -> None:\n    page.goto("https://playwright.dev/")\n    expect(page).to_have_title(re.compile("Playwright"))\n`,
  });
} else if (stack === 'java-selenium') {
  const dir = path.join(rootDir, 'java-selenium', 'src', 'test', 'java', 'qaclub', javaPkg);
  const className = `${pascal}Test`;
  runCmd = `cd java-selenium && mvn test -Dtest=qaclub.${javaPkg}.${className}`;
  createdPath = writeFiles(dir, {
    'README.md': `# ${title}\n\n> **Blog Post:** [Read on QAClub.io](https://qaclub.io)\n\n## Problem Solved\n\nDescribe the exact Selenium 4 / Java problem this example solves.\n\n## Run This Example\n\n\`\`\`bash\n${runCmd}\n\`\`\`\n`,
    [`${className}.java`]: `package qaclub.${javaPkg};\n\nimport org.junit.jupiter.api.Test;\nimport org.junit.jupiter.api.extension.ExtendWith;\nimport qaclub.TestBase;\n\nimport static org.junit.jupiter.api.Assertions.assertTrue;\n\n@ExtendWith(TestBase.class)\npublic class ${className} extends TestBase {\n\n    @Test\n    public void solvesScenario() {\n        driver.get("https://qaclub.io");\n        implicitWait();\n        assertTrue(driver.getTitle() != null && !driver.getTitle().isEmpty());\n    }\n}\n`,
  });
} else if (stack === 'standalone') {
  const dir = path.join(rootDir, 'standalone', slug);
  runCmd = `cd standalone/${slug}`;
  createdPath = writeFiles(dir, {
    'README.md': `# ${title}\n\n> **Blog Post:** [Read on QAClub.io](https://qaclub.io)\n\n## Problem Solved\n\nDescribe why this example uses a standalone setup and what problem it solves.\n\n## Quick Start\n\n\`\`\`bash\n${runCmd}\n# Add setup and run commands here\n\`\`\`\n`,
  });
}

console.log(`Created: ${createdPath}`);
console.log(`Run:     ${runCmd}`);
console.log('Reminder: Add a row to the Examples Catalog in the root README.md.');
