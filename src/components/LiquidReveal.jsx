import { useCallback, useEffect, useRef } from 'react';

const LiquidReveal = ({ image, className = '' }) => {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const maskRef = useRef(null);
  const flowBufferRef = useRef(null);
  const imageRef = useRef(null);
  const frameRef = useRef(0);
  const lastPointRef = useRef(null);
  const idleFramesRef = useRef(0);
  const dprRef = useRef(1);
  const flowRef = useRef({ x: 0, y: 0, phase: 0, leaving: false });

  const resize = useCallback(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const mask = maskRef.current;
    if (!stage || !canvas || !mask) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    mask.width = width;
    mask.height = height;
    const flowBuffer = flowBufferRef.current || document.createElement('canvas');
    flowBuffer.width = width;
    flowBuffer.height = height;
    flowBufferRef.current = flowBuffer;
    lastPointRef.current = null;
  }, []);

  const paint = useCallback((point) => {
    const mask = maskRef.current;
    if (!mask) return;
    const context = mask.getContext('2d');
    if (!context) return;

    const dpr = dprRef.current;
    const radius = 185 * dpr;
    const flow = flowRef.current;
    flow.leaving = false;

    const drawPool = (x, y, size, alpha, angle, stretch) => {
      context.save();
      context.translate(x, y);
      context.rotate(angle);
      context.scale(stretch, 1);
      const gradient = context.createRadialGradient(0, 0, size * 0.035, 0, 0, size);
      gradient.addColorStop(0, 'rgba(255,255,255,0.94)');
      gradient.addColorStop(0.48, 'rgba(255,255,255,0.78)');
      gradient.addColorStop(0.8, 'rgba(255,255,255,0.32)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      context.globalCompositeOperation = 'source-over';
      context.globalAlpha = alpha;
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(0, 0, size, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawSplat = (x, y, phase) => {
      drawPool(x, y, radius * 0.58, 0.58, phase, 1.08);
      for (let lobe = 0; lobe < 4; lobe += 1) {
        const angle = phase + lobe * 1.57;
        const reach = radius * (0.2 + (lobe % 2) * 0.12);
        drawPool(
          x + Math.cos(angle) * reach,
          y + Math.sin(angle) * reach,
          radius * (0.29 + (lobe % 2) * 0.06),
          0.47,
          angle,
          0.82 + (lobe % 2) * 0.38
        );
      }
    };
    const drawRibbon = (from, to, normalX, normalY, curl, width, alpha) => {
      const startX = from.x * dpr;
      const startY = from.y * dpr;
      const endX = to.x * dpr;
      const endY = to.y * dpr;
      context.save();
      context.globalCompositeOperation = 'source-over';
      context.globalAlpha = alpha;
      context.strokeStyle = 'rgba(255,255,255,0.9)';
      context.lineWidth = width;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.shadowColor = 'rgba(255,255,255,0.72)';
      context.shadowBlur = width * 0.28;
      context.beginPath();
      context.moveTo(startX, startY);
      context.quadraticCurveTo(
        (startX + endX) * 0.5 + normalX * curl,
        (startY + endY) * 0.5 + normalY * curl,
        endX,
        endY
      );
      context.stroke();
      context.restore();
    };

    const previous = lastPointRef.current;
    if (!previous) {
      drawSplat(point.x * dpr, point.y * dpr, flow.phase);
    } else {
      const dx = point.x - previous.x;
      const dy = point.y - previous.y;
      const distance = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const normalX = -Math.sin(angle);
      const normalY = Math.cos(angle);
      const stretch = 1.08 + Math.min(distance / 185, 0.8) * 0.62;
      const ribbonCurl = Math.sin(flow.phase + distance * 0.018) * radius * 0.56;
      drawRibbon(previous, point, normalX, normalY, ribbonCurl, radius * 0.5, 0.56);
      const steps = Math.max(1, Math.min(60, Math.ceil(distance / 18)));

      for (let index = 1; index <= steps; index += 1) {
        const progress = index / steps;
        const x = (previous.x + dx * progress) * dpr;
        const y = (previous.y + dy * progress) * dpr;
        const swell = 0.52 + Math.sin(progress * Math.PI) * 0.24;
        const curl = Math.sin(flow.phase + progress * 6.2) * radius * 0.38;
        drawPool(x, y, radius * swell, 0.62, angle, stretch);
        drawPool(x + normalX * curl, y + normalY * curl, radius * 0.4, 0.42, angle - 0.18, 0.92);
        drawPool(x - normalX * curl * 0.72, y - normalY * curl * 0.72, radius * 0.31, 0.32, angle + 0.22, 1.08);
      }
      flow.x = dx;
      flow.y = dy;
    }

    lastPointRef.current = point;
    idleFramesRef.current = 90;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;
    const mask = document.createElement('canvas');
    maskRef.current = mask;
    flowBufferRef.current = document.createElement('canvas');
    const context = canvas.getContext('2d', { alpha: true });
    if (!context || !mask.getContext('2d')) return undefined;

    const sourceImage = new Image();
    sourceImage.decoding = 'async';
    sourceImage.src = image;
    imageRef.current = sourceImage;
    sourceImage.onload = () => resize();
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    const animate = () => {
      const currentMask = maskRef.current;
      const currentImage = imageRef.current;
      const flowBuffer = flowBufferRef.current;
      if (!currentMask || !flowBuffer || !currentImage?.complete || !currentImage.naturalWidth) {
        frameRef.current = 0;
        return;
      }
      const width = canvas.width;
      const height = canvas.height;
      const maskContext = currentMask.getContext('2d');
      const flowContext = flowBuffer.getContext('2d');
      if (idleFramesRef.current > 0 && maskContext && flowContext) {
        const flow = flowRef.current;
        flow.phase += 0.045;
        flow.x *= 0.9;
        flow.y *= 0.9;
        const driftX = (flow.x * 0.018 + Math.sin(flow.phase) * 1.1) * dprRef.current;
        const driftY = (flow.y * 0.018 + Math.cos(flow.phase * 0.83) * 0.78) * dprRef.current;
        flowContext.clearRect(0, 0, width, height);
        flowContext.drawImage(currentMask, driftX, driftY);
        maskContext.clearRect(0, 0, width, height);
        maskContext.drawImage(flowBuffer, 0, 0);
        maskContext.globalCompositeOperation = 'destination-out';
        maskContext.globalAlpha = flow.leaving ? 0.016 : 0.006;
        maskContext.fillStyle = '#000';
        maskContext.fillRect(0, 0, width, height);
        maskContext.globalAlpha = 1;
        maskContext.globalCompositeOperation = 'source-over';
        idleFramesRef.current -= 1;
      }

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'source-over';
      context.drawImage(currentImage, 0, 0, width, height);
      context.globalCompositeOperation = 'destination-in';
      context.filter = `blur(${8 * dprRef.current}px)`;
      context.drawImage(currentMask, 0, 0);
      context.filter = 'none';
      context.globalCompositeOperation = 'source-over';

      if (idleFramesRef.current > 0) frameRef.current = window.requestAnimationFrame(animate);
      else frameRef.current = 0;
    };

    const wake = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(animate);
    };
    stage.__wakeLiquidReveal = wake;

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      delete stage.__wakeLiquidReveal;
      imageRef.current = null;
      maskRef.current = null;
      flowBufferRef.current = null;
    };
  }, [image, resize]);

  const handlePointer = (event) => {
    if (event.pointerType === 'mouse' && event.buttons !== 0 && event.buttons !== 1) return;
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    paint({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
    stageRef.current?.__wakeLiquidReveal?.();
  };

  return (
    <div
      ref={stageRef}
      className={`liquid-reveal ${className}`}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={() => {
        lastPointRef.current = null;
        flowRef.current.leaving = true;
        idleFramesRef.current = 120;
        stageRef.current?.__wakeLiquidReveal?.();
      }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="liquid-reveal-canvas" aria-hidden="true" />
    </div>
  );
};

export default LiquidReveal;
