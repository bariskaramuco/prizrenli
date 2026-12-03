// Derlemeden sonra çalışır: panelden yüklenen büyük fotoğrafları web için küçültür.
// Depodaki asıl dosyalara dokunmaz, sadece yayınlanan kopyaları (dist/) küçültür.
import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = 'dist/images';
const MAX = 1800;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let n = 0;
try {
  for await (const file of walk(ROOT)) {
    const ext = extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
    const img = sharp(file, { failOn: 'none' }).rotate();
    const { width = 0, height = 0 } = await img.metadata();
    const size = (await stat(file)).size;
    if (Math.max(width, height) <= MAX && size < 600_000) continue;
    let pipe = img.resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
    pipe = ext === '.png' ? pipe.png({ compressionLevel: 9 }) : ext === '.webp' ? pipe.webp({ quality: 82 }) : pipe.jpeg({ quality: 82, progressive: true, mozjpeg: true });
    await writeFile(file, await pipe.toBuffer());
    n++;
  }
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
}
console.log(`[görseller] ${n} fotoğraf web için küçültüldü`);
