import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { galleryItems, heroLogo, heroSlides } from '../data/media.js';
import { heroLogoGlyphs, heroLogoViewBox } from '../data/hero-logo-paths.js';
import { homeContent, siteInfo } from '../data/site.js';

const HERO_POSTER = galleryItems[0]?.src || '/posters/current-project-pending.webp';
const HERO_SLIDE = heroSlides[0];
let homeIntroPlayed = false;

const HeroSection = () => {
  const hero = homeContent.hero;
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [allowVideo, setAllowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [mediaSettled, setMediaSettled] = useState(false);
  const [introFilled, setIntroFilled] = useState(false);
  const [introExiting, setIntroExiting] = useState(false);
  const [introVisible, setIntroVisible] = useState(() =>
    !homeIntroPlayed && window.location.pathname === '/' && !window.location.hash
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    && performance.getEntriesByType('navigation')[0]?.name === window.location.href
  );

  useEffect(() => {
    if (!introVisible) return undefined;
    homeIntroPlayed = true;
    const finish = () => setIntroVisible(false);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreferenceChange = () => { if (preference.matches) finish(); };
    const deadline = window.setTimeout(() => setIntroExiting(true), 2200);
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      window.clearTimeout(deadline);
      preference.removeEventListener('change', onPreferenceChange);
    };
  }, [introVisible]);

  useEffect(() => {
    if (introFilled && mediaSettled) setIntroExiting(true);
  }, [introFilled, mediaSettled]);

  useEffect(() => {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lowPower = (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2)
      || (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2);

    if (connection?.saveData || lowPower || !HERO_SLIDE?.videoUrl) {
      setMediaSettled(true);
      return undefined;
    }

    const syncPreference = () => {
      setAllowVideo(!motionPreference.matches);
      if (motionPreference.matches) setVideoReady(false);
    };
    const timer = window.setTimeout(syncPreference, 120);
    motionPreference.addEventListener('change', syncPreference);
    return () => {
      window.clearTimeout(timer);
      motionPreference.removeEventListener('change', syncPreference);
    };
  }, []);

  const holdVideoForIntro = introVisible && !introExiting;

  useEffect(() => {
    if (!allowVideo || holdVideoForIntro || !videoRef.current || !heroRef.current) return undefined;
    const video = videoRef.current;
    const heroNode = heroRef.current;
    let inView = false;
    const syncPlayback = () => {
      if (inView && !document.hidden && !videoPaused) video.play().catch(() => {});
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
  }, [allowVideo, holdVideoForIntro, videoPaused]);

  return (
    <>
      {introVisible && (
        <div
          className={`landing-intro${introExiting ? ' is-exiting' : ''}`}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && introExiting) setIntroVisible(false);
          }}
        >
          <svg className="landing-intro-logo" viewBox={heroLogoViewBox} overflow="visible">
            {heroLogoGlyphs.map(({ id, paths }, index) => (
              <g className="landing-intro-glyph" key={id} style={{ '--glyph-index': index }}>
                <g className="landing-intro-outline" fill="none" stroke="#e4e9ed" strokeLinejoin="round">
                  {paths.filter(({ outline }) => outline).map(({ d }) => (
                    <path key={d} d={d} pathLength="1" />
                  ))}
                </g>
                <g
                  className="landing-intro-fill"
                  onAnimationEnd={index === heroLogoGlyphs.length - 1 ? () => setIntroFilled(true) : undefined}
                >
                  {paths.map(({ d, fill }, pathIndex) => <path key={pathIndex} d={d} fill={fill} />)}
                </g>
              </g>
            ))}
          </svg>
        </div>
      )}
      <section ref={heroRef} className="hero-launchpad" aria-labelledby="hero-title">
        <div className="hero-stage">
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
                src={HERO_SLIDE.videoUrl}
                poster={HERO_POSTER}
                muted
                loop
                playsInline
                preload="auto"
                className={videoReady ? 'is-ready' : ''}
                onCanPlay={() => {
                  setVideoReady(true);
                  setMediaSettled(true);
                }}
                onError={() => setMediaSettled(true)}
              />
            )}
            <div className="hero-scrim" />
          </div>

          <div className="hero-body">
            <img className="hero-wordmark" {...heroLogo} alt={siteInfo.name} />
            <h1 id="hero-title" className="hero-headline">
              <span>{HERO_SLIDE.title}</span>
            </h1>
            <p className="hero-summary">{hero.description}</p>
          </div>

          <a className="hero-scroll-link" href="#mission">
            {hero.scrollLabel}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          {allowVideo && videoReady && (
            <button
              className="hero-video-toggle"
              type="button"
              aria-label={videoPaused ? 'Play background video' : 'Pause background video'}
              onClick={() => setVideoPaused((paused) => !paused)}
            >
              {videoPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            </button>
          )}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
