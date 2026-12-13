import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const KineticHeading = ({ as: Element = 'h1', children, className = '', ...props }) => {
  const headingRef = useRef(null);
  const text = String(children ?? '');

  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading || typeof window === 'undefined') return undefined;
    const characters = [...heading.querySelectorAll('[data-kinetic-char]')];
    if (!characters.length) return undefined;

    let observer;
    let context;
    let played = false;
    const reveal = () => {
      if (played) return;
      played = true;
      context = gsap.context(() => {
        gsap.fromTo(characters, {
          yPercent: 112,
          rotateX: -18,
          opacity: 0
        }, {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.76,
          stagger: 0.009,
          ease: 'power4.out',
          clearProps: 'transform,opacity'
        });
      }, heading);
    };

    const bounds = heading.getBoundingClientRect();
    if (bounds.top < window.innerHeight * 0.95 && bounds.bottom > 0) {
      reveal();
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        reveal();
        observer.disconnect();
      }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
      observer.observe(heading);
    }

    return () => {
      observer?.disconnect();
      context?.revert();
    };
  }, [text]);

  return (
    <Element ref={headingRef} className={`kinetic-heading ${className}`.trim()} aria-label={text} {...props}>
      <span className="kinetic-heading-inner" aria-hidden="true">
        {text.split('\n').map((line, lineIndex) => (
          <span className="kinetic-line" key={`${lineIndex}-${line}`}>
            {line.split(/(\s+)/).map((token, tokenIndex) => (/^\s+$/.test(token)
              ? token
              : <span className="kinetic-word" key={`${lineIndex}-${tokenIndex}`}>
                {Array.from(token).map((character, characterIndex) => (
                  <span className="kinetic-char" data-kinetic-char key={`${lineIndex}-${tokenIndex}-${characterIndex}`}>{character}</span>
                ))}
              </span>))}
          </span>
        ))}
      </span>
    </Element>
  );
};

export default KineticHeading;
