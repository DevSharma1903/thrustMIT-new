import { useEffect, useRef, useState } from 'react';
import { useSpringValue } from './motion/useSpringValue.js';

const easeInOutCubic = (value) => value < 0.5 ? 4 * value ** 3 : 1 - ((-2 * value + 2) ** 3) / 2;

const PageLoader = ({ ready = true, onComplete, stopScroll, startScroll }) => {
  const [progress, setProgress] = useState(0);
  const [progressComplete, setProgressComplete] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [curtainY, setCurtainY] = useSpringValue(0, { tension: 220, friction: 30 });
  const completedRef = useRef(false);
  const startTimeRef = useRef(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    stopScroll?.('loader');
    let frame = 0;
    const tick = (time) => {
      if (!startTimeRef.current) startTimeRef.current = time;
      const ratio = Math.min((time - startTimeRef.current) / 1300, 1);
      setProgress(Math.round(easeInOutCubic(ratio) * 100));
      if (ratio < 1) frame = window.requestAnimationFrame(tick);
      else setProgressComplete(true);
    };
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      startScroll?.('loader');
    };
  }, [startScroll, stopScroll]);

  useEffect(() => {
    if (!progressComplete || !ready) return undefined;
    const timeout = window.setTimeout(() => setLeaving(true), 150);
    return () => window.clearTimeout(timeout);
  }, [progressComplete, ready]);

  useEffect(() => {
    if (leaving) setCurtainY(1);
  }, [leaving, setCurtainY]);

  useEffect(() => {
    if (!leaving || curtainY < 0.999 || completedRef.current) return;
    completedRef.current = true;
    startScroll?.('loader');
    onComplete?.();
  }, [curtainY, leaving, onComplete, startScroll]);

  const visibleProgress = ready ? progress : Math.min(progress, 99);

  return (
    <div className="page-loader" aria-label="Loading thrustMIT website" role="status" style={{ transform: `translateY(${-curtainY * 100}%)` }}>
      <div className={`loader-content${leaving ? ' is-leaving' : ''}`}>
        <div className="loader-lockup">
          <span className="brand-mark" aria-hidden="true" />
          <span>thrustMIT</span>
        </div>
        <p className="loader-tagline">Student rocketry, engineered with quiet precision.</p>
        <div className="loader-progress-row"><span>LOADING</span><span className="loader-count">{String(visibleProgress).padStart(3, '0')}</span></div>
        <div className="loader-track" role="progressbar" aria-label="Website loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow={visibleProgress}>
          <span style={{ transform: `scaleX(${visibleProgress / 100})` }} />
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
