import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(
  'public/images/portfolio/gallery'
);

const MAX_SIZE = 2560;
const QUALITY = 88;

const APPLY = process.argv.includes('--apply');

let processed = 0;
let skipped = 0;
let errors = 0;

let totalBefore = 0;
let totalAfter = 0;

const formatMB = (bytes) =>
  (bytes / 1024 / 1024).toFixed(2) + ' MB';

async function getFiles(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getFiles(fullPath));
    } else if (
      entry.isFile() &&
      /\.jpe?g$/i.test(entry.name)
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

const files = await getFiles(ROOT);

console.log('====================================');
console.log('Portfolio Image Optimization');
console.log(APPLY ? 'Mode: APPLY' : 'Mode: PREVIEW');
console.log(`JPEG images: ${files.length}`);
console.log('====================================');

for (const file of files) {
  const temporary = `${file}.optimize-${process.pid}.tmp`;

  try {
    const original = await fs.stat(file);
    const metadata = await sharp(file).metadata();

    totalBefore += original.size;

    if (
      !metadata.width ||
      !metadata.height ||
      Math.max(metadata.width, metadata.height) <= MAX_SIZE
    ) {
      totalAfter += original.size;
      skipped++;
      continue;
    }

    const optimized = await sharp(file)
      .rotate()
      .resize({
        width: MAX_SIZE,
        height: MAX_SIZE,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .jpeg({
        quality: QUALITY,
        mozjpeg: true,
        chromaSubsampling: '4:4:4',
      })
      .toBuffer();

    if (optimized.length >= original.size) {
      totalAfter += original.size;
      skipped++;
      continue;
    }

    if (APPLY) {
      await fs.writeFile(temporary, optimized, {
        flag: 'wx',
      });

      await fs.rename(temporary, file);
    }

    totalAfter += optimized.length;
    processed++;

    console.log(
      `${path.relative(ROOT, file)} | ` +
      `${formatMB(original.size)} -> ` +
      `${formatMB(optimized.length)}`
    );

  } catch (error) {
    errors++;

    console.error(
      `Error: ${file}`,
      error.message
    );

    await fs.rm(temporary, { force: true });
  }
}

console.log('\n====================================');
console.log('Optimization completed');
console.log('====================================');
console.log(`Processed: ${processed}`);
console.log(`Skipped: ${skipped}`);
console.log(`Errors: ${errors}`);
console.log(`Before: ${formatMB(totalBefore)}`);
console.log(`After: ${formatMB(totalAfter)}`);
console.log(`Saved: ${formatMB(totalBefore - totalAfter)}`);

if (!APPLY) {
  console.log('\nPreview only. No images changed.');
  console.log('Use --apply to optimize files.');
}

if (errors > 0) {
  process.exitCode = 1;
}