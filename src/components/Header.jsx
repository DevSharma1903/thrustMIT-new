import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { shellContent, siteInfo, siteNavigation } from '../data/site.js';

const Header = ({ currentPage, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <header className="site-header">
      <a className="brand-lockup" href="/" onClick={(event) => handleNavigate(event, '/')} aria-label={`${siteInfo.name} home`}>
        <span className="brand-mark" aria-hidden="true">{siteInfo.name.charAt(0).toUpperCase()}<span>+</span></span>
        <span className="brand-wordmark">{siteInfo.name.slice(0, -3)}<span>{siteInfo.name.slice(-3)}</span></span>
      </a>

      <button
        ref={menuToggleRef}
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? shellContent.closeMenuLabel : shellContent.openMenuLabel}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav id="mobile-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label={shellContent.mainNavigationLabel}>
        {siteNavigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(event) => handleNavigate(event, item.href)}
            aria-current={item.page === currentPage && !item.href.includes('#') ? 'page' : undefined}
            className="nav-link"
          >
            {item.label}<span aria-hidden="true" className="nav-mark">↗</span>
          </a>
        ))}
        <a className="nav-contact" href="/#contact" onClick={(event) => handleNavigate(event, '/#contact')}>
          {shellContent.contactAction} <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <span className="header-coordinate" aria-hidden="true">{siteInfo.locationLabel}</span>
    </header>
  );
};

export default Header;
