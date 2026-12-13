import { useEffect } from 'react';
import { getRouteSeo } from '../data/seo.js';
import { siteInfo } from '../data/site.js';
import { projectsIndexPath, projectsIndexSeo } from '../projectArchiveRoute.js';

const ensureMeta = (selector, attributes, value) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([key, attributeValue]) => element.setAttribute(key, attributeValue));
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
};

const SeoHead = ({ path }) => {
  useEffect(() => {
    const metadata = path === projectsIndexPath ? projectsIndexSeo : getRouteSeo(path);
    const title = metadata.title.replaceAll('â€”', '—');
    const description = metadata.description.replaceAll('â€”', '—');
    document.title = title;

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = metadata.canonical;

    ensureMeta('meta[name="description"]', { name: 'description' }, description);
    ensureMeta('meta[property="og:type"]', { property: 'og:type' }, metadata.type);
    ensureMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, siteInfo.name);
    ensureMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    ensureMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    ensureMeta('meta[property="og:url"]', { property: 'og:url' }, metadata.canonical);
    ensureMeta('meta[property="og:image"]', { property: 'og:image' }, `${siteInfo.origin}${metadata.image}`);
    ensureMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, metadata.imageAlt);
    ensureMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, `${siteInfo.origin}${metadata.image}`);
  }, [path]);

  return null;
};

export default SeoHead;
