import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SUBSYSTEM_HIGHLIGHT_RADIUS } from '../data/subsystems.js';

const CAMERA_DISTANCE = 8;
const CAMERA_FOV = 37;
const ORIGINAL_ROCKET_HEIGHT = (3.01 + 2.51) * 1.2;
const VAYUVEGA_SCALE = 2.3;
const ROCKET_SPAN_X = ORIGINAL_ROCKET_HEIGHT * VAYUVEGA_SCALE;

const CAMERA_HALF_TAN = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV * 0.5));
const getOverviewDistance = (aspect) => Math.max(
  CAMERA_DISTANCE,
  (ROCKET_SPAN_X * 0.62) / (CAMERA_HALF_TAN * Math.max(aspect, 0.4))
);

const installAerospaceShader = (material, edgeStrength, xray = null, cutaway = null) => {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCoolRim = { value: new THREE.Color('#9EC5FF') };
    shader.uniforms.uWarmRim = { value: new THREE.Color('#E06D2B') };
    shader.uniforms.uRimStrength = { value: edgeStrength };
    if (cutaway) {
      shader.uniforms.uCutaway = cutaway;
      shader.uniforms.uCutawayAccent = { value: new THREE.Color('#ddad79') };
    }
    if (xray) {
      shader.uniforms.uXrayMask = { value: xray.texture };
      shader.uniforms.uXrayResolution = { value: xray.resolution };
      shader.uniforms.uXrayTime = xray.time;
    }
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>\nvarying vec3 vAerospacePosition;${cutaway ? '\nvarying float vCutawayHeight;' : ''}`
    ).replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>\nvAerospacePosition = position;${cutaway ? '\nvCutawayHeight = (modelMatrix * vec4(position, 1.0)).y;' : ''}`
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>\nvarying vec3 vAerospacePosition;\nuniform vec3 uCoolRim;\nuniform vec3 uWarmRim;\nuniform float uRimStrength;${cutaway ? '\nvarying float vCutawayHeight;\nuniform vec3 uCutaway;\nuniform vec3 uCutawayAccent;' : ''}${xray ? '\nuniform sampler2D uXrayMask;\nuniform vec2 uXrayResolution;\nuniform float uXrayTime;' : ''}`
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
       diffuseColor.a *= (1.0 - xrayBrush);` : ''}
       ${cutaway ? `float region = (1.0 - smoothstep(0.28, ${SUBSYSTEM_HIGHLIGHT_RADIUS.toFixed(2)}, abs(vCutawayHeight - uCutaway.x))) * uCutaway.y;
       float crispRim = pow(1.0 - max(dot(normalize(normal), normalize(geometryViewDir)), 0.0), 5.5);
       float gray = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
       vec3 mutedSurface = vec3(gray * 0.32 + edgeFresnel * 0.055);
       vec3 activeSurface = uCutawayAccent * (0.28 + gray * 0.94 + crispRim * 0.48);
       outgoingLight = mix(mutedSurface, activeSurface, region);
       diffuseColor.a *= mix(uCutaway.z, max(uCutaway.z, 0.58), region * max(0.28, crispRim));` : ''}
       #include <opaque_fragment>`
    );
  };
  material.customProgramCacheKey = () => `thrustmit-aerospace-fresnel-v2-${xray ? 'outer' : 'inner'}-${cutaway ? 'dossier' : 'scan'}`;
  return material;
};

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
        p.x += mod(uTime * 0.055 + position.y * 0.41 + position.z * 0.18, 22.0) - 11.0;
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
    const count = 32;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    let seed = 1297;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (random() - 0.5) * 22;
      positions[index * 3 + 1] = (random() - 0.5) * 9;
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
  const maskState = useRef({ canvas: null, context: null, flowCanvas: null, flowContext: null, dpr: 1, previous: null, idleFrames: 0, leaving: false, phase: 0, lastFlowTime: 0 });
  const { gl } = useThree();

  useEffect(() => {
    const state = maskState.current;
    const canvas = xray.texture.image;
    const flowCanvas = document.createElement('canvas');
    state.canvas = canvas;
    state.context = canvas.getContext('2d');
    state.flowCanvas = flowCanvas;
    state.flowContext = flowCanvas.getContext('2d');

    const resize = () => {
      const rect = gl.domElement.getBoundingClientRect();
      const dpr = 1;
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      flowCanvas.width = width;
      flowCanvas.height = height;
      state.dpr = dpr;
      state.previous = null;
      gl.getDrawingBufferSize(xray.resolution);
      xray.texture.needsUpdate = true;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(gl.domElement);

    return () => {
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
      state.canvas = null;
      state.context = null;
      state.flowCanvas = null;
      state.flowContext = null;
      state.previous = null;
      state.idleFrames = 0;
    };
  }, [gl, xray]);

  useFrame((state) => {
    const brush = maskState.current;
    if (!brush.context || !brush.flowContext) return;
    if (xray.resolution.x !== gl.domElement.width || xray.resolution.y !== gl.domElement.height) {
      xray.resolution.set(gl.domElement.width, gl.domElement.height);
    }

    const motion = motionRef.current;
    let changed = false;
    if (motion.pointerActive) {
      const point = { x: motion.localX, y: motion.localY };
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
      if (state.clock.elapsedTime - brush.lastFlowTime < 1 / 30) return;
      brush.lastFlowTime = state.clock.elapsedTime;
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
      brush.idleFrames -= 2;
      changed = true;
    }

    if (changed) xray.texture.needsUpdate = true;
  });

  return null;
}

