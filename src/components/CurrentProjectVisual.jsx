import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import StageErrorBoundary from './StageErrorBoundary.jsx';

const LazyProjectCanvas = lazy(() => import('./CurrentProjectCanvas.jsx'));

const hasLowPowerProfile = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return Boolean(connection?.saveData
    || (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2)
    || (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2));
};

const canCreateWebGLContext = () => {
  if (!('WebGLRenderingContext' in window)) return false;
  try {
    const probe = document.createElement('canvas');
    const context = probe.getContext('webgl2') || probe.getContext('webgl');
    const loseContext = context?.getExtension('WEBGL_lose_context');
    if (!loseContext) return false;
    loseContext.loseContext();
    return true;
  } catch {
    return false;
  }
};

const CurrentProjectVisual = ({ poster, motionRef }) => {
  const visualRef = useRef(null);
  const [stageRequested, setStageRequested] = useState(false);
  const [stageVisible, setStageVisible] = useState(false);
  const [stageRendered, setStageRendered] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const updateVisibility = () => setDocumentVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    const stage = visualRef.current;
    if (!stage || hasLowPowerProfile() || !canCreateWebGLContext() || !('IntersectionObserver' in window)) return undefined;
    let preloadTimer;
    const loadObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      preloadTimer = window.setTimeout(() => setStageRequested(true), 420);
      loadObserver.disconnect();
    }, { rootMargin: '0px', threshold: 0.01 });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      setStageVisible(entry.isIntersecting);
    }, { threshold: 0.01 });
    loadObserver.observe(stage);
    visibilityObserver.observe(stage);
    return () => {
      window.clearTimeout(preloadTimer);
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div className={`launch-stage${stageRendered ? ' has-webgl' : ''}`} ref={visualRef} aria-hidden="true">
      <picture className="launch-stage-picture">
        <source media="(max-width: 640px)" srcSet={poster.src.replace(/\.webp$/, '-mobile.webp')} />
        <img className="launch-stage-poster" src={poster.src} alt="" fetchpriority="high" />
      </picture>
      <div className={`stage-canvas-layer${stageRendered ? ' is-ready' : ''}`}>
        {stageRequested && (
          <StageErrorBoundary fallback={null} onError={() => setStageRendered(false)}>
            <Suspense fallback={null}>
              <LazyProjectCanvas
                motionRef={motionRef}
                active={stageVisible && documentVisible && !hasLowPowerProfile()}
                onReady={() => setStageRendered(true)}
              />
            </Suspense>
          </StageErrorBoundary>
        )}
      </div>
      <div className="launch-stage-vignette" />
    </div>
  );
};

export default CurrentProjectVisual;
