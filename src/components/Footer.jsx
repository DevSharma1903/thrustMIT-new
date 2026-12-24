import { ArrowUpRight } from 'lucide-react';
import { heroLogo } from '../data/media.js';
import { siteInfo } from '../data/site.js';

const Footer = ({ onNavigate, onOpenInquiry, compact, showSupportCta = true }) => {
  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  if (compact) {
    return (
      <footer className="site-footer site-footer--compact">
        <div className="compact-footer-inner page-shell">
          <a href="/" onClick={(event) => navigate(event, '/')} className="footer-wordmark" aria-label={`${siteInfo.name} home`}>
            <img className="brand-logo" {...heroLogo} alt="" />
          </a>
          <nav className="compact-footer-links" aria-label="Footer navigation">
            <a href="/projects" onClick={(event) => navigate(event, '/projects')}>Projects</a>
            <button id="contact" type="button" onClick={onOpenInquiry}>Contact</button>
          </nav>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      {showSupportCta && (
        <div className="footer-cta page-shell">
          <div>
            <span className="section-eyebrow">Work with us</span>
            <h2>Interested in supporting the team?</h2>
          </div>
          <button className="pill-button pill-button-accent" type="button" onClick={onOpenInquiry}>
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="footer-main page-shell">
        <div className="footer-signoff">
          <a href="/" onClick={(event) => navigate(event, '/')} className="footer-wordmark" aria-label={`${siteInfo.name} home`}>
            <img className="brand-logo" {...heroLogo} alt="" />
          </a>
          <p>{siteInfo.descriptor}<br />{siteInfo.affiliation}</p>
        </div>

        <nav aria-label="Footer navigation" className="footer-links">
          <h3>Navigate</h3>
          <a href="/team" onClick={(event) => navigate(event, '/team')}>Team</a>
          <a href="/alumni" onClick={(event) => navigate(event, '/alumni')}>Alumni</a>
          <a href="/join" onClick={(event) => navigate(event, '/join')}>Join</a>
          <a href="/blog" onClick={(event) => navigate(event, '/blog')}>Journal</a>
          <a href="/gallery" onClick={(event) => navigate(event, '/gallery')}>Gallery</a>
        </nav>

        <nav aria-label="Project archive" className="footer-links">
          <h3>Projects</h3>
          <a href="/projects" onClick={(event) => navigate(event, '/projects')}>Project archive</a>
          <a href="/projects/varuna" onClick={(event) => navigate(event, '/projects/varuna')}>Varuna</a>
          <a href="/projects/vayuvega" onClick={(event) => navigate(event, '/projects/vayuvega')}>Vayuvega</a>
        </nav>

        <div id="contact" className="footer-contact">
          <h3>Contact</h3>
          <button type="button" onClick={onOpenInquiry}>Open inquiry form</button>
          <a href={`mailto:${siteInfo.contactEmail}`}>{siteInfo.contactEmail}</a>
        </div>
      </div>

      <div className="footer-bottom page-shell">
        <span>© {new Date().getFullYear()} {siteInfo.name}</span>
        <span>{siteInfo.locationLabel.replace(' / ', ' · ')}</span>
      </div>
    </footer>
  );
};

export default Footer;
