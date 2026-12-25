import { heroLogo } from '../data/media.js';
import { shellContent, siteInfo, siteNavigation } from '../data/site.js';

const Footer = ({ onNavigate, onOpenInquiry, showSupportCta = true }) => {
  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="site-footer">
      {showSupportCta && (
        <div className="footer-cta page-shell">
          <div>
            <span className="section-eyebrow">Work with us</span>
            <h2>Interested in supporting the team?</h2>
          </div>
          <a className="pill-button pill-button-accent" href="/sponsorship" onClick={(event) => navigate(event, '/sponsorship')}>
            View sponsorship packages
          </a>
        </div>
      )}

      <div className="footer-main page-shell">
        <div className="footer-signoff">
          <a href="/" onClick={(event) => navigate(event, '/')} className="footer-wordmark" aria-label={`${siteInfo.name} home`}>
            <img className="brand-logo" {...heroLogo} alt="" />
          </a>
          <p>{siteInfo.descriptor}<br />{siteInfo.affiliation}</p>
        </div>

        <nav aria-label={shellContent.footerNavigationLabel} className="footer-links">
          <h3>Navigate</h3>
          <ul>
            {siteNavigation.map(({ label, href }) => (
              <li key={href}><a href={href} onClick={(event) => navigate(event, href)}>{label}</a></li>
            ))}
          </ul>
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
