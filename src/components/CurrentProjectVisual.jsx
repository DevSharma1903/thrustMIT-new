import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { currentProjectStage } from '../data/media.js';
import StageErrorBoundary from './StageErrorBoundary.jsx';

const LazyProjectCanvas = lazy(() => import('./CurrentProjectCanvas.jsx'));

const hasLowPowerProfile = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  const lowCoreCount = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  return Boolean(connection?.saveData || lowMemory || lowCoreCount);
};

const CurrentProjectVisual = ({ poster, label, status, coordinate }) => {
  const visualRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [stageRequested, setStageRequested] = useState(false);
  const [stageVisible, setStageVisible] = useState(false);
  const [stageRendered, setStageRendered] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setMotionAllowed(!motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener?.('change', updateMotionPreference);
    return () => motionPreference.removeEventListener?.('change', updateMotionPreference);
  }, []);

  const modelUrl = typeof window !== 'undefined' && window.matchMedia('(max-width: 780px)').matches
    ? currentProjectStage.mobileModelUrl
    : currentProjectStage.desktopModelUrl;
  const previewRequested = import.meta.env.DEV
    && typeof window !== 'undefined'
    && new URLSearchParams(window.location.search).has('stage-preview');
  const stageApproved = currentProjectStage.status === 'approved'
    && (currentProjectStage.posterMatchesModel || previewRequested)
    && currentProjectStage.posterUrl
    && modelUrl;
  const webglAvailable = typeof window !== 'undefined' && 'WebGLRenderingContext' in window;

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual || !stageApproved || !motionAllowed || !webglAvailable || hasLowPowerProfile()) return undefined;
    if (!('IntersectionObserver' in window)) return undefined;

    const preloadObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setStageRequested(true);
      preloadObserver.disconnect();
    }, { rootMargin: '280px 0px', threshold: 0 });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      setStageVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setStageRendered(false);
    }, { threshold: 0.01 });

    preloadObserver.observe(visual);
    visibilityObserver.observe(visual);
    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [motionAllowed, stageApproved, webglAvailable]);

  return (
    <div className={`payload-poster${stageRendered ? ' has-webgl' : ''}`} ref={visualRef}>
      <img className="payload-poster-image" src={poster.src} alt={poster.alt} loading="lazy" />
      {stageRequested && stageApproved && (
        <div className={`stage-canvas-layer${stageRendered ? ' is-ready' : ''}`} aria-hidden="true">
          <StageErrorBoundary fallback={null} onError={() => setStageRendered(false)}>
            <Suspense fallback={null}>
              <LazyProjectCanvas
                modelUrl={modelUrl}
                sectionRef={visualRef}
                active={stageVisible && motionAllowed}
                onReady={() => setStageRendered(true)}
              />
            </Suspense>
          </StageErrorBoundary>
        </div>
      )}
      <div className="poster-label"><span>{label}</span><strong>{status}</strong></div>
      <span className="poster-coordinate">{coordinate}</span>
    </div>
  );
};

export default CurrentProjectVisual;
