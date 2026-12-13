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

const artboard = ({ width, height, index = 0, title = '', label = '', description = '', footerText = false }) => {
  const scale = height / 1100;
  const centerX = Math.round(width * (0.66 + (index % 3) * 0.025));
  const centerY = Math.round(height * 0.49);
  const safeTitle = title ? xml(title) : '';
  const socialTitle = label ? xml(label) : '';
  const socialDescription = description ? xml(description) : '';
  const motes = Array.from({ length: 11 }, (_, i) => {
    const x = Math.round(width * (0.14 + ((i * 37) % 79) / 100));
    const y = Math.round(height * (0.13 + ((i * 23) % 71) / 100));
    const radius = i % 4 === 0 ? 2.1 : 1.1;
    return `<circle cx="${x}" cy="${y}" r="${radius * scale}" fill="#F8FAFC" opacity="${i % 3 === 0 ? '.42' : '.2'}"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="atmosphere" cx="67%" cy="45%" r="63%"><stop stop-color="#7B3C21" stop-opacity=".5"/><stop offset=".38" stop-color="#332017" stop-opacity=".22"/><stop offset="1" stop-color="#050608" stop-opacity="0"/></radialGradient>
    <radialGradient id="floor" cx="50%" cy="50%" r="50%"><stop stop-color="#F59E0B" stop-opacity=".36"/><stop offset=".45" stop-color="#FF6B2B" stop-opacity=".12"/><stop offset="1" stop-color="#FF6B2B" stop-opacity="0"/></radialGradient>
    <linearGradient id="metal" x1="0" x2="1"><stop stop-color="#4B5157"/><stop offset=".19" stop-color="#DCE0E3"/><stop offset=".46" stop-color="#737A81"/><stop offset=".7" stop-color="#F8FAFC"/><stop offset="1" stop-color="#63696F"/></linearGradient>
    <linearGradient id="nose" x1="0" x2="1"><stop stop-color="#788087"/><stop offset=".54" stop-color="#F8FAFC"/><stop offset="1" stop-color="#737A80"/></linearGradient>
    <linearGradient id="ring" x1="0" x2="1"><stop stop-color="#FF6B2B" stop-opacity=".1"/><stop offset=".45" stop-color="#F4C18A" stop-opacity=".9"/><stop offset="1" stop-color="#F59E0B" stop-opacity=".1"/></linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="25"/></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="#050608"/>
  <rect width="100%" height="100%" fill="url(#atmosphere)"/>
  ${motes}
  <ellipse cx="${centerX}" cy="${centerY + 240 * scale}" rx="${220 * scale}" ry="${90 * scale}" fill="url(#floor)" filter="url(#soft)"/>
  <g transform="translate(${centerX} ${centerY}) rotate(-17) scale(${scale})">
    <ellipse cx="0" cy="0" rx="310" ry="118" fill="none" stroke="#D9B78F" stroke-opacity=".2" stroke-width="1.2" transform="rotate(-29)"/>
    <ellipse cx="0" cy="0" rx="292" ry="104" fill="none" stroke="url(#ring)" stroke-width="4" transform="rotate(-29)"/>
    <ellipse cx="0" cy="0" rx="294" ry="104" fill="none" stroke="#FCA96A" stroke-opacity=".4" stroke-width="11" filter="url(#glow)" transform="rotate(-29)"/>
    <path d="M-22 177 L-49 240 L-20 224 L0 269 L18 224 L51 240 L24 177Z" fill="#3C4147" stroke="#AEB4BA" stroke-opacity=".62" stroke-width="2"/>
    <path d="M-31 171 L-29 -132 Q0 -197 29 -132 L32 171 Q0 191 -31 171Z" fill="url(#metal)" stroke="#F8FAFC" stroke-opacity=".42" stroke-width="2"/>
    <path d="M-29 -132 Q0 -198 29 -132 L23 -111 L-23 -111Z" fill="url(#nose)"/>
    <path d="M-19 -100 L-20 128" stroke="#F8FAFC" stroke-opacity=".35" stroke-width="3"/>
    <path d="M-31 126 H32 M-30 137 H31" stroke="#33383E" stroke-width="7"/>
    <path d="M-27 148 L-15 228 L0 212 L15 228 L27 148" fill="#555C62" stroke="#D6DADF" stroke-opacity=".58" stroke-width="2"/>
    <path d="M-14 218 L-10 268 L0 286 L10 268 L14 218Z" fill="#22262B" stroke="#838A90" stroke-opacity=".4"/>
    <ellipse cx="0" cy="-4" rx="58" ry="243" fill="none" stroke="#F7A75F" stroke-opacity=".15" stroke-width="2" filter="url(#glow)"/>
  </g>
  ${safeTitle ? `<text x="${Math.round(width * .075)}" y="${Math.round(height * .77)}" fill="#F8FAFC" font-family="Arial,sans-serif" font-size="${Math.round(height * .065)}" font-weight="500" letter-spacing="-2">${safeTitle}</text>` : ''}
  ${socialTitle ? `<text x="${Math.round(width * .075)}" y="${Math.round(height * .12)}" fill="#F5BC7D" font-family="Arial,sans-serif" font-size="${Math.round(height * .018)}" letter-spacing="1.6">${socialTitle}</text>` : ''}
  ${socialDescription ? `<text x="${Math.round(width * .075)}" y="${Math.round(height * .87)}" fill="#C1C6CE" font-family="Arial,sans-serif" font-size="${Math.round(height * .019)}">${socialDescription}</text>` : ''}
  ${footerText ? `<text x="${Math.round(width * .075)}" y="${Math.round(height * .92)}" fill="#94A3B8" font-family="Arial,sans-serif" font-size="${Math.round(height * .014)}">thrustMIT · Manipal</text>` : ''}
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
    artboard({ width: 1200, height: 630, title: metadata.title.split(' — ')[0].split(' | ')[0], label: 'thrustMIT · Student rocketry', description: metadata.imageAlt })
  );
}

await mkdir(path.join(ogDirectory, 'projects'), { recursive: true });
await mkdir(path.join(rootDir, 'public', 'posters'), { recursive: true });

for (const [index, project] of archivedProjects.entries()) {
  const metadata = projectRouteSeo[`/projects/${project.id}`];
  await writePng(
    path.join(ogDirectory, 'projects', `${project.id}.png`),
    artboard({ width: 1200, height: 630, index, title: project.name, label: 'Project archive · details under review', description: metadata.imageAlt })
  );
  await writeWebp(
    path.join(rootDir, 'public', 'posters', `archive-${project.id}.webp`),
    artboard({ width: 1100, height: 1100, index })
  );
}

const currentStageSource = path.join(scriptDir, 'assets', 'current-project-stage.png');
const currentStagePoster = path.join(rootDir, 'public', 'posters', 'current-project-pending.webp');
const currentStageMobilePoster = path.join(rootDir, 'public', 'posters', 'current-project-pending-mobile.webp');
try {
  const metadata = await sharp(currentStageSource).metadata();
  const cropSize = Math.min(metadata.width, metadata.height);
  const cropLeft = Math.max(0, Math.min(metadata.width - cropSize, Math.round(metadata.width * 0.72 - cropSize * 0.5)));
  const cropTop = Math.max(0, Math.round((metadata.height - cropSize) * 0.5));
  await sharp(currentStageSource).webp({ quality: 88, effort: 6 }).toFile(currentStagePoster);
  await sharp(currentStageSource)
    .extract({ left: cropLeft, top: cropTop, width: cropSize, height: cropSize })
    .resize(1100, 1100)
    .webp({ quality: 86, effort: 6 })
    .toFile(currentStageMobilePoster);
} catch {
  const fallback = artboard({ width: 1100, height: 1100, index: 2 });
  await writeWebp(currentStagePoster, fallback);
  await writeWebp(currentStageMobilePoster, fallback);
}

console.log(`Generated ${archivedProjects.length + 1} static WebP posters and ${Object.keys(routeSeo).length + archivedProjects.length} OpenGraph PNG previews.`);