const createSoftbox = (environment, color, position, width, height) => {
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, toneMapped: false })
  );
  panel.position.set(...position);
  panel.lookAt(0, 0, 0);
  environment.add(panel);
};

const resolveRocketFinish = (sourceMaterial, isOuterShell, isInnerAssembly) => {
  const name = sourceMaterial.name.toLowerCase();
  const opaqueColor = sourceMaterial.name.match(/^Opaque\((\d+),(\d+),(\d+)\)/i);
  let color;
  let metalness = 0.42;
  let roughness = 0.3;
  let clearcoat = 0.18;

  if (opaqueColor) {
    color = new THREE.Color().setRGB(
      Number(opaqueColor[1]) / 255,
      Number(opaqueColor[2]) / 255,
      Number(opaqueColor[3]) / 255,
      THREE.SRGBColorSpace
    );
    color.lerp(new THREE.Color('#74818C'), 0.42);
  } else if (name.includes('aluminum')) {
    color = new THREE.Color('#B9C5CB');
    metalness = 0.86;
    roughness = 0.2;
    clearcoat = 0.46;
  } else if (name.includes('steel')) {
    color = new THREE.Color('#718695');
    metalness = 0.9;
    roughness = 0.23;
    clearcoat = 0.38;
  } else if (name.includes('carbon_fiber')) {
    color = new THREE.Color('#333A42');
    metalness = 0.62;
    roughness = 0.28;
    clearcoat = 0.52;
  } else if (name.includes('fabric_(grey)')) {
    color = new THREE.Color('#777E83');
    metalness = 0.08;
    roughness = 0.76;
    clearcoat = 0.02;
  } else if (name.includes('fabric_(white)') || name.includes('abs_(white)')) {
    color = new THREE.Color('#D8DEE0');
    metalness = 0.12;
    roughness = 0.52;
    clearcoat = 0.12;
  } else if (name.includes('enamel') && name.includes('red')) {
    color = new THREE.Color('#A8483E');
    metalness = 0.38;
    roughness = 0.19;
    clearcoat = 0.72;
  } else if (name.includes('enamel') && name.includes('white')) {
    color = new THREE.Color('#C7D0D3');
    metalness = 0.52;
    roughness = 0.17;
    clearcoat = 0.78;
  } else if ((name.includes('enamel') || name.includes('metallic')) && name.includes('black')) {
    color = new THREE.Color('#252B32');
    metalness = name.includes('metallic') ? 0.78 : 0.45;
    roughness = 0.2;
    clearcoat = 0.6;
  } else if (name.includes('powder_coat') && name.includes('yellow')) {
    color = new THREE.Color('#B68A3C');
    metalness = 0.32;
    roughness = 0.4;
  } else if (name.includes('powder_coat') && name.includes('dark_grey')) {
    color = new THREE.Color('#454D54');
    metalness = 0.48;
    roughness = 0.34;
  } else if (name.includes('plastic') || name.includes('matte')) {
    color = new THREE.Color('#687178');
    metalness = 0.18;
    roughness = 0.42;
    clearcoat = 0.12;
  } else {
    color = new THREE.Color(isOuterShell ? '#B8C3C9' : isInnerAssembly ? '#AEBCC3' : '#D0D5D8');
    metalness = isOuterShell ? 0.78 : 0.5;
    roughness = isOuterShell ? 0.22 : 0.28;
    clearcoat = isOuterShell ? 0.55 : 0.32;
  }

  return { color, metalness, roughness, clearcoat };
};

const addMaterialTextures = (material, textureSet) => {
  const list = Array.isArray(material) ? material : [material];
  list.forEach((entry) => {
    if (!entry) return;
    Object.values(entry).forEach((value) => {
      if (value?.isTexture) textureSet.add(value);
    });
  });
};

