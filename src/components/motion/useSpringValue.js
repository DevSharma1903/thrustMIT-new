import { useCallback, useEffect, useRef, useState } from 'react';

export const useSpringValue = (initial = 0, config = {}) => {
  const { tension = 210, friction = 26 } = config;
  const [value, setValue] = useState(initial);
  const valueRef = useRef(initial);
  const targetRef = useRef(initial);
  const velocityRef = useRef(0);
  const frameRef = useRef(0);
  const lastTimeRef = useRef(0);

  const setTarget = useCallback((nextValue) => {
    targetRef.current = nextValue;
    if (frameRef.current) return;

    const step = (time) => {
      const dt = Math.min((time - (lastTimeRef.current || time)) / 1000, 1 / 30) || 1 / 60;
      lastTimeRef.current = time;
      const acceleration = tension * (targetRef.current - valueRef.current) - friction * velocityRef.current;
      velocityRef.current += acceleration * dt;
      valueRef.current += velocityRef.current * dt;

      if (Math.abs(targetRef.current - valueRef.current) < 0.001 && Math.abs(velocityRef.current) < 0.01) {
        valueRef.current = targetRef.current;
        velocityRef.current = 0;
        frameRef.current = 0;
        lastTimeRef.current = 0;
      } else {
        frameRef.current = window.requestAnimationFrame(step);
      }
      setValue(valueRef.current);
    };

    frameRef.current = window.requestAnimationFrame(step);
  }, [friction, tension]);

  useEffect(() => () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
  }, []);

  return [value, setTarget];
};

export default useSpringValue;
