import { archivedProjects } from './projects.js';
import { siteInfo } from './site.js';

const page = (title, description, path, image, imageAlt = 'thrustMIT editorial preview') => ({
  title,
  description,
  canonical: `${siteInfo.origin}${path === '/' ? '/' : path}`,
  image,
  imageAlt,
  type: 'website'
});

export const routeSeo = {
  '/': page(
    'thrustMIT — Student Rocketry at Manipal Institute of Technology',
    'Meet thrustMIT, the student rocketry team at Manipal Institute of Technology. Explore the team, current project status, and project archive.',
    '/',
    '/og/home.png',
    'thrustMIT — student rocketry at Manipal Institute of Technology'
  ),
  '/team': page(
    'The Team — thrustMIT',
    'Meet the students and advisors behind the thrustMIT rocketry team.',
    '/team',
    '/og/team.png',
    'thrustMIT team editorial preview'
  ),
  '/alumni': page(
    'Alumni Archive — thrustMIT',
    'Browse the thrustMIT alumni archive by season.',
    '/alumni',
    '/og/alumni.png',
    'thrustMIT alumni archive editorial preview'
  ),
  '/join': page(
    'Join the Team — thrustMIT',
    'See the current recruitment status and contact thrustMIT.',
    '/join',
    '/og/join.png',
    'Contact thrustMIT'
  ),
  '/blog': page(
    'Team Journal — thrustMIT',
    'Read public articles from thrustMIT.',
    '/blog',
    '/og/journal.png',
    'thrustMIT journal editorial preview'
  ),
  '/gallery': page(
    'Image Archive — thrustMIT',
    'Browse the public thrustMIT image archive.',
    '/gallery',
    '/og/gallery.png',
    'thrustMIT image archive editorial preview'
  ),
  '/rocket-wiki': page(
    'Rocket Wiki — In Preparation | thrustMIT',
    'The thrustMIT Rocket Wiki is being prepared for a future release.',
    '/rocket-wiki',
    '/og/wiki.png',
    'thrustMIT Rocket Wiki status'
  ),
  '/404': page(
    'Page Not Found — thrustMIT',
    'This address does not match a public thrustMIT page. Use the shared navigation to find a core page.',
    '/404',
    '/og/404.png',
    'thrustMIT page not found'
  )
};

export const projectRouteSeo = Object.fromEntries(archivedProjects.map((project) => {
  const path = `/projects/${project.id}`;
  return [path, page(
    `${project.name} — Project Archive | thrustMIT`,
    `${project.name} is listed in the thrustMIT project archive. Historical specifications and results are being reviewed before publication.`,
    path,
    `/og/projects/${project.id}.png`,
    `${project.name} project archive preview`
  )];
}));

export const getRouteSeo = (path) => {
  const normalizedPath = path.replace(/\/+$/, '') || '/';
  return routeSeo[normalizedPath] || projectRouteSeo[normalizedPath] || routeSeo['/404'];
};

export const staticSeoRoutes = [
  ...Object.entries(routeSeo).map(([path, metadata]) => ({ path, metadata })),
  ...Object.entries(projectRouteSeo).map(([path, metadata]) => ({ path, metadata }))
];

export const sitemapPaths = staticSeoRoutes
  .map(({ path }) => path)
  .filter((path) => path !== '/404');
