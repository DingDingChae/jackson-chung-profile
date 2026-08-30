import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const files = execFileSync('git', ['ls-files'], {cwd: root, encoding: 'utf8'})
  .split(/\r?\n/).filter(Boolean)
  .filter((file) => !file.startsWith('node_modules/') && !file.startsWith('dist/') && !file.startsWith('coverage/') && !file.endsWith('.lock'));
const buckets = new Map([
  ['source', (f) => /^src\//.test(f)],
  ['tests', (f) => /(^|\/)(test|tests|__tests__)(\/|\.)/.test(f)],
  ['styles-and-markup', (f) => /\.(css|scss|html|md)$/.test(f)],
  ['scripts-and-config', () => true]
]);
const totals = new Map([...buckets.keys()].map((key) => [key, {lines: 0, nonBlank: 0, files: 0}]));
for (const file of files) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const lines = text.split(/\r?\n/);
  const count = lines.length && lines.at(-1) === '' ? lines.length - 1 : lines.length;
  const nonBlank = lines.filter((line) => line.trim()).length;
  const bucket = [...buckets.entries()].find(([, matches]) => matches(file))?.[0] ?? 'scripts-and-config';
  const row = totals.get(bucket);
  row.lines += count; row.nonBlank += nonBlank; row.files += 1;
}
console.log('Line count at current commit (generated output, dependencies, and lockfiles excluded):');
console.table([...totals].map(([category, value]) => ({category, ...value})));
console.log(`Total counted lines: ${[...totals.values()].reduce((sum, row) => sum + row.lines, 0)}`);

