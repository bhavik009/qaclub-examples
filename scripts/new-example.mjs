import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const templatesDir = path.join(rootDir, '_templates');
const examplesDir = path.join(rootDir, 'examples');

const AVAILABLE_TEMPLATES = ['playwright-ts', 'python', 'java', 'api'];

const [template, slug] = process.argv.slice(2);

if (!template || !slug || !AVAILABLE_TEMPLATES.includes(template)) {
  console.error('Usage: node scripts/new-example.mjs <template> <example-slug>');
  console.error(`Templates: ${AVAILABLE_TEMPLATES.join(', ')}`);
  console.error('Example:   node scripts/new-example.mjs playwright-ts reuse-auth-state');
  process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error(`Error: "${slug}" must be lowercase kebab-case (e.g., "handle-auth-state").`);
  process.exit(1);
}

const sourceDir = path.join(templatesDir, template);
const targetDir = path.join(examplesDir, template, slug);

if (fs.existsSync(targetDir)) {
  console.error(`Error: Example already exists at ${path.relative(rootDir, targetDir)}`);
  process.exit(1);
}

const title = slug
  .split('-')
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ');

function copyAndReplace(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyAndReplace(srcPath, destPath);
    } else {
      const content = fs
        .readFileSync(srcPath, 'utf8')
        .replaceAll('{{SLUG}}', slug)
        .replaceAll('{{TITLE}}', title)
        .replaceAll('{{CATEGORY}}', template);
      fs.writeFileSync(destPath, content, 'utf8');
    }
  }
}

copyAndReplace(sourceDir, targetDir);

const relPath = path.relative(rootDir, targetDir).replaceAll('\\', '/');
console.log(`Created new example at: ${relPath}`);
console.log('\nNext steps:');
console.log(`  1. cd ${relPath}`);
console.log('  2. Implement the real runnable example and update its README.md');
console.log('  3. Add a row to the Examples Catalog in the root README.md');
