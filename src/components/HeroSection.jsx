import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { galleryItems, heroSlides } from '../data/media.js';
import { homeContent } from '../data/site.js';

const HERO_POSTER = galleryItems[0]?.src || '/posters/current-project-pending.webp';
const HERO_VIDEO = heroSlides[0]?.videoUrl;

const HeroSection = ({ onNavigate }) => {
  const hero = homeContent.hero;
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [allowVideo, setAllowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2)
      || (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2);

    if (!reducedMotion && !connection?.saveData && !lowPower && HERO_VIDEO) {
      const timer = window.setTimeout(() => setAllowVideo(true), 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (!allowVideo || !videoRef.current || !heroRef.current) return undefined;
    const video = videoRef.current;
    const heroNode = heroRef.current;
    let inView = false;
    const syncPlayback = () => {
      if (inView && !document.hidden) video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.05 });
    observer.observe(heroNode);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [allowVideo]);

  const scrollToSection = (event, sectionId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    event.preventDefault();
    window.history.pushState({}, '', `#${sectionId}`);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top - headerHeight - 12;
    window.scrollTo({ top: sectionTop, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section ref={heroRef} className="hero-launchpad" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img
          src={HERO_POSTER}
          alt=""
          loading="eager"
          onError={(event) => { event.currentTarget.style.display = 'none'; }}
        />
        {allowVideo && (
          <video
            ref={videoRef}
            src={HERO_VIDEO}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className={videoReady ? 'is-ready' : ''}
            onCanPlay={() => setVideoReady(true)}
          />
        )}
        <div className="hero-scrim" />
      </div>

      <div className="hero-body page-shell">
        <span className="section-eyebrow hero-eyebrow">
          <i aria-hidden="true" />
          {hero.index}
        </span>

        <h1 id="hero-title" className="hero-headline">
          {hero.title.split('\n').map((line, index) => (
            <span key={line} className={`hero-headline-line${index ? ' is-secondary' : ''}`}>
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="hero-footer-row">
          <p className="hero-summary">{hero.description}</p>
          <div className="hero-cta-group">
            <a
              className="pill-button pill-button-accent"
              href={hero.primaryAction.href}
              onClick={(event) => navigate(event, hero.primaryAction.href)}
            >
              {hero.primaryAction.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="pill-button pill-button-outline"
              href={hero.secondaryAction.href}
              onClick={(event) => navigate(event, hero.secondaryAction.href)}
            >
              {hero.secondaryAction.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-bottomline page-shell">
        <a className="hero-scroll-link" href="#current-project" onClick={(event) => scrollToSection(event, 'current-project')}>
          <ArrowDown size={15} aria-hidden="true" />
          {hero.scrollLabel}
        </a>
        <a className="hero-scroll-link hero-study-link" href="#cad-study" onClick={(event) => scrollToSection(event, 'cad-study')}>
          <ArrowDown size={15} aria-hidden="true" />
          {hero.modelActionLabel}
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
