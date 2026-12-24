import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { heroLogo } from '../data/media.js';
import { siteInfo } from '../data/site.js';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Subsystems', href: '/subsystems/aerodynamics' },
  { label: 'Team', href: '/team' },
  { label: 'Alumni', href: '/alumni' },
  { label: 'Journal', href: '/blog' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Join', href: '/join' }
];

const NavMenu = ({ open, onClose, onNavigate, onOpenInquiry }) => {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) {
      previousFocusRef.current?.focus?.();
      return undefined;
    }
    previousFocusRef.current = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const focusable = [...document.querySelectorAll('.nav-menu a[href], .nav-menu button:not([disabled])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  const handleNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onClose();
    onNavigate(href);
  };

  return (
    <div className="nav-menu-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <nav className="nav-menu" aria-label="Full-screen navigation" aria-modal="true" role="dialog">
        <div className="nav-menu-top">
          <a className="brand-lockup" aria-label={`${siteInfo.name} home`} href="/" onClick={(event) => handleNavigate(event, '/')}>
            <img className="brand-logo" {...heroLogo} alt="" />
          </a>
          <button ref={closeRef} className="menu-close-button" type="button" onClick={onClose}>
            <span>CLOSE</span>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="nav-menu-content">
          <div className="nav-menu-list">
            {items.map((item, index) => (
              <a key={item.label} href={item.href} onClick={(event) => handleNavigate(event, item.href)} style={{ '--menu-index': index }}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{item.label}</strong>
              </a>
            ))}
          </div>
        </div>
        <div className="nav-menu-bottom">
          <span className="menu-local-time">{siteInfo.affiliation} · {siteInfo.locationLabel.replace(' / ', ', ')}</span>
          <button type="button" className="menu-contact-link" onClick={() => { onClose(); onOpenInquiry(); }}>
            Get in touch <span aria-hidden="true">→</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default NavMenu;
