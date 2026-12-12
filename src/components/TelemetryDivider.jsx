import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const TelemetryDivider = ({ className = '' }) => {
  const pathRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gsap.to(path, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out' });
      observer.disconnect();
    }, { threshold: 0.4 });

    observer.observe(path);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(path);
      gsap.set(path, { clearProps: 'strokeDasharray,strokeDashoffset' });
    };
  }, []);

  return (
    <div className={`telemetry-rule ${className}`} aria-hidden="true">
      <span className="registration-mark">+</span>
      <svg viewBox="0 0 1000 8" preserveAspectRatio="none"><path ref={pathRef} d="M0 4H1000" /></svg>
      <span className="registration-mark">+</span>
    </div>
  );
};

export default TelemetryDivider;
