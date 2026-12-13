import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CAMERA_KEYS = [
  { at: 0, position: [2, 5.7, 5.1], target: [0, 1.8, 0] },
  { at: 0.34, position: [5.45, 3.1, 4.25], target: [0, 0.65, 0] },
  { at: 0.68, position: [5.35, -3.35, 4.45], target: [0, -0.95, 0] },
  { at: 1, position: [2, -5.8, 5.1], target: [0, -1.8, 0] }
];
const CAMERA_DISTANCE = 8;

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const smoothStep = (value) => value * value * (3 - 2 * value);

const createAlloy = (color, roughness, edgeStrength, xray = null, revealInside = false) => {
  const material = new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.86,
    roughness,
    clearcoat: 0.42,
    clearcoatRoughness: 0.32,
    transparent: Boolean(xray),
    depthWrite: !xray
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCoolRim = { value: new THREE.Color('#9EC5FF') };
    shader.uniforms.uWarmRim = { value: new THREE.Color('#E06D2B') };
    shader.uniforms.uRimStrength = { value: edgeStrength };
    if (xray) {
      shader.uniforms.uXrayMask = { value: xray.texture };
      shader.uniforms.uXrayResolution = { value: xray.resolution };
      shader.uniforms.uXrayTime = xray.time;
    }
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      '#include <common>\nvarying vec3 vAerospacePosition;'
    ).replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\nvAerospacePosition = position;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>\nvarying vec3 vAerospacePosition;\nuniform vec3 uCoolRim;\nuniform vec3 uWarmRim;\nuniform float uRimStrength;${xray ? '\nuniform sampler2D uXrayMask;\nuniform vec2 uXrayResolution;\nuniform float uXrayTime;' : ''}`
    ).replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
       float brushedGrain = sin((vAerospacePosition.x * 0.72 + vAerospacePosition.z * 0.28) * 210.0 + vAerospacePosition.y * 1.4);
       roughnessFactor = clamp(roughnessFactor + brushedGrain * 0.012, 0.08, 1.0);`
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float edgeFresnel = pow(1.0 - max(dot(normalize(normal), normalize(geometryViewDir)), 0.0), 3.25);
       float warmBias = smoothstep(-0.55, 0.72, normal.y);
       vec3 rimTint = mix(uCoolRim, uWarmRim, warmBias);
       outgoingLight += rimTint * edgeFresnel * uRimStrength;
       ${xray ? `vec2 xrayUv = gl_FragCoord.xy / max(uXrayResolution, vec2(1.0));
       vec2 liquidFlow = vec2(
         sin(xrayUv.y * 35.0 + uXrayTime * 1.25) + sin(xrayUv.y * 71.0 - uXrayTime * 0.82) * 0.36,
         cos(xrayUv.x * 29.0 - uXrayTime * 1.12) + sin(xrayUv.x * 57.0 + uXrayTime * 0.74) * 0.34
       );
       float eddy = sin((xrayUv.x + xrayUv.y * 0.72) * 24.0 + uXrayTime * 1.6);
       liquidFlow += vec2(eddy, cos(eddy + uXrayTime * 0.8) * 0.72);
       vec2 warpedXrayUv = clamp(xrayUv + liquidFlow * 0.0058, vec2(0.001), vec2(0.999));
       float xrayBrush = texture2D(uXrayMask, warpedXrayUv).a;
       diffuseColor.a *= ${revealInside ? 'xrayBrush' : '(1.0 - xrayBrush)'};` : ''}
       #include <opaque_fragment>`
    );
  };
  material.customProgramCacheKey = () => `thrustmit-aerospace-fresnel-v2-${xray ? revealInside ? 'xray-inner' : 'xray-shell' : 'solid'}`;
  return material;
};

