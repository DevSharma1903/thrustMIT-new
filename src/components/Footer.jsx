import { ArrowUpRight } from 'lucide-react';
import { footerNavigation, shellContent, siteInfo } from '../data/site.js';

const Footer = ({ onNavigate }) => {
  const handleNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate?.(href);
  };

  return (
    <footer className="site-footer">
      <div className="footer-topline"><span>{siteInfo.name.toUpperCase()} / {siteInfo.locationLabel.split(' / ')[0]}</span><span>{shellContent.footerEndLabel} <b>+</b></span></div>
      <div className="footer-main">
        <div className="footer-signoff">
          <a href="/" onClick={(event) => handleNavigate(event, '/')} className="footer-wordmark">{siteInfo.name}<span>.</span></a>
          <p>{siteInfo.descriptor}<br />{siteInfo.affiliation}</p>
        </div>
        <nav aria-label={shellContent.footerNavigationLabel} className="footer-links">
          {footerNavigation.map((item) => (
            <a key={item.label} href={item.href} onClick={(event) => handleNavigate(event, item.href)}>
              {item.label}<ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a className="footer-contact" href={`mailto:${siteInfo.contactEmail}`}>
          <span>{shellContent.footerContactLabel}</span><strong>{siteInfo.contactEmail}</strong>
        </a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteInfo.name}</span><span>{shellContent.footerBuildNote}</span></div>
    </footer>
  );
};

export default Footer;
