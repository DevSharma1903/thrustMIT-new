import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { routeContent, siteInfo } from '../data/site.js';
import PageHeader from './PageHeader.jsx';

const JoinTeam = ({ onNavigate }) => (
  <div className="inner-page join-page">
    <PageHeader {...routeContent.join} />
    <section className="section-frame join-status-section">
      <span className="status-badge"><i aria-hidden="true" />{routeContent.join.statusBadge}</span>
      <h2>{routeContent.join.statusTitle}</h2>
      <p>{routeContent.join.statusDescription}</p>
      <div className="join-actions">
        <a className="button-primary" href={`mailto:${siteInfo.contactEmail}?subject=${encodeURIComponent(routeContent.join.emailSubject)}`}><Mail size={16} aria-hidden="true" />{routeContent.join.emailAction}<ArrowUpRight size={15} aria-hidden="true" /></a>
        <a className="button-text" href="/#contact" onClick={(event) => { event.preventDefault(); onNavigate('/#contact'); }}><ArrowLeft size={15} aria-hidden="true" />{routeContent.join.contactAction}</a>
      </div>
    </section>
  </div>
);

export default JoinTeam;
