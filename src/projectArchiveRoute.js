import { siteInfo } from './data/site.js';

export const projectsIndexPath = '/projects';

export const projectsIndexSeo = {
  title: 'Projects & Archive — thrustMIT',
  description: 'View the current project status and browse archived thrustMIT project records.',
  canonical: `${siteInfo.origin}${projectsIndexPath}`,
  image: '/og/home.png',
  imageAlt: 'thrustMIT projects and archive preview',
  type: 'website'
};
