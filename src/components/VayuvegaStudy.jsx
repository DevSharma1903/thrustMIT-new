import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { getArchivedProject, vayuvegaStudyStations } from '../data/projects.js';
import { vayuvegaStudyPoster } from '../data/media.js';
import StageErrorBoundary from './StageErrorBoundary.jsx';

const CurrentProjectCanvas = lazy(() => import('./CurrentProjectCanvas.jsx'));
const project = getArchivedProject('vayuvega');

const supportsWebGLStage = () => {
  if (typeof window === 'undefined') return false;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limitedMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  const limitedCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  if (reducedMotion || connection?.saveData || limitedMemory || limitedCpu || !('WebGLRenderingContext' in window)) {
    return false;
  }

  try {
    const probe = document.createElement('canvas');
    const context = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
      || probe.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    const release = context?.getExtension('WEBGL_lose_context');
    if (!release) return false;
    release.loseContext();
    return true;
  } catch {
    return false;
  }
};

const VayuvegaStudy = () => {
  const cadSectionRef = useRef(null);
  const motionRef = useRef({
    focus: null,
    localX: 0,
    localY: 0,
    nx: 0,
    ny: 0,
    pointerActive: false,
    reducedMotion: false
  });
  const [stageEligible, setStageEligible] = useState(() => supportsWebGLStage());
  const [cadRequested, setCadRequested] = useState(false);
  const [cadVisible, setCadVisible] = useState(false);
  const [cadStatus, setCadStatus] = useState('idle');
  const [documentVisible, setDocumentVisible] = useState(() => !document.hidden);
  const [activeStationIndex, setActiveStationIndex] = useState(-1);
  const handleCadReady = useCallback((status) => setCadStatus(status), []);

  useEffect(() => {
    const onVisibility = () => setDocumentVisible(!document.hidden);
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionRef.current.reducedMotion = reducedMotionQuery.matches;
    const onMotionChange = () => {
      motionRef.current.reducedMotion = reducedMotionQuery.matches;
      setStageEligible(supportsWebGLStage());
    };

    document.addEventListener('visibilitychange', onVisibility);
    reducedMotionQuery.addEventListener?.('change', onMotionChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    const node = cadSectionRef.current;
    if (!node) return undefined;

    let loadObserver;
    let visibilityObserver;
    if (stageEligible && 'IntersectionObserver' in window) {
      loadObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        setCadRequested(true);
        loadObserver.disconnect();
      }, { rootMargin: '260px 0px', threshold: 0.01 });

      visibilityObserver = new IntersectionObserver(([entry]) => {
        setCadVisible(entry.isIntersecting);
      }, { threshold: 0.01 });

      loadObserver.observe(node);
      visibilityObserver.observe(node);
    }

    return () => {
      loadObserver?.disconnect();
      visibilityObserver?.disconnect();
    };
  }, [stageEligible]);

  const selectScanView = (index) => {
    setActiveStationIndex(index);
    motionRef.current.focus = index < 0 ? null : vayuvegaStudyStations[index].stop;
  };

  const cadLive = stageEligible && cadRequested && cadStatus === 'ready';
  const cadInteractive = stageEligible && cadStatus !== 'error';

  return (
    <section id="cad-study" ref={cadSectionRef} className="cad-study" aria-labelledby="cad-study-title">
      <div className="cad-section-shell page-shell">
        <header className="cad-intro">
          <div>
            <span className="section-eyebrow">03 / ARCHIVE MODEL · PRIOR SEASON</span>
            <h2 id="cad-study-title">{project.name}, in profile.</h2>
          </div>
          <p>{cadInteractive
            ? 'Explore a prior-season CAD study. Choose a point along the airframe to bring that part of the model into view.'
            : 'A static view of the archived, prior-season CAD model.'}</p>
        </header>

        <div className={`cad-visual-frame${cadInteractive ? '' : ' is-static'}`}>
          <div className="cad-stage-canvas">
            <img
              className={`cad-poster-fallback${cadLive ? ' is-hidden' : ''}`}
              src={vayuvegaStudyPoster.src}
              alt={vayuvegaStudyPoster.alt}
              loading="lazy"
            />
            {stageEligible && cadRequested && (
              <StageErrorBoundary fallback={null} onError={() => setCadStatus('error')}>
                <Suspense fallback={null}>
                  <CurrentProjectCanvas
                    motionRef={motionRef}
                    active={cadVisible && documentVisible}
                    onReady={handleCadReady}
                  />
                </Suspense>
              </StageErrorBoundary>
            )}
          </div>
          <div className="cad-frame-top" aria-hidden="true">
            <span>ARCHIVE / {project.name.toUpperCase()}</span>
            <span>{cadLive ? 'INTERACTIVE MODEL' : 'STATIC STUDY'}</span>
          </div>
          {cadStatus === 'loading' && <span className="cad-viewer-status" role="status">Loading 3D study…</span>}
          {cadStatus === 'error' && <span className="cad-viewer-status" role="status">3D view unavailable. Showing the static study.</span>}
          {cadInteractive && <div className="cad-controls">
            <div className="cad-controls-summary" aria-live="polite">
              <span className="section-eyebrow">SELECT A VIEW</span>
              <strong key={activeStationIndex}>{activeStationIndex < 0 ? 'Full airframe' : vayuvegaStudyStations[activeStationIndex].title}</strong>
            </div>
            <button
              type="button"
              className={`cad-overview-button${activeStationIndex < 0 ? ' is-active' : ''}`}
              aria-pressed={activeStationIndex < 0}
              onClick={() => selectScanView(-1)}
              disabled={!cadLive}
            >
              Full view
            </button>
          </div>}

          {cadInteractive && <div className="cad-station-grid" role="group" aria-label="Airframe inspection points">
            {vayuvegaStudyStations.map((station, index) => (
              <button
                key={station.id}
                type="button"
                className={`cad-station-card${activeStationIndex === index ? ' is-active' : ''}`}
                aria-pressed={activeStationIndex === index}
                onClick={() => selectScanView(index)}
                disabled={!cadLive}
              >
                <span className="cad-station-index">{station.index}</span>
                <strong>{station.title}</strong>
                <span className="cad-station-marker" aria-hidden="true" />
              </button>
            ))}
          </div>}
        </div>

        <div className="cad-stage-meta">
          <span>{!cadInteractive
            ? 'STATIC VIEW OF THE ARCHIVED CAD STUDY'
            : activeStationIndex < 0
              ? 'SELECT A POINT TO FOCUS · MOVE THE POINTER TO REVEAL THE CUTAWAY'
              : vayuvegaStudyStations[activeStationIndex].summary}</span>
        </div>
      </div>
    </section>
  );
};

export default VayuvegaStudy;
