import { useEffect, useRef } from 'react';
import { Camera, Engine, Geometry, Mesh, Program, Transform } from '@hydra-lite/core';
import { FluidPass, ParticlePass } from '@hydra-lite/passes';

const VERTEX_SHADER = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const SWIRL_SHADER = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform sampler2D uFluidMap;
uniform vec4 uCardRect0;
uniform vec4 uCardRect1;
uniform vec4 uCardRect2;
uniform vec4 uCardRect3;
uniform vec4 uCardRect4;
uniform vec4 uCardRect5;
uniform vec4 uCardRect6;
varying vec2 vUv;

float cardMask(vec2 uv, vec4 rect) {
  vec2 edge = min(uv - rect.xy, rect.zw - uv);
  return smoothstep(0.0, 0.018, min(edge.x, edge.y));
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 pointer = (uPointer - 0.5) * vec2(aspect, 1.0);
  vec2 fluid = texture2D(uFluidMap, vUv).xy;
  float time = uTime * 0.12;

  vec2 q = p * 4.0 + vec2(time * 0.28, -time * 0.17) + fluid * 4.4;
  float warpX = sin(q.y * 1.8 + time * 0.7) * 0.34 + cos(q.x * 1.45 - time * 0.5) * 0.24;
  float warpY = cos(q.x * 1.55 + time * 0.55) * 0.3 + sin(q.y * 1.2 - time * 0.8) * 0.2;
  vec2 flow = q + vec2(warpX, warpY) * 1.4;
  vec2 wake = p - pointer;
  float wakeRadius = length(wake);
  float wakeStrength = exp(-wakeRadius * 3.0);
  flow += vec2(-wake.y, wake.x) * wakeStrength * 1.25;

  float radius = length(flow);
  float angle = atan(flow.y, flow.x);
  float bands = sin(angle * 2.4 + radius * 10.5 - time * 2.8 + warpX * 4.2 + warpY * 3.0);
  float filaments = pow(max(0.0, 1.0 - abs(bands)), 7.0);
  float softCurrent = smoothstep(0.54, 0.96, 0.5 + 0.5 * sin(q.x * 1.6 - q.y * 1.25 + time * 0.8 + fluid.y * 7.0)) * 0.2;

  float leftLane = exp(-pow((vUv.x - 0.2) / 0.17, 2.0));
  float rightLane = exp(-pow((vUv.x - 0.8) / 0.17, 2.0));
  float sideLanes = max(leftLane, rightLane);
  float centerLane = exp(-pow((vUv.x - 0.5) / 0.44, 2.0));
  float lanes = mix(sideLanes, centerLane, 1.0 - smoothstep(0.58, 0.76, aspect));
  float edgeFade = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.88, 1.0, vUv.y));
  float fieldMask = max(cardMask(vUv, uCardRect0), cardMask(vUv, uCardRect1));
  fieldMask = max(fieldMask, max(cardMask(vUv, uCardRect2), cardMask(vUv, uCardRect3)));
  fieldMask = max(fieldMask, max(cardMask(vUv, uCardRect4), cardMask(vUv, uCardRect5)));
  fieldMask = max(fieldMask, cardMask(vUv, uCardRect6));
  float backgroundAlpha = (filaments * 0.52 + softCurrent * 1.3) * lanes * edgeFade;
  backgroundAlpha *= 0.86 + wakeStrength * 0.5;

  float glassBand = sin((vUv.x * 8.0 + vUv.y * 4.5) + time * 1.8 + warpX * 4.0 + fluid.x * 14.0);
  float glassRidge = pow(max(0.0, 1.0 - abs(glassBand)), 4.5);
  float glassFlow = sin(vUv.x * 12.0 - vUv.y * 7.0 + time * 1.1 + warpY * 3.0 + fluid.y * 12.0);
  float glassSheen = pow(max(0.0, 1.0 - abs(glassFlow)), 7.0);
  float glassAlpha = (glassRidge * 0.48 + glassSheen * 0.3 + softCurrent * 0.18) * fieldMask;
  float alpha = mix(backgroundAlpha, glassAlpha, fieldMask);

  vec3 mineral = vec3(0.28, 0.43, 0.45);
  vec3 smoke = vec3(0.42, 0.36, 0.29);
  vec3 backgroundColor = mix(mineral, smoke, smoothstep(-0.5, 0.8, bands + warpX - warpY));
  backgroundColor *= 0.78 + filaments * 0.75 + wakeStrength * 0.5;
  vec3 clearGlass = vec3(0.76, 0.88, 0.9) * (0.86 + glassRidge * 0.82 + glassSheen * 0.42);
  vec3 color = mix(backgroundColor, clearGlass, fieldMask);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

class CardSwirlPass {
  id = 'card-swirls';
  priority = 20;

  constructor(cardRefs) {
    this.cardRefs = cardRefs;
  }

