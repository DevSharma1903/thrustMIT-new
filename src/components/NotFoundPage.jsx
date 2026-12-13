import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';

const NotFoundPage = ({ onNavigate }) => (
  <div className="inner-page not-found-page">
    <PageHeader {...routeContent.notFound} />
    <section className="section-frame not-found-links" aria-label="Core pages">
      {routeContent.notFound.links.map((link) => (
        <a key={link.label} className="not-found-link" href={link.href} onClick={(event) => { event.preventDefault(); onNavigate(link.href); }}>
          <strong>{link.label}</strong><span>Explore</span>
        </a>
      ))}
    </section>
  </div>
);

export default NotFoundPage;
