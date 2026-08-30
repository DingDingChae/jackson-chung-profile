import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const inventory = JSON.parse(fs.readFileSync(path.join(root, 'feature-completeness.json'), 'utf8'));
const errors = [];
const deferredDocs = new Set([
  'docs/core/version-provenance.md',
  'docs/core/status.md',
  'docs/tools/file-converter.md',
]);
const allowDeferred = process.argv.includes('--allow-deferred');

for (const row of inventory.rows ?? []) {
  if (allowDeferred && deferredDocs.has(row.docs)) continue;
  const articlePath = path.join(root, row.docs);
  if (!fs.existsSync(articlePath)) {
    errors.push(`${row.id} points to missing documentation ${row.docs}`);
    continue;
  }
  const article = fs.readFileSync(articlePath, 'utf8');
  const state = row.implementationStatus === 'implemented'
    ? 'Current state: implemented'
    : row.implementationStatus === 'equivalent'
      ? 'Current state: browser equivalent'
      : 'Current state: unavailable';
  if (!article.includes(state)) errors.push(`${row.id} is missing the exact state marker: ${state}`);
  if (row.implementationStatus !== 'implemented') {
    if (!article.includes('Current limitation:')) errors.push(`${row.id} is missing a Current limitation statement`);
    if (typeof row.limitation !== 'string' || !article.includes(row.limitation)) {
      errors.push(`${row.id} does not repeat its inventory limitation verbatim`);
    }
  }
}

const requiredArticleFiles = new Set((inventory.rows ?? []).map((row) => row.docs));
for (const row of inventory.rows ?? []) {
  const articlePath = path.join(root, row.docs);
  if (!requiredArticleFiles.has(row.docs) || !fs.existsSync(articlePath)) {
    errors.push(`${row.id} is not represented by a readable article path`);
  }
}

if (errors.length) {
  console.error('Documentation consistency check failed.');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

const deferredCount = allowDeferred ? [...deferredDocs].filter((doc) => (inventory.rows ?? []).some((row) => row.docs === doc)).length : 0;
console.log(`Documentation consistency check passed: ${inventory.rows.length - deferredCount} inventory rows state their current implementation and limitation.${deferredCount ? ` Deferred ${deferredCount} article paths for the runtime lane.` : ''}`);
