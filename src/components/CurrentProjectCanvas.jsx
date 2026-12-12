import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Box3, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');

const Model = ({ modelUrl, active, onReady }) => {
  const gltf = useLoader(GLTFLoader, modelUrl, (loader) => loader.setDRACOLoader(dracoLoader));
  const rotationRef = useRef(null);
  const normalizedScene = useMemo(() => {
    const scene = gltf.scene.clone(true);
    const bounds = new Box3().setFromObject(scene);
    const center = bounds.getCenter(new Vector3());
    const size = bounds.getSize(new Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.2 / maxDimension;

    scene.scale.setScalar(scale);
    scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return scene;
  }, [gltf.scene]);
  const renderedFrames = useRef(0);

  useEffect(() => {
    if (!active) renderedFrames.current = 0;
  }, [active]);

  useFrame((_, delta) => {
    if (active && rotationRef.current) rotationRef.current.rotation.y += delta * 0.035;
    if (!active || renderedFrames.current >= 30) return;
    renderedFrames.current += 1;
    if (renderedFrames.current === 30) onReady();
  });

  return (
    <group ref={rotationRef}>
      <primitive object={normalizedScene} dispose={null} />
    </group>
  );
};

const CameraRig = ({ sectionRef, active }) => {
  const { camera } = useThree();
  const pose = useMemo(() => ({
    cameraStart: new Vector3(3.35, 1.15, 4.5),
    cameraEnd: new Vector3(2.75, 0.52, 3.85),
    lookStart: new Vector3(0, 0.12, 0),
    lookEnd: new Vector3(0, 0.28, 0),
    targetCamera: new Vector3(),
    targetLook: new Vector3(),
    currentLook: new Vector3()
  }), []);

  useFrame((_, delta) => {
    if (!active) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const range = window.innerHeight + rect.height;
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / range));
    const damping = 1 - Math.exp(-2.2 * delta);

    pose.targetCamera.lerpVectors(pose.cameraStart, pose.cameraEnd, progress);
    pose.targetLook.lerpVectors(pose.lookStart, pose.lookEnd, progress);
    camera.position.lerp(pose.targetCamera, damping);
    pose.currentLook.lerp(pose.targetLook, damping);
    camera.lookAt(pose.currentLook);
  });

  return null;
};

const CurrentProjectCanvas = ({ modelUrl, sectionRef, active, onReady }) => (
  <Canvas
    className="current-project-canvas"
    aria-hidden="true"
    frameloop={active ? 'always' : 'never'}
    dpr={[1, 1.25]}
    camera={{ position: [3.35, 1.15, 4.5], fov: 37, near: 0.1, far: 40 }}
    gl={{ alpha: true, antialias: false, powerPreference: 'low-power', preserveDrawingBuffer: false }}
    onCreated={({ gl }) => gl.setClearColor('#07080B', 0)}
  >
    <ambientLight intensity={0.18} />
    <directionalLight color="#FFE6CC" intensity={2.25} position={[3.5, 4.2, 4.5]} />
    <directionalLight color="#9EC5FF" intensity={2.5} position={[-4, 2.4, -3.5]} />
    <directionalLight color="#F3F5F8" intensity={0.55} position={[-1.5, -2.5, 4]} />
    <CameraRig sectionRef={sectionRef} active={active} />
    <Suspense fallback={null}>
      <Model modelUrl={modelUrl} active={active} onReady={onReady} />
    </Suspense>
  </Canvas>
);

export default CurrentProjectCanvas;
