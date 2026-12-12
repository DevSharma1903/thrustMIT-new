import { useEffect } from 'react';
import { getRouteSeo } from '../data/seo.js';
import { siteInfo } from '../data/site.js';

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
    const metadata = getRouteSeo(path);
    document.title = metadata.title;

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = metadata.canonical;

    ensureMeta('meta[name="description"]', { name: 'description' }, metadata.description);
    ensureMeta('meta[property="og:type"]', { property: 'og:type' }, metadata.type);
    ensureMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, siteInfo.name);
    ensureMeta('meta[property="og:title"]', { property: 'og:title' }, metadata.title);
    ensureMeta('meta[property="og:description"]', { property: 'og:description' }, metadata.description);
    ensureMeta('meta[property="og:url"]', { property: 'og:url' }, metadata.canonical);
    ensureMeta('meta[property="og:image"]', { property: 'og:image' }, `${siteInfo.origin}${metadata.image}`);
    ensureMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, metadata.imageAlt);
    ensureMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, metadata.title);
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, metadata.description);
    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, `${siteInfo.origin}${metadata.image}`);
  }, [path]);

  return null;
};

export default SeoHead;
