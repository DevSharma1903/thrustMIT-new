import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { siteInfo } from '../data/site.js';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Team', href: '/team' },
  { label: 'Alumni', href: '/alumni' },
  { label: 'Blog', href: '/blog' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Join', href: '/join' },
  { label: 'Rocket Wiki', href: '/rocket-wiki' }
];

const NavMenu = ({ open, onClose, onNavigate, onOpenInquiry }) => {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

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
    event.preventDefault();
    onClose();
    onNavigate(href);
  };
  const localTime = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(now).replace(' ', '').toLowerCase();
  const dateParts = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(now);
  const localDate = `${dateParts.find((part) => part.type === 'day')?.value} ${dateParts.find((part) => part.type === 'month')?.value}, ${dateParts.find((part) => part.type === 'year')?.value}`;

  return (
    <div className="nav-menu-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <nav className="nav-menu" aria-label="Full-screen navigation" aria-modal="true" role="dialog">
        <div className="nav-menu-top">
          <a className="brand-lockup brand-lockup-inverse" href="/" onClick={(event) => handleNavigate(event, '/')}>
            <span className="brand-mark" aria-hidden="true" /><span className="brand-wordmark">{siteInfo.name}</span>
          </a>
          <button ref={closeRef} className="menu-close-button" type="button" onClick={onClose}><span>CLOSE</span><X size={18} /></button>
        </div>
        <div className="nav-menu-content">
          <div className="nav-menu-list">
            {items.map((item, index) => (
              <a key={item.label} href={item.href} onClick={(event) => handleNavigate(event, item.href)} style={{ '--menu-index': index }}>
                <span>{String(index + 1).padStart(2, '0')}</span><strong>{item.label}</strong>
              </a>
            ))}
          </div>
        </div>
        <div className="nav-menu-bottom">
          <span className="menu-local-time">Manipal local time · {localTime} · {localDate} (IST)</span>
          <button type="button" className="menu-contact-link" onClick={() => { onClose(); onOpenInquiry(); }}>Get in touch <span aria-hidden="true">→</span></button>
        </div>
      </nav>
    </div>
  );
};

export default NavMenu;
