import { ArrowUpRight } from 'lucide-react';
import { contactContent, siteInfo } from '../data/site.js';
import PillButton from './PillButton.jsx';

const Contact = ({ onOpenInquiry }) => (
  <section id="contact" className="contact-section page-shell" aria-labelledby="contact-title">
    <div className="contact-copy">
      <span className="section-eyebrow">Contact</span>
      <h2 id="contact-title">{contactContent.title}</h2>
      <p>{contactContent.description}</p>
      <a className="contact-email" href={`mailto:${siteInfo.contactEmail}`}>{siteInfo.contactEmail}<ArrowUpRight size={15} aria-hidden="true" /></a>
    </div>
    <div className="contact-action-block">
      <PillButton as="button" type="button" variant="dark" onClick={onOpenInquiry}>Get in touch <ArrowUpRight size={16} aria-hidden="true" /></PillButton>
      <p>Messages are sent through the team's existing contact service. If it is unavailable, the form provides the team email.</p>
    </div>
  </section>
);

export default Contact;
