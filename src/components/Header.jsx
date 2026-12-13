import { useEffect, useState } from 'react';
import { siteInfo } from '../data/site.js';
import SpringHover from './motion/SpringHover.jsx';

const getManipalTime = (date) => {
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true
  }).formatToParts(date);
  const hour = parts.find((part) => part.type === 'hour')?.value || '';
  const minute = parts.find((part) => part.type === 'minute')?.value || '';
  const period = parts.find((part) => part.type === 'dayPeriod')?.value?.toLowerCase() || '';
  const calendar = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(date);
  const dayNumber = calendar.find((part) => part.type === 'day')?.value || '';
  const month = calendar.find((part) => part.type === 'month')?.value || '';
  const year = calendar.find((part) => part.type === 'year')?.value || '';
  const day = `${dayNumber} ${month}, ${year}`;
  return { time: `${hour}:${minute}${period}`, date: day };
};

const Header = ({ onNavigate, onOpenMenu, introReady }) => {
  const [now, setNow] = useState(() => new Date());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!introReady) return undefined;
    const timer = window.setTimeout(() => setVisible(true), 150);
    return () => window.clearTimeout(timer);
  }, [introReady]);

  const time = getManipalTime(now);
  const handleNavigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <header className={`site-header${visible ? ' is-visible' : ''}`}>
      <div className="header-inner page-shell">
        <SpringHover as="a" className="brand-lockup" href="/" onClick={(event) => handleNavigate(event, '/')} aria-label={`${siteInfo.name} home`} lift={0} scale={1.04}>
          <span className="brand-mark" aria-hidden="true" /><span className="brand-wordmark">{siteInfo.name}</span>
        </SpringHover>

        <div className="header-actions">
          <div className="time-chip" aria-label={`Manipal local time ${time.time}, ${time.date}, Indian Standard Time`}>
            <span>Local time <i>IST</i></span>
            <strong>{time.time}</strong><b aria-hidden="true">•</b><span className="time-date">{time.date}</span>
          </div>
          <button className="menu-toggle" type="button" onClick={onOpenMenu} aria-label="Open navigation">
            <span className="menu-grid-icon" aria-hidden="true"><i /><i /><i /></span><span>Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