const BACKDROP_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKDROP_FRAGMENT = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv - 0.5;
    float hazeA = exp(-dot((p - vec2(0.25, 0.2)) * vec2(1.5, 2.1), (p - vec2(0.25, 0.2)) * vec2(1.5, 2.1)) * 10.0);
    float hazeB = exp(-dot((p + vec2(0.34, 0.1)) * vec2(1.2, 1.7), (p + vec2(0.34, 0.1)) * vec2(1.2, 1.7)) * 12.0);
    float grain = noise(vUv * vec2(720.0, 420.0) + uTime * 0.025) - 0.5;
    vec3 color = vec3(0.018, 0.022, 0.031);
    color += vec3(0.045, 0.059, 0.08) * hazeA;
    color += vec3(0.095, 0.034, 0.016) * hazeB * 0.56;
    color += grain * 0.008;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function Backdrop({ motionRef }) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: BACKDROP_VERTEX,
    fragmentShader: BACKDROP_FRAGMENT,
    uniforms: { uTime: { value: 0 } },
    depthWrite: false,
    depthTest: false
  }), []);
  const mesh = useRef(null);

  useFrame((state) => {
    material.uniforms.uTime.value = motionRef.current.reducedMotion ? 0 : state.clock.elapsedTime;
  });
  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh ref={mesh} position={[0, 0, -24]} renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[70, 42]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function DustField({ motionRef }) {
  const points = useRef(null);
  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uDpr: { value: 1 } },
    vertexShader: `
      uniform float uTime;
      uniform float uDpr;
      attribute float aSize;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y += mod(uTime * 0.075 + position.x * 0.31 + position.z * 0.14, 12.0) - 6.0;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(aSize * uDpr * (24.0 / max(1.0, -mvPosition.z)), 0.7, 2.7);
        vAlpha = 0.2 + 0.25 * sin(uTime * 0.35 + position.x * 3.0 + position.z);
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float glow = smoothstep(0.5, 0.03, d);
        gl_FragColor = vec4(mix(vec3(0.62, 0.75, 0.94), vec3(1.0, 0.48, 0.24), gl_PointCoord.y), glow * vAlpha);
      }
    `
  }), []);
  const geometry = useMemo(() => {
    const count = 116;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    let seed = 1297;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (random() - 0.5) * 12;
      positions[index * 3 + 1] = (random() - 0.5) * 12;
      positions[index * 3 + 2] = -2.8 - random() * 8;
      sizes[index] = 0.7 + random() * 1.8;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    buffer.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return buffer;
  }, []);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uDpr.value = state.viewport.dpr;
    if (points.current) points.current.visible = !motionRef.current.reducedMotion;
  });
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />;
}

function drawLiquidPool(context, x, y, radius, alpha, angle, stretch, phase, seed = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.scale(stretch, 1);

  // A low-frequency, slowly changing contour gives the reveal a fluid edge
  // without putting distortion on the image underneath it.
  const points = 36;
  const contour = [];
  for (let index = 0; index < points; index += 1) {
    const theta = (index / points) * Math.PI * 2;
    const swell = 1
      + Math.sin(theta * 3 + phase + seed) * 0.115
      + Math.sin(theta * 5 - phase * 0.72 + seed * 1.7) * 0.065
      + Math.cos(theta * 2 + phase * 0.5 - seed) * 0.04;
    contour.push({ x: Math.cos(theta) * radius * swell, y: Math.sin(theta) * radius * swell });
  }

  const gradient = context.createRadialGradient(0, 0, radius * 0.12, 0, 0, radius * 1.12);
  gradient.addColorStop(0, 'rgba(255,255,255,0.98)');
  gradient.addColorStop(0.56, 'rgba(255,255,255,0.9)');
  gradient.addColorStop(0.8, 'rgba(255,255,255,0.72)');
  gradient.addColorStop(0.94, 'rgba(255,255,255,0.3)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.globalCompositeOperation = 'source-over';
  context.globalAlpha = alpha;
  context.fillStyle = gradient;
  context.beginPath();
  const first = contour[0];
  const last = contour[contour.length - 1];
  context.moveTo((first.x + last.x) * 0.5, (first.y + last.y) * 0.5);
  for (let index = 0; index < points; index += 1) {
    const current = contour[index];
    const next = contour[(index + 1) % points];
    context.quadraticCurveTo(current.x, current.y, (current.x + next.x) * 0.5, (current.y + next.y) * 0.5);
  }
  context.closePath();
  context.fill();
  context.restore();
}

function paintBrushStroke(context, previous, point, dpr, phase) {
  const radius = 72 * dpr;
  const px = point.x * dpr;
  const py = point.y * dpr;
  if (!previous) {
    drawLiquidPool(context, px, py, radius * 0.82, 0.82, phase, 1.04, phase, 0.3);
    drawLiquidPool(context, px - radius * 0.32, py + radius * 0.16, radius * 0.37, 0.56, phase - 0.5, 0.82, phase, 1.8);
    drawLiquidPool(context, px + radius * 0.26, py - radius * 0.28, radius * 0.28, 0.48, phase + 0.8, 1.14, phase, 2.7);
    return;
  }

  const dx = point.x - previous.x;
  const dy = point.y - previous.y;
  const distance = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);
  const normalX = -Math.sin(angle);
  const normalY = Math.cos(angle);
  const steps = Math.max(1, Math.min(60, Math.ceil(distance / 9)));
  const velocityStretch = 1 + Math.min(distance / 26, 1.15);

  // Lay down one soft, curved fluid wake, then add smaller eddies along its edge.
  context.save();
  context.globalCompositeOperation = 'source-over';
  context.globalAlpha = 0.58;
  context.strokeStyle = 'rgba(255,255,255,0.92)';
  context.lineWidth = radius * 0.72;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.shadowColor = 'rgba(255,255,255,0.7)';
  context.shadowBlur = radius * 0.32;
  context.beginPath();
  context.moveTo(previous.x * dpr, previous.y * dpr);
  context.quadraticCurveTo(
    (previous.x + point.x) * dpr * 0.5 + normalX * radius * 0.22,
    (previous.y + point.y) * dpr * 0.5 + normalY * radius * 0.22,
    px,
    py
  );
  context.stroke();
  context.restore();

  for (let index = 1; index <= steps; index += 1) {
    const progress = index / steps;
    const x = (previous.x + dx * progress) * dpr;
    const y = (previous.y + dy * progress) * dpr;
    const swell = 0.66 + Math.sin(progress * Math.PI) * 0.18;
    const curl = Math.sin(phase + progress * 5.1) * radius * 0.34;
    const taper = 0.76 + Math.sin(progress * Math.PI) * 0.24;
    drawLiquidPool(context, x, y, radius * swell, 0.72, angle, velocityStretch, phase + progress * 1.8, progress * 3.4);
    drawLiquidPool(context, x + normalX * curl, y + normalY * curl, radius * 0.28 * taper, 0.48, angle - 0.2, 0.96, phase + progress * 2.1, 1.7);
    drawLiquidPool(context, x - normalX * curl * 0.62, y - normalY * curl * 0.62, radius * 0.22 * taper, 0.38, angle + 0.18, 1.08, phase - progress * 1.5, 2.9);
  }
}

