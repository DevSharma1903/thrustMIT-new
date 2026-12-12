import { spawnSync } from 'node:child_process';
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRONOS_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '..');
const sourceDir = path.join(rootDir, 'assets', 'models', 'source');
const outputDir = path.join(rootDir, 'public', 'models');
const cliPath = path.join(rootDir, 'node_modules', '@gltf-transform', 'cli', 'bin', 'cli.js');
const maxFileBytes = 8 * 1024 * 1024;
const modelProfiles = [
  { name: 'desktop', maxTriangles: 150_000, maxTextureSize: 2048 },
  { name: 'mobile', maxTriangles: 75_000, maxTextureSize: 1024 }
];

const createIo = async () => {
  await MeshoptDecoder.ready;
  const dracoDecoder = await draco3d.createDecoderModule();
  return new NodeIO()
    .registerExtensions([...KHRONOS_EXTENSIONS, EXTMeshoptCompression])
    .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'draco3d.decoder': dracoDecoder });
};

const triangleCount = (document) => document.getRoot().listMeshes().reduce((total, mesh) => (
  total + mesh.listPrimitives().reduce((meshTotal, primitive) => {
    const mode = primitive.getMode() ?? 4;
    const count = primitive.getIndices()?.getCount() ?? primitive.getAttribute('POSITION')?.getCount() ?? 0;
    if (mode === 4) return meshTotal + Math.floor(count / 3);
    if (mode === 5 || mode === 6) return meshTotal + Math.max(0, count - 2);
    return meshTotal;
  }, 0)
), 0);

const maxTextureDimension = async (document) => {
  let maximum = 0;
  for (const texture of document.getRoot().listTextures()) {
    const image = texture.getImage();
    if (!image) continue;
    const metadata = await sharp(image).metadata();
    maximum = Math.max(maximum, metadata.width || 0, metadata.height || 0);
  }
  return maximum;
};

const inspectModel = async (io, modelPath) => {
  const document = await io.read(modelPath);
  return {
    triangles: triangleCount(document),
    maxTextureDimension: await maxTextureDimension(document)
  };
};

const optimizeVariant = async (io, sourcePath, outputPath, profile, sourceTriangles) => {
  const ratio = sourceTriangles > profile.maxTriangles
    ? Math.max(0.01, Math.min(1, (profile.maxTriangles / sourceTriangles) * 0.85))
    : 1;
  const args = [
    cliPath,
    'optimize',
    sourcePath,
    outputPath,
    '--compress', 'draco',
    '--texture-compress', 'webp',
    '--texture-size', String(profile.maxTextureSize),
    '--simplify', 'true',
    '--simplify-ratio', ratio.toFixed(4),
    '--simplify-error', '0.001'
  ];
  const result = spawnSync(process.execPath, args, { cwd: rootDir, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`gltf-transform failed for ${path.basename(outputPath)}.`);

  const outputStats = await stat(outputPath);
  const outputMetrics = await inspectModel(io, outputPath);
  const problems = [];
  if (outputStats.size > maxFileBytes) problems.push(`file is ${(outputStats.size / 1024 / 1024).toFixed(2)} MB (max 8 MB)`);
  if (outputMetrics.triangles > profile.maxTriangles) problems.push(`${outputMetrics.triangles.toLocaleString()} triangles (max ${profile.maxTriangles.toLocaleString()})`);
  if (outputMetrics.maxTextureDimension > profile.maxTextureSize) problems.push(`${outputMetrics.maxTextureDimension}px texture (max ${profile.maxTextureSize}px)`);
  if (problems.length) throw new Error(`${path.basename(outputPath)} failed its ${profile.name} budget: ${problems.join('; ')}.`);

  console.log(`${path.basename(outputPath)}: ${(outputStats.size / 1024 / 1024).toFixed(2)} MB, ${outputMetrics.triangles.toLocaleString()} triangles, max texture ${outputMetrics.maxTextureDimension || 'none'}px.`);
};

await mkdir(sourceDir, { recursive: true });
await mkdir(outputDir, { recursive: true });

const sourceFiles = (await readdir(sourceDir, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && /\.(glb|gltf)$/i.test(entry.name))
  .map((entry) => path.join(sourceDir, entry.name));
const unsupportedFiles = (await readdir(sourceDir, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && !/\.(glb|gltf|md|txt)$/i.test(entry.name));

if (unsupportedFiles.length) {
  console.log(`Convert engineering source files to .glb/.gltf before optimization: ${unsupportedFiles.map((entry) => entry.name).join(', ')}.`);
}

if (!sourceFiles.length) {
  console.log('No .glb/.gltf source models found. Add the approved current rover export to assets/models/source/; no model was fabricated or exported.');
  process.exit(0);
}

const io = await createIo();
for (const sourcePath of sourceFiles) {
  const sourceMetrics = await inspectModel(io, sourcePath);
  const modelName = path.basename(sourcePath, path.extname(sourcePath));
  console.log(`${path.basename(sourcePath)}: ${sourceMetrics.triangles.toLocaleString()} source triangles, max texture ${sourceMetrics.maxTextureDimension || 'none'}px.`);

  for (const profile of modelProfiles) {
    const outputPath = path.join(outputDir, `${modelName}-${profile.name}.glb`);
    await optimizeVariant(io, sourcePath, outputPath, profile, sourceMetrics.triangles);
  }
}
