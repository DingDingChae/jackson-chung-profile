import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDirectory, '..');
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const updatedAt = process.env.VITE_BUILD_UPDATED_AT || new Date().toISOString();
const provenance = {
  version: String(process.env.VITE_BUILD_VERSION || packageJson.version || ''),
  updatedAt,
  commit: process.env.GITHUB_SHA || process.env.SOURCE_COMMIT || 'local-uncommitted-build',
  source: 'build-provenance.mjs',
};
if (!provenance.version) throw new Error('package.json does not provide a version for build provenance.');
fs.writeFileSync(path.join(root, 'public', 'build-provenance.json'), `${JSON.stringify(provenance, null, 2)}\n`, 'utf8');
process.env.VITE_BUILD_VERSION = provenance.version;
process.env.VITE_BUILD_UPDATED_AT = provenance.updatedAt;

if (process.argv.includes('--build')) {
  const { build } = await import('vite');
  await build({ configFile: path.join(root, 'vite.config.ts'), mode: 'production' });
} else {
  process.stdout.write(JSON.stringify({ version: provenance.version, updatedAt: provenance.updatedAt, commit: provenance.commit }) + '\n');
}
