import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { staticSeoRoutes } from '../src/data/seo.js';
import { siteInfo } from '../src/data/site.js';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(scriptDir, '..', 'dist');
const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const cleanText = (value) => String(value).replaceAll('â€”', '—');

const replaceMeta = (html, selector, tag) => {
  const expression = new RegExp(`<meta\\s+${selector}[^>]*>`, 'i');
  return html.replace(expression, tag);
};

const buildShell = ({ title, description, canonical, image, imageAlt }) => {
  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(cleanText(title))}</title>`);
  html = replaceMeta(html, 'name="description"', `<meta name="description" content="${escapeHtml(cleanText(description))}" />`);
  html = replaceMeta(html, 'property="og:title"', `<meta property="og:title" content="${escapeHtml(cleanText(title))}" />`);
  html = replaceMeta(html, 'property="og:description"', `<meta property="og:description" content="${escapeHtml(cleanText(description))}" />`);
  html = replaceMeta(html, 'property="og:url"', `<meta property="og:url" content="${escapeHtml(canonical)}" />`);
  html = replaceMeta(html, 'property="og:image"', `<meta property="og:image" content="${escapeHtml(`${siteInfo.origin}${image}`)}" />`);
  html = replaceMeta(html, 'property="og:image:alt"', `<meta property="og:image:alt" content="${escapeHtml(cleanText(imageAlt))}" />`);
  html = replaceMeta(html, 'name="twitter:title"', `<meta name="twitter:title" content="${escapeHtml(cleanText(title))}" />`);
  html = replaceMeta(html, 'name="twitter:description"', `<meta name="twitter:description" content="${escapeHtml(cleanText(description))}" />`);
  html = replaceMeta(html, 'name="twitter:image"', `<meta name="twitter:image" content="${escapeHtml(`${siteInfo.origin}${image}`)}" />`);
  return html.replace(/<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeHtml(canonical)}" />`);
};

for (const route of staticSeoRoutes) {
  const shell = buildShell(route.metadata);
  const relative = route.path === '/' ? 'index.html' : path.join(route.path.replace(/^\//, ''), 'index.html');
  const output = path.join(distDir, relative);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, shell, 'utf8');
  if (route.path === '/404') await writeFile(path.join(distDir, '404.html'), shell, 'utf8');
}

await copyFile(path.join(distDir, 'og', 'blog.png'), path.join(distDir, 'og', 'journal.png'));
await copyFile(path.join(distDir, 'og', 'rocket-wiki.png'), path.join(distDir, 'og', 'wiki.png'));
console.log(`Generated static route shells for ${staticSeoRoutes.length} public routes.`);
