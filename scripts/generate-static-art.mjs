import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { archivedProjects } from '../src/data/projects.js';
import { projectRouteSeo, routeSeo } from '../src/data/seo.js';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '..');
const xml = (value) => String(value).replace(/[<>&'\"]/g, (char) => ({
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  "'": '&apos;',
  '"': '&quot;'
}[char]));

const artboard = ({ width, height, index = 0, title, label, description, footerText = true }) => {
  const cx = Math.round(width * (0.72 + (index % 3) * 0.025));
  const cy = Math.round(height * 0.48);
  const radius = Math.round(Math.min(width, height) * (0.18 + (index % 4) * 0.025));
  const lineY = Math.round(height * 0.74);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#F3F5F8" stroke-opacity=".055" stroke-width="1"/>
    </pattern>
    <radialGradient id="field" cx="75%" cy="48%" r="70%">
      <stop offset="0" stop-color="#12305B" stop-opacity=".48"/>
      <stop offset="1" stop-color="#07080B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#07080B"/>
  <rect width="100%" height="100%" fill="url(#field)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  <path d="M0 ${lineY}H${width}" stroke="#F3F5F8" stroke-opacity=".14"/>
  <path d="M${cx - radius * 1.35} ${cy + radius * 0.78} A${radius * 1.7} ${radius * 1.1} 0 0 1 ${cx + radius * 1.55} ${cy - radius * 0.85}" fill="none" stroke="#2563EB" stroke-width="2" stroke-opacity=".8"/>
  <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#9EC5FF" stroke-opacity=".28"/>
  <circle cx="${cx}" cy="${cy}" r="${radius * 0.63}" fill="none" stroke="#F3F5F8" stroke-opacity=".16"/>
  <path d="M${cx - 12} ${cy}h24M${cx} ${cy - 12}v24" stroke="#9EC5FF" stroke-opacity=".8"/>
  <circle cx="${cx}" cy="${cy}" r="3" fill="#2563EB"/>
  <path d="M40 40h28M40 40v28M${width - 40} ${height - 40}h-28M${width - 40} ${height - 40}v-28" fill="none" stroke="#F3F5F8" stroke-opacity=".42"/>
  <text x="56" y="${Math.round(height * 0.19)}" fill="#9AA3B2" font-family="IBM Plex Mono, monospace" font-size="${Math.round(height * 0.024)}" letter-spacing="3">${xml(label)}</text>
  <text x="56" y="${Math.round(height * 0.48)}" fill="#F3F5F8" font-family="Space Grotesk, Arial, sans-serif" font-size="${Math.round(height * 0.072)}" font-weight="600" letter-spacing="-2">${xml(title)}</text>
  <text x="56" y="${Math.round(height * 0.57)}" fill="#9AA3B2" font-family="IBM Plex Mono, monospace" font-size="${Math.round(height * 0.025)}" letter-spacing="1">${xml(description)}</text>
  ${footerText ? `<text x="56" y="${Math.round(height * 0.87)}" fill="#636C7E" font-family="IBM Plex Mono, monospace" font-size="${Math.round(height * 0.018)}" letter-spacing="2">THRUSTMIT / EDITORIAL STATUS PLATE</text>` : ''}
  </svg>`;
};

const writePng = async (outputPath, svg) => {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(outputPath);
};

const writeWebp = async (outputPath, svg) => {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await sharp(Buffer.from(svg)).webp({ quality: 84, effort: 6 }).toFile(outputPath);
};

const ogDirectory = path.join(rootDir, 'public', 'og');
await mkdir(ogDirectory, { recursive: true });

for (const [route, metadata] of Object.entries(routeSeo)) {
  const fileName = route === '/' ? 'home.png' : `${route.slice(1)}.png`;
  await writePng(
    path.join(ogDirectory, fileName),
    artboard({ width: 1200, height: 630, title: metadata.title.split(' — ')[0].split(' | ')[0], label: 'THRUSTMIT / PUBLIC SITE', description: metadata.imageAlt })
  );
}

await mkdir(path.join(ogDirectory, 'projects'), { recursive: true });
await mkdir(path.join(rootDir, 'public', 'posters'), { recursive: true });

for (const [index, project] of archivedProjects.entries()) {
  const metadata = projectRouteSeo[`/projects/${project.id}`];
  await writePng(
    path.join(ogDirectory, 'projects', `${project.id}.png`),
    artboard({ width: 1200, height: 630, index, title: project.name, label: 'PROJECT ARCHIVE / DETAILS UNDER REVIEW', description: metadata.imageAlt })
  );
  await writeWebp(
    path.join(rootDir, 'public', 'posters', `archive-${project.id}.webp`),
    artboard({ width: 1100, height: 1100, index, title: project.name, label: 'ARCHIVED PROJECT / DETAILS UNDER REVIEW', description: 'Historical information is being reviewed.', footerText: false })
  );
}

await writeWebp(
  path.join(rootDir, 'public', 'posters', 'current-project-pending.webp'),
  artboard({ width: 1100, height: 1100, index: 2, title: 'Rover payload', label: 'CURRENT PROJECT / DETAILS IN PREPARATION', description: 'Approved project and payload media will appear here.', footerText: false })
);

console.log(`Generated ${archivedProjects.length + 1} static WebP posters and ${Object.keys(routeSeo).length + archivedProjects.length} OpenGraph PNG previews.`);
