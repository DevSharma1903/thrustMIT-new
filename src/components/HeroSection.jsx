import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { galleryItems, heroSlides } from '../data/media.js';
import { homeContent } from '../data/site.js';

const HERO_POSTER = galleryItems[0]?.src || '/posters/current-project-pending.webp';
const HERO_VIDEO = heroSlides[0]?.videoUrl;

const HeroSection = ({ onNavigate }) => {
  const hero = homeContent.hero;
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

  const scrollToSection = (event, sectionId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    event.preventDefault();
    window.history.pushState({}, '', `#${sectionId}`);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: section.offsetTop, behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  return (
    <section className="hero-launchpad" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img
          src={HERO_POSTER}
          alt=""
          loading="eager"
          fetchPriority="high"
          onError={(event) => { event.currentTarget.style.display = 'none'; }}
        />
        {allowVideo && (
          <video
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
          00 / THRUSTMIT · MANIPAL INSTITUTE OF TECHNOLOGY
        </span>

        <h1 id="hero-title" className="hero-headline">
          Student rocketry,
          <br />
          engineered end to end.
        </h1>

        <div className="hero-footer-row">
          <p className="hero-summary">
            A student engineering team at Manipal Institute of Technology designing, manufacturing, and testing high-power sounding rockets.
          </p>
          <div className="hero-cta-group">
            <a
              className="pill-button pill-button-accent"
              href="/projects"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                event.preventDefault();
                onNavigate('/projects');
              }}
            >
              Explore projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="pill-button pill-button-outline"
              href="/team"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                event.preventDefault();
                onNavigate('/team');
              }}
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
        <span className="hero-meta-line">{hero.location} / {hero.domain}</span>
      </div>
    </section>
  );
};

export default HeroSection;