function VayuvegaModel({ url, xray, onStatus, inspection }) {
  const [pivot, setPivot] = useState(null);

  useEffect(() => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    dracoLoader.preload();
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);
    const geometries = new Set();
    const materials = new Set();
    const textures = new Set();
    let modelPivot = null;
    let request = null;
    let disposed = false;
    let decoderDisposed = false;

    const disposeDecoder = () => {
      if (decoderDisposed) return;
      decoderDisposed = true;
      dracoLoader.dispose();
    };
    const disposeModel = () => {
      modelPivot?.removeFromParent();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      geometries.clear();
      materials.clear();
      textures.clear();
      modelPivot = null;
    };

    setPivot(null);
    onStatus('loading');
    request = gltfLoader.load(url, (gltf) => {
      const model = gltf.scene;
      model.traverse((node) => {
        if (node.geometry) geometries.add(node.geometry);
        if (node.material) {
          const sourceMaterials = Array.isArray(node.material) ? node.material : [node.material];
          sourceMaterials.forEach((material) => materials.add(material));
          addMaterialTextures(node.material, textures);
        }
      });

      try {
        model.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        if (!Number.isFinite(size.y) || size.y <= 0) throw new Error('Vayuvega GLB has no usable vertical bounds.');

        const normalizationScale = (ORIGINAL_ROCKET_HEIGHT / size.y) * VAYUVEGA_SCALE;
        const centered = new THREE.Group();
        model.position.set(-center.x, -center.y, -center.z);
        centered.add(model);
        // Orient horizontally: nosecone points right (+X), fins and motor at tail (-X).
        centered.rotation.z = -Math.PI / 2;

        modelPivot = new THREE.Group();
        modelPivot.name = 'vayuvega-horizontal-scan-pivot';
        modelPivot.scale.setScalar(normalizationScale);
        modelPivot.add(centered);

        let foundOuterShell = false;
        let foundInnerAssembly = false;
        model.traverse((node) => {
          if (!node.isMesh) return;
          node.castShadow = true;
          node.receiveShadow = true;

          const sourceMaterials = Array.isArray(node.material) ? node.material : [node.material];
          const meshName = node.name.toLowerCase();
          const materialNames = sourceMaterials.map((material) => material?.name?.toLowerCase() || '');
          let hasOuterNodeName = meshName.includes('outer_airframe');
          let hasInnerNodeName = meshName.includes('internal_assembly') || meshName.includes('inner_airframe');
          let ancestor = node.parent;
          while (ancestor) {
            const ancestorName = ancestor.name.toLowerCase();
            hasOuterNodeName ||= ancestorName.includes('outer_airframe');
            hasInnerNodeName ||= ancestorName.includes('internal_assembly') || ancestorName.includes('inner_airframe');
            ancestor = ancestor.parent;
          }
          const isOuterShell = hasOuterNodeName || materialNames.some((name) => name === 'carbon_airframe');
          const isInnerAssembly = hasInnerNodeName || materialNames.some((name) => name === 'internal_hardware');
          foundOuterShell ||= isOuterShell;
          foundInnerAssembly ||= isInnerAssembly;
          node.renderOrder = isOuterShell ? 2 : 1;

          const patchedMaterials = sourceMaterials.map((sourceMaterial) => {
            const material = sourceMaterial.clone();
            materials.add(material);
            addMaterialTextures(material, textures);
            const finish = resolveRocketFinish(sourceMaterial, isOuterShell, isInnerAssembly);
            if (isOuterShell) {
              const materialName = sourceMaterial.name.toLowerCase();
              if (materialName.includes('aluminum')) finish.color.set('#61717B');
              else if (materialName.includes('enamel') && materialName.includes('white')) finish.color.set('#78848A');
              else if (materialName.includes('plastic')) finish.color.set('#414B52');
              finish.metalness = Math.max(finish.metalness, 0.76);
              finish.roughness = Math.max(finish.roughness, 0.26);
              finish.clearcoat = Math.min(finish.clearcoat, 0.5);
            }
            material.color.copy(finish.color);
            material.metalness = finish.metalness;
            material.roughness = finish.roughness;
            material.envMapIntensity = isOuterShell ? 1.18 : 1.3;
            if (material.isMeshPhysicalMaterial) {
              material.clearcoat = finish.clearcoat;
              material.clearcoatRoughness = Math.min(finish.roughness, 0.24);
            }
            if (isOuterShell || isInnerAssembly) {
              material.emissiveIntensity = Math.min(material.emissiveIntensity || 0, 0.025);
            }
            const cutaway = inspection?.[isOuterShell ? 'outer' : 'inner'];
            installAerospaceShader(material, isOuterShell ? 0.92 : 0.58, isOuterShell ? xray : null, cutaway);
            if (isOuterShell) {
              material.transparent = true;
              material.depthWrite = false;
            } else if (isInnerAssembly && !material.transparent) {
              material.depthWrite = true;
            }
            material.needsUpdate = true;
            return material;
          });
          node.material = Array.isArray(node.material) ? patchedMaterials : patchedMaterials[0];
        });

        if (!foundOuterShell || !foundInnerAssembly) {
          throw new Error(`Vayuvega GLB is missing expected airframe layers (outer: ${foundOuterShell}, inner: ${foundInnerAssembly}).`);
        }
        if (disposed) {
          disposeModel();
          disposeDecoder();
          return;
        }
        if (inspection) {
          modelPivot.updateMatrixWorld(true);
          inspection.prepare(modelPivot, (object) => new THREE.Box3().setFromObject(object));
        }
        setPivot(modelPivot);
        onStatus('ready');
      } catch (error) {
        disposeModel();
        if (!disposed) {
          console.error('[CurrentProjectCanvas] Could not prepare Vayuvega GLB.', error);
          onStatus('error');
        }
      }
    }, undefined, () => {
      if (!disposed) onStatus('error');
    });

    return () => {
      disposed = true;
      request?.abort();
      disposeModel();
      disposeDecoder();
    };
  }, [url, xray, onStatus, inspection]);

  return pivot ? <primitive object={pivot} dispose={null} /> : null;
}

