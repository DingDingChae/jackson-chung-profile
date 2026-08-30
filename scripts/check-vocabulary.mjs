import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const privateSource = process.env.PRIVATE_VOCABULARY_SOURCE;
const expectedLock = process.env.PRIVATE_VOCABULARY_LOCK;

if (privateSource && fs.existsSync(privateSource)) {
  const sourceBytes = fs.readFileSync(privateSource);
  if (!sourceBytes.length) {
    console.error('Private vocabulary source is empty.');
    process.exit(1);
  }
  if (!expectedLock) {
    console.error('Private vocabulary lock is missing. Provide PRIVATE_VOCABULARY_LOCK for a private-source check.');
    process.exit(1);
  }
  const actualLock = crypto.createHash('sha256').update(sourceBytes).digest('hex');
  if (!/^[a-f0-9]{64}$/u.test(expectedLock) || actualLock !== expectedLock.toLowerCase()) {
    console.error('Private vocabulary lock does not match the canonical source bytes.');
    process.exit(1);
  }
  console.log('Private vocabulary source hash matches its supplied lock.');
} else {
  console.log('Private vocabulary source unavailable; public privacy scan continues for this outsider checkout.');
}

const textExtensions = new Set(['.md', '.mjs', '.js', '.ts', '.tsx', '.jsx', '.json', '.html', '.css', '.yml', '.yaml', '.bat', '.ps1', '.txt']);
const trackedFiles = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' })
  .split(/\r?\n/u).filter(Boolean)
  .filter((file) => textExtensions.has(path.extname(file).toLowerCase()))
  .filter((file) => file !== 'scripts/check-vocabulary.mjs');
const findings = [];
const phonePattern = /(?:\+?1[\s.-]?)?(?:\([2-9]\d{2}\)|[2-9]\d{2})[\s.-]\d{3}[\s.-]\d{4}/u;
const pathPattern = /(?:\b[A-Za-z]:[\\/]|\/(?:Users|home)\/)/u;
const resumePattern = /Jackson_Chung_Retail_Merchandiser_Resume|Retail_Merchandiser_Resume|codex-remote-attachments/u;
for (const relative of trackedFiles) {
  const file = path.join(root, relative);
  const text = fs.readFileSync(file, 'utf8');
  if (phonePattern.test(text)) findings.push(`${relative} contains a phone-number-shaped value`);
  if (pathPattern.test(text)) findings.push(`${relative} contains a machine-specific absolute path`);
  if (resumePattern.test(text)) findings.push(`${relative} contains a résumé source filename or attachment path`);
}
if (findings.length) {
  console.error('Public privacy check failed.');
  findings.forEach((finding) => console.error(`- ${finding}`));
  process.exit(1);
}
console.log(`Public privacy check passed: scanned ${trackedFiles.length} tracked text files without private path, phone, or résumé-source leaks.`);
