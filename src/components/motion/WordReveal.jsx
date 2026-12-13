import { Fragment, useEffect, useRef, useState } from 'react';
import { useSpringValue } from './useSpringValue.js';

const WordReveal = ({ as: Element = 'p', children, className = '', delay = 0, ...props }) => {
  const elementRef = useRef(null);
  const [entrance, setEntrance] = useSpringValue(0, { tension: 180, friction: 26 });
  const accessibleText = String(children ?? '').trim().replace(/\s+/g, ' ');
  const words = accessibleText ? accessibleText.split(' ') : [];

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible');
      setEntrance(1);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add('is-visible');
      setEntrance(1);
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [setEntrance]);

  return (
    <Element {...props} ref={elementRef} className={`word-reveal ${className}`.trim()} aria-label={accessibleText} style={{ ...props.style, transform: `translateY(${(1 - entrance) * 8}px)` }}>
      <span className="word-reveal-content" aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={`${index}-${word}`}>
            <span className="word-reveal-word" style={{ '--word-delay': `${delay + index * 35}ms` }}>{word}</span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Element>
  );
};

export default WordReveal;
