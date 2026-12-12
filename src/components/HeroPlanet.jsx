import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import StageErrorBoundary from './StageErrorBoundary.jsx';

const LazyEarthCanvas = lazy(() => import('./HeroEarthCanvas.jsx'));
const hasLowPowerProfile = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  const lowCoreCount = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  return Boolean(connection?.saveData || lowMemory || lowCoreCount);
};

const HeroPlanet = ({ media, active = true }) => {
  const frameRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);
  const [webglAllowed, setWebglAllowed] = useState(false);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setMotionAllowed(!motionPreference.matches);
    const updatePageVisibility = () => setPageVisible(document.visibilityState === 'visible');

    updateMotionPreference();
    updatePageVisibility();
    setWebglAllowed('WebGLRenderingContext' in window && !hasLowPowerProfile());
    motionPreference.addEventListener?.('change', updateMotionPreference);
    document.addEventListener('visibilitychange', updatePageVisibility);

    return () => {
      motionPreference.removeEventListener?.('change', updateMotionPreference);
      document.removeEventListener('visibilitychange', updatePageVisibility);
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !webglAllowed || !motionAllowed || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setWebglReady(false);
    }, { threshold: 0.04 });

    observer.observe(frame);
    return () => observer.disconnect();
  }, [motionAllowed, webglAllowed]);

  const showCanvas = active && webglAllowed && motionAllowed && pageVisible && heroVisible;

  return (
    <div className={`hero-planet-layer${webglReady ? ' has-webgl' : ''}`} ref={frameRef} aria-hidden="false">
        <img
          className="hero-earth-poster"
          src={media.posterSrc}
          alt={media.alt}
          fetchpriority="high"
        />
        {showCanvas && (
          <div className="hero-earth-canvas" aria-hidden="true">
            <StageErrorBoundary fallback={null} onError={() => { setWebglAllowed(false); setWebglReady(false); }}>
              <Suspense fallback={null}>
                <LazyEarthCanvas
                  dayWestSrc={media.dayWestSrc}
                  dayEastSrc={media.dayEastSrc}
                  nightMapSrc={media.nightMapSrc}
                  cloudMapSrc={media.cloudMapSrc}
                  onReady={() => setWebglReady(true)}
                />
              </Suspense>
            </StageErrorBoundary>
          </div>
        )}
    </div>
  );
};

export default HeroPlanet;
