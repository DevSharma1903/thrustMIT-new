import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const KineticHeading = ({ as: Element = 'h1', children, className = '', ...props }) => {
  const headingRef = useRef(null);
  const text = String(children ?? '');

  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lines = [...heading.querySelectorAll('[data-kinetic-line]')];
    if (!lines.length) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(lines, {
        yPercent: 24,
        opacity: 0
      }, {
        yPercent: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, heading);

    return () => context.revert();
  }, [text]);

  return (
    <Element ref={headingRef} className={`kinetic-heading ${className}`.trim()} {...props}>
      {text.split('\n').map((line, index) => (
        <span className="kinetic-line" data-kinetic-line key={`${index}-${line}`}>{line}</span>
      ))}
    </Element>
  );
};

export default KineticHeading;