  init(ctx) {
    this.ctx = ctx;
    this.resolution = new Float32Array([ctx.width * ctx.dpr, ctx.height * ctx.dpr]);
    this.uniformPointer = new Float32Array([0.5, 0.5]);
    this.vertices = new Float32Array([-1, -1, 3, -1, -1, 3]);
    this.cardRect0 = new Float32Array(4);
    this.cardRect1 = new Float32Array(4);
    this.cardRect2 = new Float32Array(4);
    this.cardRect3 = new Float32Array(4);
    this.cardRect4 = new Float32Array(4);
    this.cardRect5 = new Float32Array(4);
    this.cardRect6 = new Float32Array(4);
    this.cardRects = [this.cardRect0, this.cardRect1, this.cardRect2, this.cardRect3, this.cardRect4, this.cardRect5, this.cardRect6];
    this.lastBoundsUpdate = -1;
    this.scene = new Transform();
    this.camera = new Camera(ctx.gl, { near: 0.1, far: 10, fov: 45, aspect: ctx.width / ctx.height });
    this.geometry = new Geometry(ctx.gl, {
      position: { size: 2, data: this.vertices }
    });
    this.program = new Program(ctx.gl, {
      vertex: VERTEX_SHADER,
      fragment: SWIRL_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uResolution: { value: this.resolution },
        uPointer: { value: this.uniformPointer },
        uTime: { value: 0 },
        uFluidMap: { value: null },
        uCardRect0: { value: this.cardRect0 },
        uCardRect1: { value: this.cardRect1 },
        uCardRect2: { value: this.cardRect2 },
        uCardRect3: { value: this.cardRect3 },
        uCardRect4: { value: this.cardRect4 },
        uCardRect5: { value: this.cardRect5 },
        uCardRect6: { value: this.cardRect6 }
      }
    });
    this.mesh = new Mesh(ctx.gl, { geometry: this.geometry, program: this.program });
    this.mesh.setParent(this.scene);
    this.renderOptions = {
      scene: this.scene,
      camera: this.camera,
      target: null,
      clear: true,
      update: false,
      sort: false,
      frustumCull: false
    };
  }

  getPrograms() {
    return [this.program];
  }

  resize(width, height, dpr) {
    this.resolution[0] = width * dpr;
    this.resolution[1] = height * dpr;
    this.camera.perspective({ aspect: width / height });
  }

  update(_delta, elapsed, ctx) {
    this.program.uniforms.uTime.value = elapsed;
    this.uniformPointer[0] = ctx.pointer[0];
    this.uniformPointer[1] = ctx.pointer[1];
    if (this.lastBoundsUpdate >= 0 && elapsed - this.lastBoundsUpdate < 1 / 30) return;
    this.lastBoundsUpdate = elapsed;
    const cards = this.cardRefs?.current;
    if (!cards) {
      for (let index = 0; index < this.cardRects.length; index += 1) this.cardRects[index].fill(-1);
      return;
    }
    const width = Math.max(1, ctx.width);
    const height = Math.max(1, ctx.height);
    for (let index = 0; index < this.cardRects.length; index += 1) {
      const rect = this.cardRects[index];
      const card = cards[index];
      if (!card || card.classList.contains('is-expanded')) {
        rect.fill(-1);
        continue;
      }
      const bounds = card.getBoundingClientRect();
      rect[0] = bounds.left / width;
      rect[1] = 1 - bounds.bottom / height;
      rect[2] = bounds.right / width;
      rect[3] = 1 - bounds.top / height;
    }
  }

  render(_input, output, ctx) {
    this.program.uniforms.uFluidMap.value = ctx.sharedTextures.get('uFluidMap') ?? null;
    this.renderOptions.target = output;
    ctx.renderer.render(this.renderOptions);
  }

  dispose() {
    if (!this.ctx) return;
    const gl = this.ctx.gl;
    const attributes = Object.values(this.geometry.attributes);
    for (let index = 0; index < attributes.length; index += 1) {
      const attribute = attributes[index];
      if (attribute?.buffer) gl.deleteBuffer(attribute.buffer);
    }
    const vertexArrays = this.geometry.VAOs ? Object.values(this.geometry.VAOs) : [];
    for (let index = 0; index < vertexArrays.length; index += 1) gl.deleteVertexArray(vertexArrays[index]);
    gl.deleteProgram(this.program.program);
    this.mesh.setParent(null);
    this.ctx = null;
  }
}

const pointer = new Float32Array([0.5, 0.5, 0, 0]);

