import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const rootImage = path.join(root, 'social-preview.png');
const servedImage = path.join(root, 'public', 'social-preview.png');
if (!fs.existsSync(rootImage) || !fs.existsSync(servedImage)) {
  console.error('Social preview check failed: both root and served images are required.');
  process.exit(1);
}
const rootBytes = fs.readFileSync(rootImage);
const servedBytes = fs.readFileSync(servedImage);
if (!rootBytes.equals(servedBytes)) {
  console.error('Social preview check failed: served image differs from root image.');
  process.exit(1);
}
if (rootBytes.readUInt32BE(0) !== 0x89504e47 || rootBytes.readUInt32BE(4) !== 0x0d0a1a0a) {
  console.error('Social preview check failed: image is not a PNG.');
  process.exit(1);
}
const width = rootBytes.readUInt32BE(16);
const height = rootBytes.readUInt32BE(20);
if (width !== 1200 || height !== 630) {
  console.error(`Social preview check failed: expected 1200x630, got ${width}x${height}.`);
  process.exit(1);
}
console.log(`Social preview check passed: byte-identical PNG ${width}x${height}.`);
