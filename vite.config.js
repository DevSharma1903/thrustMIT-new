import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { routeSeo, sitemapPaths, staticSeoRoutes } from './src/data/seo.js';
import { siteInfo } from './src/data/site.js';
import { projectsIndexPath, projectsIndexSeo } from './src/projectArchiveRoute.js';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const renderSeo = (metadata) => `
<title>${escapeHtml(metadata.title)}</title>
<meta name="description" content="${escapeHtml(metadata.description)}" />
<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />
<meta property="og:type" content="${escapeHtml(metadata.type)}" />
<meta property="og:site_name" content="${escapeHtml(siteInfo.name)}" />
<meta property="og:title" content="${escapeHtml(metadata.title)}" />
<meta property="og:description" content="${escapeHtml(metadata.description)}" />
<meta property="og:url" content="${escapeHtml(metadata.canonical)}" />
<meta property="og:image" content="${escapeHtml(`${siteInfo.origin}${metadata.image}`)}" />
<meta property="og:image:alt" content="${escapeHtml(metadata.imageAlt)}" />
<meta property="og:image:type" content="image/png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />
<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />
<meta name="twitter:image" content="${escapeHtml(`${siteInfo.origin}${metadata.image}`)}" />`;

const renderStaticRoute = (metadata, scriptFile, cssFiles) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="https://pub-5e90a2f5e8c44905a47c1b15177024fe.r2.dev/public/black_logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${renderSeo(metadata)}
    ${cssFiles.map((file) => `<link rel="stylesheet" crossorigin href="/${file}" />`).join('\n    ')}
  </head>
  <body>
    <div id="root"></div>
    <script type="module" crossorigin src="/${scriptFile}"></script>
  </body>
</html>`;

const staticSeoPlugin = () => ({
  name: 'thrustmit-static-seo-routes',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const withoutInitialSeo = html
        .replace(/<title>[\s\S]*?<\/title>/i, '')
        .replace(/<meta\s+name="description"[^>]*>/i, '');
      return withoutInitialSeo.replace('</head>', `${renderSeo(routeSeo['/'])}\n  </head>`);
    }
  },
  generateBundle(_outputOptions, bundle) {
    const entry = Object.values(bundle).find((asset) => asset.type === 'chunk' && asset.isEntry);
    if (!entry) throw new Error('Static SEO route generation could not find the application entry chunk.');
    const cssFiles = Object.values(bundle)
      .filter((asset) => asset.type === 'asset' && asset.fileName.endsWith('.css'))
      .map((asset) => asset.fileName);

    const publicRoutes = [...staticSeoRoutes, { path: projectsIndexPath, metadata: projectsIndexSeo }];
    for (const { path: routePath, metadata } of publicRoutes) {
      if (routePath === '/') continue;
      const routeFile = `${routePath.slice(1)}/index.html`;
      this.emitFile({
        type: 'asset',
        fileName: routeFile,
        source: renderStaticRoute(metadata, entry.fileName, cssFiles)
      });
    }

    this.emitFile({
      type: 'asset',
      fileName: '404.html',
      source: renderStaticRoute(routeSeo['/404'], entry.fileName, cssFiles)
    });

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...sitemapPaths, projectsIndexPath].map((path) => `  <url><loc>${escapeHtml(`${siteInfo.origin}${path === '/' ? '/' : path}`)}</loc></url>`).join('\n')}\n</urlset>`;
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\nSitemap: ${siteInfo.origin}/sitemap.xml\n`
    });
  }
});

export default defineConfig({
  plugins: [react(), staticSeoPlugin()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  optimizeDeps: {
    include: ['framer-motion', 'clsx', 'tailwind-merge']
  }
});