export default function HydraCardSwirls({ active = true, compact = false, cardRefs, motionRef }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cancelled = false;
    let engine = null;
    let stopUpdates = null;
    let startFrame = 0;
    let sparkleActive = false;
    let lastPointerTime = performance.now();
    let visible = true;
    const restingParticleOptions = { pointSize: 2.8, opacity: 0.34, glow: 0.5, twinkle: 0.38 };
    const sparkleParticleOptions = { pointSize: 5.2, opacity: 0.5, glow: 1.9, twinkle: 0.92 };
    const particlePass = new ParticlePass({
      palette: {
        low: [0.14, 0.19, 0.24],
        mid: [0.43, 0.53, 0.57],
        high: [0.92, 0.54, 0.31]
      },
      ...restingParticleOptions,
      colorSpeed: 0.08,
      depthTint: 0.52
    });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updatePointer = (event) => {
      const now = performance.now();
      const elapsed = Math.max((now - lastPointerTime) / 1000, 0.001);
      const nextX = Math.max(0, Math.min(1, event.clientX / Math.max(window.innerWidth, 1)));
      const nextY = 1 - Math.max(0, Math.min(1, event.clientY / Math.max(window.innerHeight, 1)));
      pointer[2] = Math.max(-3, Math.min(3, (nextX - pointer[0]) / elapsed));
      pointer[3] = Math.max(-3, Math.min(3, (nextY - pointer[1]) / elapsed));
      pointer[0] = nextX;
      pointer[1] = nextY;
      lastPointerTime = now;
    };

    const syncRunState = () => {
      if (!engine) return;
      if (activeRef.current && visible && !document.hidden) engine.start();
      else engine.stop();
    };

    const onVisibilityChange = () => syncRunState();
    const boot = async () => {
      try {
        const created = await Engine.init({ canvas, alpha: true, antialias: false, powerPreference: 'low-power', tierOverride: 1, reducedMotion });
        if (cancelled) {
          created.dispose();
          return;
        }
        engine = created;
        engineRef.current = created;
        await engine.use(new FluidPass());
        await engine.use(new CardSwirlPass(cardRefs));
        await engine.use(particlePass);
        if (cancelled) {
          engine.dispose();
          engine = null;
          return;
        }
        stopUpdates = engine.onUpdate((_delta, _elapsed, ctx) => {
          const damping = Math.exp(-_delta * 5);
          pointer[2] *= damping;
          pointer[3] *= damping;
          ctx.pointer[0] = pointer[0];
          ctx.pointer[1] = pointer[1];
          ctx.pointer[2] = pointer[2];
          ctx.pointer[3] = pointer[3];

          const progress = motionRef?.current?.scroll || 0;
          const particleScene = particlePass.pointScene;
          if (particleScene?.rotation) particleScene.rotation.y = progress * Math.PI * 2;
          const sparklePhase = _elapsed % 8.6;
          const shouldSparkle = sparklePhase > 5.15 && sparklePhase < 5.72;
          if (shouldSparkle !== sparkleActive) {
            sparkleActive = shouldSparkle;
            particlePass.setOptions(sparkleActive ? sparkleParticleOptions : restingParticleOptions);
          }
        });
        window.addEventListener('pointermove', updatePointer, { passive: true });
        document.addEventListener('visibilitychange', onVisibilityChange);
        syncRunState();
      } catch {
        if (engine) engine.dispose();
        engine = null;
        canvas.style.display = 'none';
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      syncRunState();
    });
    observer.observe(canvas);
    startFrame = window.requestAnimationFrame(() => { startFrame = 0; void boot(); });

    return () => {
      cancelled = true;
      if (startFrame) window.cancelAnimationFrame(startFrame);
      observer.disconnect();
      window.removeEventListener('pointermove', updatePointer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      stopUpdates?.();
      engine?.dispose();
      engine = null;
      engineRef.current = null;
    };
  }, [cardRefs, motionRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.dataset.active = String(active);
    const engine = engineRef.current;
    if (engine) {
      if (active && !document.hidden) engine.start();
      else engine.stop();
    }
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`hydra-card-swirls${compact ? ' is-compact' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 8,
        width: '100vw',
        height: '100vh',
        display: 'block',
        pointerEvents: 'none',
        opacity: active ? 0.8 : 0,
        mixBlendMode: 'screen',
        transition: 'opacity 500ms ease',
        maskImage: compact
          ? 'radial-gradient(ellipse 58vw 28vh at 50% 86%, #000 32%, transparent 100%), radial-gradient(ellipse 42vw 46vh at 50% 48%, rgba(0,0,0,.24) 12%, transparent 100%)'
          : 'radial-gradient(ellipse 28vw 42vh at 16% 50%, #000 8%, transparent 100%), radial-gradient(ellipse 28vw 42vh at 84% 50%, #000 8%, transparent 100%), radial-gradient(ellipse 19vw 48vh at 50% 50%, rgba(0,0,0,.2) 18%, transparent 100%)',
        WebkitMaskImage: compact
          ? 'radial-gradient(ellipse 58vw 28vh at 50% 86%, #000 32%, transparent 100%), radial-gradient(ellipse 42vw 46vh at 50% 48%, rgba(0,0,0,.24) 12%, transparent 100%)'
          : 'radial-gradient(ellipse 28vw 42vh at 16% 50%, #000 8%, transparent 100%), radial-gradient(ellipse 28vw 42vh at 84% 50%, #000 8%, transparent 100%), radial-gradient(ellipse 19vw 48vh at 50% 50%, rgba(0,0,0,.2) 18%, transparent 100%)'
      }}
    />
  );
}
