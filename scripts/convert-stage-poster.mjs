import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '..');
const inputPath = path.resolve(process.argv[2] || path.join(rootDir, 'assets', 'models', 'source', 'current-rover-stage.png'));
const fallbackPath = path.join(rootDir, 'public', 'posters', 'current-project-pending.webp');
const outputPath = path.join(rootDir, 'public', 'posters', 'current-rover.webp');

try {
  await stat(inputPath);
} catch {
  console.error(`Stage capture not found: ${inputPath}`);
  console.error('Capture the transparent Canvas element from the approved lazy stage, then pass its PNG path to this command.');
  process.exit(1);
}

const capture = sharp(inputPath);
const metadata = await capture.metadata();
if (!metadata.hasAlpha) {
  throw new Error('The stage capture must preserve alpha so the same static editorial poster surface remains underneath it.');
}

const stageLayer = await capture
  .resize(1100, 1100, { fit: 'contain', background: { r: 7, g: 8, b: 11, alpha: 0 } })
  .png()
  .toBuffer();

await mkdir(path.dirname(outputPath), { recursive: true });
await sharp(fallbackPath)
  .resize(1100, 1100, { fit: 'cover' })
  .composite([{ input: stageLayer, gravity: 'center' }])
  .webp({ quality: 88, effort: 6 })
  .toFile(outputPath);

const outputStats = await stat(outputPath);
console.log(`Wrote ${path.relative(rootDir, outputPath)} (${(outputStats.size / 1024).toFixed(1)} KB). Review the render before setting posterMatchesModel in src/data/media.js.`);
