import { ArrowUpRight } from 'lucide-react';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';

const NotFoundPage = ({ onNavigate }) => (
  <div className="inner-page not-found-page">
    <PageHeader {...routeContent.notFound} />
    <section className="section-frame not-found-links">
      {routeContent.notFound.links.map((link, index) => (
        <Reveal key={link.label} as="a" className="not-found-link" href={link.href} onClick={(event) => { event.preventDefault(); onNavigate(link.href); }} delay={index * 0.05}>
          <span>{String(index + 1).padStart(2, '0')}</span><strong>{link.label}</strong><ArrowUpRight size={18} aria-hidden="true" />
        </Reveal>
      ))}
    </section>
  </div>
);

export default NotFoundPage;
