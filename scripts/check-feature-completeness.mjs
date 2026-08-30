import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const inventoryPath = path.join(root, 'feature-completeness.json');
const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));

const required = [
  'version-provenance','language-modes','funny-levels','dialog-emoji-toggle','school-mode',
  'personal-vocabulary-upload','narrator','scheduled-settings','dim-sum-surprise','adhd-modes',
  'material-appearance','logo-customization','infinite-color-picker','element-appearance-editor',
  'tabs','tab-groups','tab-searches','bulk-tab-close','regex-workbench','context-menus',
  'command-palette','overlay-behavior','toy-locks','support-tickets','unlock-ladder',
  'destructive-confirmation','authenticator','qr-registration','local-history','notifications',
  'file-converter','ollama-manager','exports','bulk-actions','changelog','offline-docs',
  'status-hub','external-editor','file-import','responsive-accessibility','social-embed','publication'
];

function validate(candidate, checkFiles = true) {
  const errors = [];
  if (candidate.schemaVersion !== 1) errors.push('schemaVersion must be 1');
  if (!Array.isArray(candidate.rows)) errors.push('rows must be an array');
  const rows = Array.isArray(candidate.rows) ? candidate.rows : [];
  const ids = new Set();
  for (const row of rows) {
    if (!row || typeof row !== 'object') { errors.push('each row must be an object'); continue; }
    if (!row.id || ids.has(row.id)) errors.push(`duplicate or missing row id: ${row.id ?? '<missing>'}`);
    ids.add(row.id);
    for (const field of ['surface','implementation','docs','localized','persistence','checks']) {
      if (!(field in row)) errors.push(`${row.id ?? '<missing>'} is missing ${field}`);
    }
    if (checkFiles && row.docs && !fs.existsSync(path.join(root, row.docs))) errors.push(`${row.id} points to missing docs file ${row.docs}`);
    if (checkFiles && row.implementation && !fs.existsSync(path.join(root, row.implementation))) errors.push(`${row.id} points to missing implementation ${row.implementation}`);
    if (row.localized !== true) errors.push(`${row.id} must declare localized=true`);
    if (!Array.isArray(row.checks) || row.checks.length === 0) errors.push(`${row.id} must list checks`);
  }
  for (const id of required) if (!ids.has(id)) errors.push(`required inventory row is missing: ${id}`);
  for (const id of ids) if (!required.includes(id)) errors.push(`unexpected inventory row is not in the hand-written required list: ${id}`);
  return {errors, rows};
}

if (process.argv.includes('--self-test')) {
  const broken = {...inventory, rows: inventory.rows.filter((row) => row.id !== required[0])};
  const result = validate(broken, false);
  if (!result.errors.some((error) => error.includes(`required inventory row is missing: ${required[0]}`))) {
    console.error('Feature completeness self-test failed to detect a missing required row.');
    process.exit(1);
  }
  console.log('Feature completeness self-test passed: missing-row regression turns red.');
  process.exit(0);
}

const {errors, rows} = validate(inventory);

if (errors.length) {
  console.error('Feature completeness check failed.');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Feature completeness check passed: ${rows.length} hand-written rows.`);
