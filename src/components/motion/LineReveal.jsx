import { useEffect, useRef, useState } from 'react';
import { useSpringValue } from './useSpringValue.js';

const LineReveal = ({ as: Element = 'span', lines = [], children, className = '', delay = 0, id, ready = true, ...props }) => {
  const source = lines.length ? lines : String(children ?? '').split('\n');
  const accessibleText = source.join(' ');
  const elementRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [entrance, setEntrance] = useSpringValue(0, { tension: 210, friction: 26 });

  useEffect(() => {
    if (!ready) return undefined;
    const element = elementRef.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      setEntrance(1);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setInView(true);
      setEntrance(1);
      observer.disconnect();
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ready, setEntrance]);

  return (
    <Element {...props} ref={elementRef} id={id} className={`line-reveal${inView ? ' is-ready' : ''} ${className}`.trim()} aria-label={accessibleText} style={{ ...props.style, opacity: entrance }}>
      <span className="line-reveal-content" aria-hidden="true">
        {source.map((line, index) => (
          <span className="line-reveal-mask" key={`${index}-${line}`}>
            <span className="line-reveal-line" style={{ '--reveal-delay': `${delay + index * 120}ms` }}>{line}</span>
          </span>
        ))}
      </span>
    </Element>
  );
};

export default LineReveal;