function RocketSculpture({ motionRef, xray, modelUrl, onModelStatus, inspection }) {
  const bodyRef = useRef(null);
  const { camera } = useThree();
  const scratchTarget = useMemo(() => new THREE.Vector3(), []);
  const cameraGoal = useMemo(() => new THREE.Vector3(), []);
  const targetGoal = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ size }, delta) => {
    if (inspection) {
      inspection.frame(camera, size, delta);
      return;
    }
    const motion = motionRef.current;
    const focused = typeof motion.focus === 'number' && !motion.reducedMotion;
    const aspect = Math.max(camera.aspect, 0.4);
    const overviewZ = getOverviewDistance(aspect);
    const detailZ = overviewZ * 0.62;
    const detailHalfWidth = detailZ * CAMERA_HALF_TAN * aspect;
    const panReach = Math.max(0, ROCKET_SPAN_X * 0.5 - detailHalfWidth * 0.7);
    const cameraX = focused ? THREE.MathUtils.lerp(panReach, -panReach, motion.focus) : 0;
    const travelZ = focused
      ? Math.min(overviewZ, detailZ + Math.abs(camera.position.x - cameraX) * 0.28)
      : overviewZ;
    const parallaxY = motion.pointerActive && !motion.reducedMotion ? -motion.ny * 0.09 : 0;
    const parallaxX = motion.pointerActive && !motion.reducedMotion ? motion.nx * 0.09 : 0;
    cameraGoal.set(cameraX + parallaxX, -0.32 + parallaxY, travelZ);
    targetGoal.set(cameraX, -0.32, 0);

    const damping = 1 - Math.exp(-5.2 * Math.max(0.001, delta));
    camera.position.lerp(cameraGoal, damping);
    scratchTarget.lerp(targetGoal, damping);
    camera.lookAt(scratchTarget);

    if (bodyRef.current) {
      const roll = focused ? 0.12 + (motion.focus - 0.5) * 0.2 : 0.12;
      bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, roll, damping);
      bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, motion.pointerActive ? motion.nx * 0.035 : 0, damping);
    }
  });

  return (
    <group ref={bodyRef}>
      <VayuvegaModel url={modelUrl} xray={xray} onStatus={onModelStatus} inspection={inspection} />
    </group>
  );
}

