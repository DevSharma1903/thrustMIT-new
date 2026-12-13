import { ArrowLeft } from 'lucide-react';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';

const ComingSoon = ({ onNavigate }) => (
  <div className="inner-page wiki-page">
    <PageHeader {...routeContent.wiki} />
    <section className="section-frame wiki-status">
      <span className="status-badge"><i aria-hidden="true" />{routeContent.wiki.statusBadge.replace('STATUS: ', '').toLowerCase()}</span>
      <h2>{routeContent.wiki.statusTitle}</h2>
      <p>{routeContent.wiki.statusDescription}</p>
      <a className="button-glass" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/'); }}><ArrowLeft size={15} aria-hidden="true" />{routeContent.wiki.backAction}</a>
    </section>
  </div>
);

export default ComingSoon;
