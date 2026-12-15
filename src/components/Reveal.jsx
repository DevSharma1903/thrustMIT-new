import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Reveal = ({ as: Element = 'div', children, className = '', delay = 0, variant = 'up', ...props }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight * 0.96) return undefined;

    const context = gsap.context(() => {
      gsap.set(element, { autoAlpha: 0, y: variant === 'line' ? 12 : 16 });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          gsap.to(element, {
            autoAlpha: 1,
            y: 0,
            duration: 0.56,
            delay,
            ease: 'power3.out',
            clearProps: 'opacity,visibility,transform',
            overwrite: true
          });
          observer.unobserve(element);
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });

      observer.observe(element);
      element.__revealObserver = observer;
    }, element);

    return () => {
      element.__revealObserver?.disconnect();
      delete element.__revealObserver;
      context.revert();
    };
  }, [delay, variant]);

  return <Element ref={elementRef} className={`reveal ${className}`.trim()} data-reveal={variant} {...props}>{children}</Element>;
};

export default Reveal;
