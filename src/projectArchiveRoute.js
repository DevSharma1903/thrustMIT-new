import { siteInfo } from './data/site.js';

export const projectsIndexPath = '/projects';
export const projectsIndexTitle = 'Projects';
export const projectsIndexDescription = 'An archive of our past rockets.';

export const projectsIndexSeo = {
  title: `${projectsIndexTitle} | ${siteInfo.name}`,
  description: projectsIndexDescription,
  canonical: `${siteInfo.origin}${projectsIndexPath}`,
  image: '/og/home.png',
  imageAlt: 'thrustMIT project archive preview',
  type: 'website'
};
