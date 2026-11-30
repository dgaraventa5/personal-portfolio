// Regenerates the homepage portrait from src/assets/dom-headshot.jpg.
// The output is committed to public/ so the image is a plain static file in dev
// and production, with no on-demand processing (and no native sharp binary) at runtime.
import { mkdir, readdir, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const source = fileURLToPath(new URL('../src/assets/dom-headshot.jpg', import.meta.url));
const outDir = fileURLToPath(new URL('../public/images/', import.meta.url));
// Critique experiment: 140 mobile; desktop fills the 3-col label (~320–360).
const widths = [140, 320, 360, 720];

await mkdir(outDir, { recursive: true });
for (const file of await readdir(outDir)) {
  if (/^dom-headshot-\d+\.webp$/.test(file)) await unlink(`${outDir}${file}`);
}
for (const w of widths) {
  await sharp(source)
    .rotate()
    .resize(w, w, { fit: 'cover', position: 'centre' })
    .webp({ quality: 82 })
    .toFile(`${outDir}dom-headshot-${w}.webp`);
  console.log(`public/images/dom-headshot-${w}.webp`);
}
