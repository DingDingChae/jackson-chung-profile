import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const inventory = JSON.parse(fs.readFileSync(path.join(root, 'feature-completeness.json'), 'utf8'));
const required = [
  'version-provenance', 'language-modes', 'funny-levels', 'dialog-emoji-toggle', 'school-mode',
  'personal-vocabulary-upload', 'narrator', 'scheduled-settings', 'dim-sum-surprise', 'adhd-modes',
  'material-appearance', 'logo-customization', 'infinite-color-picker', 'element-appearance-editor',
  'tabs', 'tab-groups', 'tab-searches', 'bulk-tab-close', 'regex-workbench', 'context-menus',
  'command-palette', 'overlay-behavior', 'toy-locks', 'support-tickets', 'unlock-ladder',
  'destructive-confirmation', 'authenticator', 'qr-registration', 'local-history', 'notifications',
  'file-converter', 'ollama-manager', 'exports', 'bulk-actions', 'changelog', 'offline-docs',
  'status-hub', 'external-editor', 'file-import', 'responsive-accessibility', 'social-embed', 'publication',
];
const implementationStatuses = new Set(['implemented', 'equivalent', 'unavailable']);
const verificationStatuses = new Set(['pending', 'verified', 'unverified', 'blocked']);
const evidenceStatuses = new Set(['unrun', 'pending', 'verified', 'not-applicable']);

function validate(candidate, checkFiles = true) {
  const errors = [];
  if (candidate.schemaVersion !== 2) errors.push('schemaVersion must be 2');
  if (!Array.isArray(candidate.rows)) errors.push('rows must be an array');
  const rows = Array.isArray(candidate.rows) ? candidate.rows : [];
  const ids = new Set();
  for (const row of rows) {
    if (!row || typeof row !== 'object') { errors.push('each row must be an object'); continue; }
    if (typeof row.id !== 'string' || !row.id || ids.has(row.id)) errors.push(`duplicate or missing row id: ${row.id ?? '<missing>'}`);
    ids.add(row.id);
    for (const field of ['surface', 'implementation', 'implementationStatus', 'docs', 'localizedStatus', 'persistence', 'verification', 'checks']) {
      if (!(field in row)) errors.push(`${row.id ?? '<missing>'} is missing ${field}`);
    }
    if (!implementationStatuses.has(row.implementationStatus)) errors.push(`${row.id} has invalid implementationStatus`);
    if (!['complete', 'partial', 'pending', 'not-applicable'].includes(row.localizedStatus)) errors.push(`${row.id} has invalid localizedStatus`);
    if (checkFiles && typeof row.docs === 'string' && !fs.existsSync(path.join(root, row.docs))) errors.push(`${row.id} points to missing docs file ${row.docs}`);
    if (checkFiles && typeof row.implementation === 'string' && !fs.existsSync(path.join(root, row.implementation))) errors.push(`${row.id} points to missing implementation ${row.implementation}`);
    if (row.implementationStatus !== 'implemented' && (typeof row.limitation !== 'string' || !row.limitation.trim())) errors.push(`${row.id} must explain its equivalent or unavailable limitation`);
    if (!Array.isArray(row.checks) || row.checks.length === 0) errors.push(`${row.id} must list checks`);
    const verification = row.verification;
    if (!verification || typeof verification !== 'object') { errors.push(`${row.id} must provide verification state`); continue; }
    if (!verificationStatuses.has(verification.status)) errors.push(`${row.id} has invalid verification.status`);
    for (const field of ['tests', 'interaction', 'capture']) {
      const evidence = verification[field];
      if (!evidence || typeof evidence !== 'object') { errors.push(`${row.id} verification is missing ${field}`); continue; }
      if (!evidenceStatuses.has(evidence.status)) errors.push(`${row.id} has invalid verification.${field}.status`);
      if (!Array.isArray(evidence.evidence)) errors.push(`${row.id} verification.${field}.evidence must be an array`);
      if (verification.status === 'verified' && (evidence.status !== 'verified' || evidence.evidence.length === 0)) errors.push(`${row.id} cannot claim verified without verified ${field} evidence`);
    }
    if (verification.status === 'verified' && row.localizedStatus !== 'complete') errors.push(`${row.id} cannot claim verified with incomplete localization`);
    if (verification.status === 'verified' && row.implementationStatus === 'unavailable') errors.push(`${row.id} cannot claim verified while unavailable`);
  }
  for (const id of required) if (!ids.has(id)) errors.push(`required inventory row is missing: ${id}`);
  for (const id of ids) if (!required.includes(id)) errors.push(`unexpected inventory row is not in the hand-written required list: ${id}`);
  return { errors, rows };
}

if (process.argv.includes('--self-test')) {
  const missing = { ...inventory, rows: inventory.rows.filter((row) => row.id !== required[0]) };
  const missingResult = validate(missing, false);
  if (!missingResult.errors.some((error) => error.includes(`required inventory row is missing: ${required[0]}`))) {
    console.error('Feature completeness self-test failed to detect a missing required row.');
    process.exit(1);
  }
  const falseEvidence = JSON.parse(JSON.stringify(inventory));
  falseEvidence.rows[0].verification = {
    status: 'verified',
    tests: { status: 'pending', evidence: [] },
    interaction: { status: 'verified', evidence: ['synthetic interaction'] },
    capture: { status: 'verified', evidence: ['synthetic capture'] },
  };
  const falseEvidenceResult = validate(falseEvidence, false);
  if (!falseEvidenceResult.errors.some((error) => error.includes('cannot claim verified without verified tests evidence'))) {
    console.error('Feature completeness self-test failed to detect false evidence.');
    process.exit(1);
  }
  console.log('Feature completeness self-test passed: missing-row and false-evidence regressions turn red.');
  process.exit(0);
}

const { errors, rows } = validate(inventory);
if (errors.length) {
  console.error('Feature completeness check failed.');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}
const states = rows.reduce((counts, row) => { counts[row.implementationStatus] += 1; counts[row.verification.status] += 1; return counts; }, { implemented: 0, equivalent: 0, unavailable: 0, pending: 0, verified: 0, unverified: 0, blocked: 0 });
console.log(`Feature completeness check passed: ${rows.length} hand-written rows.`);
console.log(`Implementation states: ${states.implemented} implemented, ${states.equivalent} equivalent, ${states.unavailable} unavailable.`);
console.log(`Verification states: ${states.verified} verified, ${states.pending} pending, ${states.unverified} unverified, ${states.blocked} blocked.`);