function XRayBrushMask({ motionRef, xray }) {
  const maskState = useRef({ canvas: null, context: null, flowCanvas: null, flowContext: null, dpr: 1, previous: null, idleFrames: 0, leaving: false, phase: 0 });

  useEffect(() => {
    const state = maskState.current;
    const canvas = xray.texture.image;
    const flowCanvas = document.createElement('canvas');
    state.canvas = canvas;
    state.context = canvas.getContext('2d');
    state.flowCanvas = flowCanvas;
    state.flowContext = flowCanvas.getContext('2d');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(window.innerWidth * dpr));
      const height = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      flowCanvas.width = width;
      flowCanvas.height = height;
      state.dpr = dpr;
      state.previous = null;
      xray.resolution.set(width, height);
      xray.texture.needsUpdate = true;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      state.canvas = null;
      state.context = null;
      state.flowCanvas = null;
      state.flowContext = null;
      state.previous = null;
      state.idleFrames = 0;
    };
  }, [xray]);

  useFrame((state) => {
    const brush = maskState.current;
    if (!brush.context || !brush.flowContext) return;
    const motion = motionRef.current;
    let changed = false;
    if (motion.pointerActive) {
      const point = { x: motion.pointerScreenX, y: motion.pointerScreenY };
      const distance = brush.previous ? Math.hypot(point.x - brush.previous.x, point.y - brush.previous.y) : Infinity;
      if (distance > 0.7) {
        paintBrushStroke(brush.context, brush.previous, point, brush.dpr, brush.phase);
        brush.previous = point;
        brush.idleFrames = 90;
        brush.leaving = false;
        changed = true;
      }
    } else if (brush.previous) {
      brush.previous = null;
      brush.idleFrames = 120;
      brush.leaving = true;
    }

    if (brush.idleFrames > 0) {
      brush.phase += 0.045;
      const driftX = Math.sin(brush.phase) * 1.1 * brush.dpr;
      const driftY = Math.cos(brush.phase * 0.83) * 0.78 * brush.dpr;
      brush.flowContext.clearRect(0, 0, brush.flowCanvas.width, brush.flowCanvas.height);
      brush.flowContext.drawImage(brush.canvas, driftX, driftY);
      brush.context.clearRect(0, 0, brush.canvas.width, brush.canvas.height);
      brush.context.drawImage(brush.flowCanvas, 0, 0);
      brush.context.globalCompositeOperation = 'destination-out';
      brush.context.globalAlpha = brush.leaving ? 0.016 : 0.006;
      brush.context.fillStyle = '#000';
      brush.context.fillRect(0, 0, brush.canvas.width, brush.canvas.height);
      brush.context.globalAlpha = 1;
      brush.context.globalCompositeOperation = 'source-over';
      brush.idleFrames -= 1;
      changed = true;
    }

    if (changed) xray.texture.needsUpdate = true;
  });

  return null;
}

