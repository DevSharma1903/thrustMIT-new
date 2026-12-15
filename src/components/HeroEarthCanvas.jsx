import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { AdditiveBlending, BackSide, LinearFilter, RepeatWrapping, SRGBColorSpace, TextureLoader } from 'three';
import { Suspense, useRef } from 'react';

const earthVertexShader = `
  varying vec3 vViewNormal;
  varying vec3 vViewDirection;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewNormal = normalize(normalMatrix * normal);
    vViewDirection = normalize(-viewPosition.xyz);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const earthFragmentShader = `
  precision highp float;
  uniform float u_time;
  uniform sampler2D u_dayWest;
  uniform sampler2D u_dayEast;
  uniform sampler2D u_nightMap;
  uniform sampler2D u_cloudMap;
  varying vec3 vViewNormal;
  varying vec3 vViewDirection;
  varying vec2 vUv;

  void main() {
    vec3 normal = normalize(vViewNormal);
    vec3 viewDirection = normalize(vViewDirection);
    vec3 sunDirection = normalize(vec3(-0.68, 0.15, 0.19));
    float sunFacing = dot(normal, sunDirection);
    float daylight = smoothstep(-0.16, 0.20, sunFacing);
    float night = 1.0 - smoothstep(-0.10, 0.12, sunFacing);

    vec3 surfaceMap;
    if (vUv.x < 0.5) surfaceMap = texture2D(u_dayWest, vec2(vUv.x * 2.0, vUv.y)).rgb;
    else surfaceMap = texture2D(u_dayEast, vec2((vUv.x - 0.5) * 2.0, vUv.y)).rgb;

    float diffuse = max(sunFacing, 0.0);
    vec3 color = mix(surfaceMap * 0.025, surfaceMap * (0.38 + diffuse * 1.62), daylight);

    vec3 nightMap = texture2D(u_nightMap, vUv).rgb;
    vec3 cityEmission = max(nightMap - vec3(0.055, 0.055, 0.11), vec3(0.0));
    color += cityEmission * vec3(1.55, 1.25, 0.73) * night * 1.45;

    float cloudDensity = texture2D(u_cloudMap, vec2(vUv.x + u_time * 0.00011, vUv.y)).r;
    float clouds = smoothstep(0.12, 0.58, cloudDensity);
    vec3 cloudColor = vec3(0.75, 0.84, 0.93) * (0.18 + diffuse * 0.98);
    color = mix(color, cloudColor, clouds * (0.12 + daylight * 0.55));

    float ocean = 1.0 - smoothstep(0.08, 0.20, surfaceMap.r + surfaceMap.g - surfaceMap.b * 0.45);
    float specular = pow(max(dot(reflect(-sunDirection, normal), viewDirection), 0.0), 42.0);
    color += vec3(0.40, 0.57, 0.74) * specular * ocean * daylight * 0.3;
    float edge = pow(1.0 - max(dot(normal, viewDirection), 0.0), 2.6);
    color += vec3(0.04, 0.16, 0.34) * edge * (0.18 + daylight * 0.82);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertexShader = `
  varying vec3 vViewNormal;
  varying vec3 vViewDirection;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewNormal = normalize(normalMatrix * normal);
    vViewDirection = normalize(-viewPosition.xyz);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const atmosphereFragmentShader = `
  precision mediump float;
  varying vec3 vViewNormal;
  varying vec3 vViewDirection;

  void main() {
    vec3 normal = normalize(vViewNormal);
    float facing = max(dot(normal, normalize(vViewDirection)), 0.0);
    float rim = pow(1.0 - facing, 2.9);
    float lit = smoothstep(-0.18, 0.38, dot(normal, normalize(vec3(-0.68, 0.15, 0.19))));
    vec3 scattering = mix(vec3(0.04, 0.18, 0.48), vec3(0.29, 0.57, 0.96), lit);
    gl_FragColor = vec4(scattering, rim * (0.13 + lit * 0.19));
  }
`;

const Earth = ({ dayWestSrc, dayEastSrc, nightMapSrc, cloudMapSrc, onReady }) => {
  const globeRef = useRef(null);
  const materialRef = useRef(null);
  const reportedReady = useRef(false);
  const [dayWest, dayEast, nightMap, cloudMap] = useLoader(TextureLoader, [dayWestSrc, dayEastSrc, nightMapSrc, cloudMapSrc]);
  const { gl } = useThree();
  [dayWest, dayEast, nightMap, cloudMap].forEach((texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
  });
  [dayWest, dayEast].forEach((texture) => {
    texture.generateMipmaps = false;
    texture.minFilter = LinearFilter;
  });
  cloudMap.wrapS = RepeatWrapping;

  useFrame((_, delta) => {
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.019;
    if (materialRef.current) materialRef.current.uniforms.u_time.value += delta;
  });

  return (
    <>
      <mesh
        ref={globeRef}
        rotation={[0, -1.8, 0]}
        onAfterRender={() => {
          if (reportedReady.current) return;
          reportedReady.current = true;
          onReady?.();
        }}
      >
        <sphereGeometry args={[1.18, 160, 128]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={earthVertexShader}
          fragmentShader={earthFragmentShader}
          uniforms={{
            u_time: { value: 0 },
            u_dayWest: { value: dayWest },
            u_dayEast: { value: dayEast },
            u_nightMap: { value: nightMap },
            u_cloudMap: { value: cloudMap }
          }}
        />
      </mesh>
      <mesh scale={1.016}>
        <sphereGeometry args={[1.18, 64, 48]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          side={BackSide}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
    </>
  );
};

const HeroEarthCanvas = ({ dayWestSrc, dayEastSrc, nightMapSrc, cloudMapSrc, onReady }) => (
  <Canvas
    aria-hidden="true"
    dpr={[1, typeof window !== 'undefined' && window.innerWidth <= 760 ? 1 : 1.25]}
    camera={{ position: [0, 0, 3.35], fov: 42, near: 0.1, far: 20 }}
    frameloop="always"
    gl={{ alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: false }}
    onCreated={({ gl }) => {
      gl.setClearColor('#07080B', 0);
    }}
  >
    <Suspense fallback={null}>
      <Earth dayWestSrc={dayWestSrc} dayEastSrc={dayEastSrc} nightMapSrc={nightMapSrc} cloudMapSrc={cloudMapSrc} onReady={onReady} />
    </Suspense>
  </Canvas>
);

export default HeroEarthCanvas;