function StageScene({ motionRef, modelUrl, onModelStatus, inspection }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const environment = new RoomEnvironment();
    createSoftbox(environment, '#9EC5FF', [-8, 5, 5], 2.1, 7.2);
    createSoftbox(environment, '#E06D2B', [7, 2, 5], 1.8, 6.4);
    createSoftbox(environment, '#8299B4', [-2, -3, -8], 4.2, 2.4);
    createSoftbox(environment, '#F4F6FA', [1, 9, -1], 5.2, 1.6);
    // Rotate the entire revamp rig, including each panel's orientation, with the model.
    environment.rotation.z = -Math.PI / 2;
    environment.updateMatrixWorld(true);

    const generator = new THREE.PMREMGenerator(gl);
    const reflectionTarget = generator.fromScene(environment, 0.04);
    const previousEnvironment = scene.environment;
    const previousIntensity = scene.environmentIntensity;
    scene.environment = reflectionTarget.texture;
    scene.environmentIntensity = 0.68;
    environment.dispose();
    generator.dispose();

    return () => {
      scene.environment = previousEnvironment;
      scene.environmentIntensity = previousIntensity;
      reflectionTarget.dispose();
    };
  }, [gl, scene]);

  const xray = useMemo(() => {
    if (inspection) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.NoColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    return {
      texture,
      resolution: new THREE.Vector2(1, 1),
      time: { value: 0 }
    };
  }, [inspection]);

  useFrame((state) => {
    if (xray) xray.time.value = state.clock.elapsedTime;
  });
  useEffect(() => () => xray?.texture.dispose(), [xray]);

  return (
    <>
      <ambientLight intensity={0.18} color="#9BA9C0" />
      <directionalLight position={[5.5, 4.5, 5]} intensity={1.8} color="#E8C5A7" />
      <directionalLight position={[1.8, -4.5, -4]} intensity={2.5} color="#9EC5FF" />
      <pointLight position={[-2.1, -2.8, 3.8]} intensity={5.5} distance={8} color="#E06D2B" />
      {xray && <XRayBrushMask motionRef={motionRef} xray={xray} />}
      {!inspection && <DustField motionRef={motionRef} />}
      <RocketSculpture motionRef={motionRef} xray={xray} modelUrl={modelUrl} onModelStatus={onModelStatus} inspection={inspection} />
    </>
  );
}

const DESKTOP_MODEL_URL = '/models/Vayuvega.glb';
const MOBILE_MODEL_URL = '/models/Vayuvega-mobile.glb';

const CurrentProjectCanvas = ({ motionRef, active = true, onCreated, onReady, inspection }) => {
  const containerRef = useRef(null);
  const [modelUrl, setModelUrl] = useState(() => (
    typeof window !== 'undefined' && window.innerWidth < (inspection ? 768 : 761) ? MOBILE_MODEL_URL : DESKTOP_MODEL_URL
  ));
  const [modelState, setModelState] = useState({ url: modelUrl, status: 'loading' });

  useEffect(() => {
    const updateModelProfile = () => {
      setModelUrl(window.innerWidth < (inspection ? 768 : 761) ? MOBILE_MODEL_URL : DESKTOP_MODEL_URL);
    };
    window.addEventListener('resize', updateModelProfile, { passive: true });
    return () => window.removeEventListener('resize', updateModelProfile);
  }, [inspection]);

  const onModelStatus = useCallback((status) => {
    setModelState({ url: modelUrl, status });
    onReady?.(status);
  }, [modelUrl, onReady]);

  const modelReady = modelState.url === modelUrl && modelState.status === 'ready';

  const handlePointerMove = (event) => {
    const el = containerRef.current;
    if (!el || !motionRef?.current) return;
    if (event.pointerType === 'touch') {
      motionRef.current.pointerActive = false;
      return;
    }
    const rect = el.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    motionRef.current.localX = localX;
    motionRef.current.localY = localY;
    motionRef.current.nx = Math.max(-1, Math.min(1, (localX / Math.max(rect.width, 1) - 0.5) * 2));
    motionRef.current.ny = Math.max(-1, Math.min(1, (localY / Math.max(rect.height, 1) - 0.5) * 2));
    motionRef.current.pointerActive = !motionRef.current.reducedMotion;
  };

  return (
    <div
      ref={containerRef}
      className="cad-canvas-wrap"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        if (motionRef?.current) motionRef.current.pointerActive = false;
      }}
    >
      <Canvas
        dpr={[1, typeof window !== 'undefined' && window.innerWidth < (inspection ? 768 : 761) ? 1 : 1.25]}
        camera={{ position: [0, 0, CAMERA_DISTANCE], fov: CAMERA_FOV, near: 0.1, far: 80 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: Boolean(inspection), preserveDrawingBuffer: false }}
        frameloop={active ? 'always' : 'never'}
        onCreated={({ camera }) => {
          camera.position.set(0, -0.32, getOverviewDistance(camera.aspect));
          camera.lookAt(0, -0.32, 0);
          onCreated?.();
        }}
        fallback={null}
        style={{ width: '100%', height: '100%', display: 'block', opacity: modelReady ? 1 : 0, transition: 'opacity 420ms ease' }}
        aria-hidden="true"
      >
        <StageScene motionRef={motionRef} modelUrl={modelUrl} onModelStatus={onModelStatus} inspection={inspection} />
      </Canvas>
    </div>
  );
};

export default CurrentProjectCanvas;