function Fins({ alloy, darkAlloy }) {
  const finGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.18);
    shape.lineTo(0.43, -0.2);
    shape.lineTo(0.58, -1.03);
    shape.lineTo(0.39, -0.98);
    shape.lineTo(0.17, -0.28);
    shape.lineTo(0, -0.1);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.065, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.022, bevelThickness: 0.022 });
    geometry.translate(0, 0, -0.032);
    return geometry;
  }, []);
  useEffect(() => () => finGeometry.dispose(), [finGeometry]);

  return (
    <group position={[0, -1.23, 0]}>
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, index) => (
        <group key={angle} rotation={[0, angle, 0]}>
          <mesh geometry={finGeometry} castShadow={false} receiveShadow={false}>
            <primitive object={index % 2 ? darkAlloy : alloy} attach="material" />
          </mesh>
          <mesh position={[0.3, -0.48, 0]}>
            <boxGeometry args={[0.29, 0.035, 0.076]} />
            <primitive object={darkAlloy} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function XRayInternals({ materials }) {
  const conduits = [[-0.17, 0], [0.17, 0], [0, -0.17], [0, 0.17]];
  const panels = [[-0.11, 0.58, 0.13], [0.11, 0.58, 0.13], [-0.11, -0.35, 0.13], [0.11, -0.35, 0.13]];
  return (
    <group renderOrder={1}>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.072, 0.072, 3.2, 20]} />
        <primitive object={materials.core} attach="material" />
      </mesh>
      {[1.22, 0.7, 0.12, -0.54, -1.24].map((y, index) => (
        <group key={y} position={[0, y, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[index === 0 ? 0.235 : 0.265, index % 2 ? 0.014 : 0.022, 8, 48]} />
            <primitive object={index % 2 ? materials.frame : materials.bright} attach="material" />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.245, 0.245, 0.026, 40]} />
            <primitive object={materials.frame} attach="material" />
          </mesh>
        </group>
      ))}
      {conduits.map(([x, z], index) => (
        <mesh key={`conduit-${index}`} position={[x, 0.13, z]}>
          <cylinderGeometry args={[index === 0 ? 0.018 : 0.011, index === 0 ? 0.018 : 0.011, 2.56, 10]} />
          <primitive object={index === 0 ? materials.amber : materials.bright} attach="material" />
        </mesh>
      ))}
      {panels.map(([x, y, z], index) => (
        <group key={`panel-${index}`} position={[x, y, z]} rotation={[0, index % 2 ? Math.PI : 0, index % 2 ? -0.08 : 0.08]}>
          <mesh>
            <boxGeometry args={[0.19, 0.32, 0.028]} />
            <primitive object={materials.panel} attach="material" />
          </mesh>
          {[0, 1, 2].map((row) => (
            <mesh key={row} position={[0, -0.1 + row * 0.09, 0.019]}>
              <boxGeometry args={[0.115 + (row % 2) * 0.035, 0.028, 0.012]} />
              <primitive object={row === 1 ? materials.amber : materials.bright} attach="material" />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 2.03, 0]}>
        <cylinderGeometry args={[0.145, 0.22, 0.58, 24]} />
        <primitive object={materials.bright} attach="material" />
      </mesh>
      <mesh position={[0, 2.41, 0]}>
        <sphereGeometry args={[0.115, 20, 16]} />
        <primitive object={materials.amber} attach="material" />
      </mesh>
      <mesh position={[0, -1.63, 0]} rotation={[Math.PI, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.22, 0.52, 24, 1, true]} />
        <primitive object={materials.frame} attach="material" />
      </mesh>
    </group>
  );
}

function RocketSculpture({ motionRef, xray }) {
  const bodyRef = useRef(null);
  const { camera } = useThree();
  const alloy = useMemo(() => createAlloy('#333944', 0.28, 0.82, xray), [xray]);
  const lightAlloy = useMemo(() => createAlloy('#7F8998', 0.23, 1.05, xray), [xray]);
  const darkAlloy = useMemo(() => createAlloy('#151A22', 0.42, 0.64, xray), [xray]);
  const ceramic = useMemo(() => createAlloy('#26242A', 0.34, 0.7, xray), [xray]);
  const xrayMaterials = useMemo(() => ({
    core: createAlloy('#28303A', 0.34, 0.75, xray, true),
    frame: createAlloy('#657183', 0.26, 0.9, xray, true),
    bright: createAlloy('#CFD7E2', 0.22, 1.1, xray, true),
    panel: createAlloy('#3A4554', 0.32, 0.8, xray, true),
    amber: createAlloy('#E06D2B', 0.24, 1.4, xray, true)
  }), [xray]);
  const noseGeometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0.345, 0), new THREE.Vector2(0.34, 0.12), new THREE.Vector2(0.31, 0.34),
    new THREE.Vector2(0.25, 0.58), new THREE.Vector2(0.17, 0.83), new THREE.Vector2(0.075, 1.08),
    new THREE.Vector2(0.012, 1.3), new THREE.Vector2(0, 1.34)
  ], 96), []);
  const narrowHull = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0, -0.83), new THREE.Vector2(0.34, -0.83), new THREE.Vector2(0.365, -0.77),
    new THREE.Vector2(0.365, 0.77), new THREE.Vector2(0.34, 0.83), new THREE.Vector2(0, 0.83)
  ], 96), []);
  const lowerHull = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0, -0.78), new THREE.Vector2(0.305, -0.78), new THREE.Vector2(0.37, -0.68),
    new THREE.Vector2(0.392, -0.5), new THREE.Vector2(0.392, 0.58), new THREE.Vector2(0.355, 0.76),
    new THREE.Vector2(0, 0.76)
  ], 96), []);
  const nozzleGeometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0.18, 0.22), new THREE.Vector2(0.245, 0.12), new THREE.Vector2(0.24, -0.08),
    new THREE.Vector2(0.34, -0.47), new THREE.Vector2(0.36, -0.54), new THREE.Vector2(0.23, -0.48),
    new THREE.Vector2(0.19, -0.12), new THREE.Vector2(0.17, 0.08)
  ], 96), []);
  const scratchTarget = useMemo(() => new THREE.Vector3(), []);
  const cameraGoal = useMemo(() => new THREE.Vector3(), []);
  const cameraEnd = useMemo(() => new THREE.Vector3(), []);
  const targetGoal = useMemo(() => new THREE.Vector3(), []);
  const targetEnd = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => () => {
    [alloy, lightAlloy, darkAlloy, ceramic, ...Object.values(xrayMaterials)].forEach((material) => material.dispose());
    [noseGeometry, narrowHull, lowerHull, nozzleGeometry].forEach((geometry) => geometry.dispose());
  }, [alloy, lightAlloy, darkAlloy, ceramic, xrayMaterials, noseGeometry, narrowHull, lowerHull, nozzleGeometry]);

  useFrame((state, delta) => {
    const motion = motionRef.current;
    const progress = motion.reducedMotion ? 0 : clamp01(motion.scroll || 0);
    let index = 0;
    while (index < CAMERA_KEYS.length - 2 && progress > CAMERA_KEYS[index + 1].at) index += 1;
    const from = CAMERA_KEYS[index];
    const to = CAMERA_KEYS[index + 1];
    const local = smoothStep(clamp01((progress - from.at) / (to.at - from.at)));
    cameraGoal.set(from.position[0], from.position[1], from.position[2]);
    cameraEnd.set(to.position[0], to.position[1], to.position[2]);
    cameraGoal.lerp(cameraEnd, local);
    targetGoal.set(from.target[0], from.target[1], from.target[2]);
    targetEnd.set(to.target[0], to.target[1], to.target[2]);
    targetGoal.lerp(targetEnd, local);
    const pointerX = motion.reducedMotion ? 0 : (motion.mouseX || 0);
    const pointerY = motion.reducedMotion ? 0 : (motion.mouseY || 0);
    cameraGoal.x += pointerX * 0.34;
    cameraGoal.y -= pointerY * 0.22;
    if (cameraGoal.lengthSq() < 1e-6) cameraGoal.set(0, 0, 1);
    cameraGoal.setLength(CAMERA_DISTANCE);
    const damping = 1 - Math.exp(-5.8 * Math.max(0.001, delta));
    camera.position.lerp(cameraGoal, damping);
    scratchTarget.lerp(targetGoal, damping);
    if (camera.position.lengthSq() < 1e-6) camera.position.set(0, 0, 1);
    camera.position.setLength(CAMERA_DISTANCE);
    camera.lookAt(scratchTarget);

    if (bodyRef.current) {
      bodyRef.current.rotation.y = 0.18 + progress * Math.PI * 2;
      bodyRef.current.rotation.x = 0;
    }
  });

  const railPositions = [-0.26, 0.26].flatMap((x) => [-0.27, 0.27].map((z) => [x, 0, z]));

  return (
    <group ref={bodyRef} scale={1.2}>
      <XRayInternals materials={xrayMaterials} />
      <group renderOrder={2}>
      <mesh geometry={narrowHull} position={[0, 0.84, 0]}>
        <primitive object={alloy} attach="material" />
      </mesh>
      <mesh geometry={lowerHull} position={[0, -0.91, 0]}>
        <primitive object={darkAlloy} attach="material" />
      </mesh>
      <mesh geometry={noseGeometry} position={[0, 1.67, 0]}>
        <primitive object={lightAlloy} attach="material" />
      </mesh>

      <mesh position={[0, 1.64, 0]}>
        <cylinderGeometry args={[0.348, 0.348, 0.075, 72]} />
        <primitive object={darkAlloy} attach="material" />
      </mesh>
      <mesh position={[0, 0.94, 0]}>
        <cylinderGeometry args={[0.384, 0.384, 0.065, 72]} />
        <primitive object={lightAlloy} attach="material" />
      </mesh>
      <mesh position={[0, -0.07, 0]}>
        <cylinderGeometry args={[0.375, 0.375, 0.17, 72]} />
        <primitive object={lightAlloy} attach="material" />
      </mesh>
      <mesh position={[0, -0.07, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.16, 72]} />
        <primitive object={darkAlloy} attach="material" />
      </mesh>
      <mesh position={[0, -0.155, 0]}>
        <cylinderGeometry args={[0.377, 0.377, 0.025, 72]} />
        <primitive object={ceramic} attach="material" />
      </mesh>
      <mesh position={[0, -1.64, 0]}>
        <cylinderGeometry args={[0.323, 0.323, 0.055, 72]} />
        <primitive object={lightAlloy} attach="material" />
      </mesh>

      {railPositions.map(([x, , z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.13, z]}>
          <cylinderGeometry args={[0.012, 0.012, 2.35, 10]} />
          <primitive object={lightAlloy} attach="material" />
        </mesh>
      ))}

      <mesh geometry={nozzleGeometry} position={[0, -1.93, 0]}>
        <primitive object={ceramic} attach="material" />
      </mesh>
      <mesh position={[0, -2.48, 0]} rotation={[Math.PI, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.055, 72]} />
        <primitive object={darkAlloy} attach="material" />
      </mesh>

      <Fins alloy={lightAlloy} darkAlloy={darkAlloy} />
      </group>
    </group>
  );
}

