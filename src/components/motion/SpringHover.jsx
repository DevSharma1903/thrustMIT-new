import { useSpringValue } from './useSpringValue.js';

const SpringHover = ({ as: Element = 'span', children, className = '', lift = 2, scale = 1.025, rotate = 0, tension = 320, friction = 18, ...props }) => {
  const [hover, setHover] = useSpringValue(0, { tension, friction });
  const style = {
    ...props.style,
    '--spring-hover': hover,
    transform: `translate3d(0, ${-lift * hover}px, 0) scale(${1 + (scale - 1) * hover}) rotate(${rotate * hover}deg)`
  };

  return (
    <Element
      {...props}
      className={`spring-hover ${className}`.trim()}
      style={style}
      onPointerEnter={(event) => {
        props.onPointerEnter?.(event);
        if (event.pointerType === 'mouse') setHover(1);
      }}
      onPointerMove={(event) => {
        props.onPointerMove?.(event);
        if (event.pointerType !== 'mouse' || !className.includes('pill-button')) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left - bounds.width / 2) * 0.08;
        const y = (event.clientY - bounds.top - bounds.height / 2) * 0.1;
        event.currentTarget.style.translate = `${Math.max(-4, Math.min(4, x))}px ${Math.max(-3, Math.min(3, y))}px`;
      }}
      onPointerLeave={(event) => {
        props.onPointerLeave?.(event);
        setHover(0);
        event.currentTarget.style.translate = '0 0';
      }}
      onFocus={(event) => {
        props.onFocus?.(event);
        setHover(1);
      }}
      onBlur={(event) => {
        props.onBlur?.(event);
        setHover(0);
        event.currentTarget.style.translate = '0 0';
      }}
    >
      {children}
    </Element>
  );
};

export default SpringHover;
