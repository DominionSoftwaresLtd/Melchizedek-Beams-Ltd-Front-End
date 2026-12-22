// One-off image optimiser: writes compressed .webp siblings next to every JPG/PNG in public/images.
// Originals are kept as fallbacks.  Run with:  npm run optimize:images
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/images');
const MAX_WIDTH = 1920;

// Friendly names for files whose originals have awkward names
const RENAME = { 'Nurturing New Growth (1).png': 'hero-growth.webp' };

const walk = async (dir) => {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (/\.(jpe?g|png)$/i.test(entry.name)) out.push(full);
  }
  return out;
};

let before = 0;
let after = 0;
for (const file of await walk(ROOT)) {
  const name = path.basename(file);
  const target = path.join(path.dirname(file), RENAME[name] || name.replace(/\.(jpe?g|png)$/i, '.webp'));
  await sharp(file)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(target);
  const [a, b] = [(await stat(file)).size, (await stat(target)).size];
  before += a;
  after += b;
  console.log(`${path.relative(ROOT, target).padEnd(52)} ${(a / 1024).toFixed(0).padStart(6)} KB → ${(b / 1024).toFixed(0).padStart(5)} KB`);
}

// Social sharing card (1200×630 JPG — the most widely supported format for OG images)
await sharp(path.join(ROOT, 'Nurturing New Growth (1).png'))
  .resize(1200, 630, { fit: 'cover', position: 'right' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(ROOT, 'og-cover.jpg'));

console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB`);