function StageScene({ motionRef }) {
  const xray = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.NoColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    return { texture, resolution: new THREE.Vector2(1, 1), time: { value: 0 } };
  }, []);
  useFrame((state) => {
    xray.time.value = state.clock.elapsedTime;
  });
  useEffect(() => () => xray.texture.dispose(), [xray]);

  return (
    <>
      <color attach="background" args={['#06070A']} />
      <Backdrop motionRef={motionRef} />
      <ambientLight intensity={0.28} color="#9BA9C0" />
      <directionalLight position={[-4.5, 5.5, 5]} intensity={3.2} color="#E6ECF5" />
      <directionalLight position={[4.5, 1.8, -4]} intensity={4.4} color="#9EC5FF" />
      <pointLight position={[2.8, -2.1, 3.8]} intensity={16} distance={8} color="#E06D2B" />
      <XRayBrushMask motionRef={motionRef} xray={xray} />
      <DustField motionRef={motionRef} />
      <RocketSculpture motionRef={motionRef} xray={xray} />
    </>
  );
}

const STAGE_STYLE = {
  position: 'fixed',
  inset: 0,
  zIndex: 0,
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none'
};

const CurrentProjectCanvas = ({ motionRef, active = true, onCreated }) => (
  <Canvas
    dpr={[1, 2]}
    camera={{ position: [2.5, 2.45, 7.2], fov: 37, near: 0.1, far: 80 }}
    gl={{ alpha: false, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: false }}
    frameloop={active ? 'always' : 'never'}
    onCreated={({ gl }) => {
      gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      onCreated?.();
    }}
    fallback={null}
    style={STAGE_STYLE}
    aria-hidden="true"
  >
    <StageScene motionRef={motionRef} />
  </Canvas>
);

export default CurrentProjectCanvas;
