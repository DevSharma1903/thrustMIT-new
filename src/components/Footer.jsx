import { ArrowRight } from 'lucide-react';
import { siteInfo } from '../data/site.js';
import PillButton from './PillButton.jsx';

const Footer = ({ onNavigate, onOpenInquiry }) => {
  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="site-footer">
      <div className="footer-cta page-shell">
        <div><span className="section-eyebrow">Work with thrustMIT</span><h2>Interested in supporting the team?</h2></div>
        <PillButton as="button" type="button" variant="light" onClick={onOpenInquiry}>Get in touch <ArrowRight size={16} aria-hidden="true" /></PillButton>
      </div>
      <div className="footer-main page-shell">
        <div className="footer-signoff">
          <a href="/" onClick={(event) => navigate(event, '/')} className="footer-wordmark"><span className="brand-mark" aria-hidden="true" />{siteInfo.name}</a>
          <p>{siteInfo.descriptor}<br />{siteInfo.affiliation}</p>
        </div>
        <nav aria-label="Footer navigation" className="footer-links">
          <h3>Navigate</h3>
          <a href="/team" onClick={(event) => navigate(event, '/team')}>Team</a>
          <a href="/alumni" onClick={(event) => navigate(event, '/alumni')}>Alumni</a>
          <a href="/join" onClick={(event) => navigate(event, '/join')}>Join</a>
          <a href="/blog" onClick={(event) => navigate(event, '/blog')}>Blog</a>
          <a href="/gallery" onClick={(event) => navigate(event, '/gallery')}>Gallery</a>
        </nav>
        <nav aria-label="Project archive" className="footer-links">
          <h3>Project archive</h3>
          <a href="/#projects" onClick={(event) => navigate(event, '/#projects')}>All past projects</a>
        </nav>
        <div className="footer-contact">
          <h3>Contact</h3>
          <button type="button" onClick={onOpenInquiry}>Open inquiry form</button>
          <a href={`mailto:${siteInfo.contactEmail}`}>{siteInfo.contactEmail}</a>
          <a href="/rocket-wiki" onClick={(event) => navigate(event, '/rocket-wiki')}>Rocket Wiki</a>
        </div>
      </div>
      <div className="footer-bottom page-shell"><span>© {new Date().getFullYear()} {siteInfo.name}</span><span>{siteInfo.locationLabel.replace(' / ', ' · ')}</span><span>Project details in preparation</span></div>
      <div className="footer-watermark" aria-hidden="true">THRUSTMIT</div>
    </footer>
  );
};

export default Footer;
