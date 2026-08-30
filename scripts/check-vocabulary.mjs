import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const privateSource = process.env.PRIVATE_VOCABULARY_SOURCE;
if (!privateSource || !fs.existsSync(privateSource)) {
  console.log('Private vocabulary source unavailable; public build is skipped for this outsider checkout.');
  process.exit(0);
}

const sourceText = fs.readFileSync(privateSource, 'utf8');
if (!sourceText.trim()) {
  console.error('Private vocabulary source is empty.');
  process.exit(1);
}
const publicFiles = ['README.md','AGENTS.md','ROADMAP.md','HANDOFF.md', ...fs.readdirSync(path.join(root, 'docs'), { recursive: true })]
  .filter((entry) => typeof entry === 'string' && entry.endsWith('.md'));
const findings = [];
for (const relative of publicFiles) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  if (text.includes('Jackson_Chung_Retail_Merchandiser_Resume.pdf')) findings.push(`${relative} contains the source résumé filename`);
  if (/^[^\r\n]*(?:[A-Za-z]:\\Users\\|\/Users\/)[^\r\n]*$/m.test(text)) findings.push(`${relative} contains a machine-specific absolute path`);
}
if (findings.length) {
  console.error('Public privacy check failed.');
  findings.forEach((finding) => console.error(`- ${finding}`));
  process.exit(1);
}
console.log('Public vocabulary boundary check passed.');
