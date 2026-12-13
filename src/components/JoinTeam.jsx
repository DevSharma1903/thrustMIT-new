import { ArrowRight, Mail } from 'lucide-react';
import { routeContent, siteInfo } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import PillButton from './PillButton.jsx';

const JoinTeam = ({ onOpenInquiry }) => (
  <div className="inner-page join-page">
    <PageHeader {...routeContent.join} />
    <section className="section-frame join-status-section">
      <span className="status-badge"><i aria-hidden="true" />{routeContent.join.statusBadge.replace(' / ', ' · ').toLowerCase()}</span>
      <h2>{routeContent.join.statusTitle}</h2>
      <p>{routeContent.join.statusDescription}</p>
      <div className="join-actions">
        <a className="pill-button pill-button-dark" href={`mailto:${siteInfo.contactEmail}?subject=${encodeURIComponent(routeContent.join.emailSubject)}`}><Mail size={16} aria-hidden="true" />{routeContent.join.emailAction}</a>
        <PillButton as="button" type="button" variant="outline" onClick={onOpenInquiry}>{routeContent.join.contactAction}<ArrowRight size={15} aria-hidden="true" /></PillButton>
      </div>
    </section>
  </div>
);

export default JoinTeam;
