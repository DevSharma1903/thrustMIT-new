import { ArrowUpRight } from 'lucide-react';
import { siteInfo } from '../data/site.js';

const navLinks = [
  { label: 'Projects', href: '/projects', pages: ['projects', 'project-detail'] },
  { label: 'Team', href: '/team', pages: ['team', 'alumni'] },
  { label: 'Journal', href: '/blog', pages: ['blog'] },
  { label: 'Gallery', href: '/gallery', pages: ['gallery'] }
];

const Header = ({ currentPage, onNavigate, onOpenMenu, onOpenInquiry }) => {
  const handleNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="site-header is-visible">
      <div className="header-inner page-shell">
        <a className="brand-lockup" href="/" onClick={(event) => handleNavigate(event, '/')} aria-label={`${siteInfo.name} home`}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-wordmark">{siteInfo.name}</span>
        </a>

        <nav className="header-primary-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavigate(event, item.href)}
              aria-current={item.pages.includes(currentPage) ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="header-contact" type="button" onClick={onOpenInquiry}>
            Contact <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <button className="menu-toggle" type="button" onClick={onOpenMenu} aria-label="Open navigation">
            <span className="menu-grid-icon" aria-hidden="true"><i /><i /><i /></span>
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
