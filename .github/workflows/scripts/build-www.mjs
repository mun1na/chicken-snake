import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'www');
fs.mkdirSync(outDir, { recursive: true });

for (const file of ['index.html', 'ad-bridge.js', 'privacy.html']) {
  const src = path.join(root, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required file: ${file}`);
  }
  fs.copyFileSync(src, path.join(outDir, file));
}
console.log('Built www/ successfully.');
