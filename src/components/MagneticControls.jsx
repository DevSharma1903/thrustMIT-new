import { useEffect, useRef } from 'react';

const MagneticControls = ({ routeKey }) => {
  const cursorRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    const controls = [...document.querySelectorAll('.button-primary,.button-glass,.nav-contact')];
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.5;
    let targetX = x;
    let targetY = y;
    let previousFrame = 0;
    let frame = 0;
    let running = false;

    const magneticMove = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const deltaX = (event.clientX - rect.left - rect.width * 0.5) * 0.11;
      const deltaY = (event.clientY - rect.top - rect.height * 0.5) * 0.13;
      event.currentTarget.style.translate = `${Math.max(-5, Math.min(5, deltaX))}px ${Math.max(-4, Math.min(4, deltaY))}px`;
    };
    const resetMagnetic = (event) => { event.currentTarget.style.translate = '0 0'; };

    const animateCursor = (now) => {
      const delta = Math.min((now - (previousFrame || now)) / 1000, 0.05);
      previousFrame = now;
      const ease = 1 - Math.exp(-23 * delta);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.hypot(targetX - x, targetY - y) > 0.3) {
        frame = window.requestAnimationFrame(animateCursor);
      } else {
        running = false;
        previousFrame = 0;
      }
    };
    const queueCursor = () => {
      if (running) return;
      running = true;
      frame = window.requestAnimationFrame(animateCursor);
    };
    const pointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add('is-visible');
      const target = event.target instanceof Element ? event.target.closest('[data-cursor-label],a,button,[role="button"]') : null;
      if (target) {
        cursor.classList.add('is-hot');
        cursor.dataset.label = target.getAttribute('data-cursor-label') || 'EXPLORE';
      } else {
        cursor.classList.remove('is-hot');
        cursor.dataset.label = 'DRAG / SCROLL';
      }
      if (labelRef.current) labelRef.current.textContent = cursor.dataset.label;
      queueCursor();
    };
    const pointerLeave = () => {
      cursor.classList.remove('is-visible', 'is-hot');
      cursor.dataset.label = 'DRAG / SCROLL';
      if (labelRef.current) labelRef.current.textContent = cursor.dataset.label;
    };

    controls.forEach((control) => {
      control.addEventListener('pointermove', magneticMove);
      control.addEventListener('pointerleave', resetMagnetic);
      control.addEventListener('blur', resetMagnetic);
    });
    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('blur', pointerLeave);
    document.addEventListener('pointerleave', pointerLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('blur', pointerLeave);
      document.removeEventListener('pointerleave', pointerLeave);
      controls.forEach((control) => {
        control.removeEventListener('pointermove', magneticMove);
        control.removeEventListener('pointerleave', resetMagnetic);
        control.removeEventListener('blur', resetMagnetic);
        control.style.removeProperty('translate');
      });
      cursor.classList.remove('is-visible', 'is-hot');
    };
  }, [routeKey]);

  return (
    <div ref={cursorRef} className="cursor-rig" aria-hidden="true" data-label="DRAG / SCROLL">
      <span className="cursor-rig-orbit" />
      <span className="cursor-rig-core" />
      <span ref={labelRef} className="cursor-rig-label">DRAG / SCROLL</span>
    </div>
  );
};

export default MagneticControls;
