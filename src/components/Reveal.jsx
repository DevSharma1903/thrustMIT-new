import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Reveal = ({ as: Element = 'div', children, className = '', delay = 0, variant = 'up', ...props }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      gsap.set(element, { autoAlpha: 0, y: variant === 'line' ? 16 : 22 });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          gsap.fromTo(element, {
            autoAlpha: 0,
            y: variant === 'line' ? 16 : 22,
            clipPath: variant === 'line' ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)'
          }, {
            autoAlpha: 1,
            y: 0,
            clipPath: 'inset(0 0 0 0)',
            clearProps: 'clipPath',
            duration: variant === 'line' ? 0.86 : 0.72,
            delay,
            ease: 'power3.out',
            overwrite: true
          });
          observer.unobserve(element);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

      observer.observe(element);
      element.__revealObserver = observer;
    }, element);

    return () => {
      element.__revealObserver?.disconnect();
      delete element.__revealObserver;
      context.revert();
    };
  }, [delay, variant]);

  return <Element ref={elementRef} className={`reveal ${className}`} data-reveal={variant} {...props}>{children}</Element>;
};

export default Reveal;
