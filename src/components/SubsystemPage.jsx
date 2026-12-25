import gsap from 'gsap';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { vayuvegaStudyPoster } from '../data/media.js';
import { SUBSYSTEMS, SUBSYSTEM_HIGHLIGHT_RADIUS } from '../data/subsystems.js';
import PageHeader from './PageHeader.jsx';
import StageErrorBoundary from './StageErrorBoundary.jsx';
import './subsystem-page.css';

const Stage = lazy(() => import('./CurrentProjectCanvas.jsx'));
const travelEase = gsap.parseEase('sine.inOut');
const clamp = gsap.utils.clamp;
const dwell = 0.46;
const readingHold = 0.37;
const readingFade = 0.05;
const studyCaption = 'Vayuvega \u00b7 Archived CAD study';

// Clip normalized airframe layers along their spine before standing the model upright.
// The shader follows the same span along the vertical axis.
function getHighlightBounds(mesh, layerBounds, point, getBounds) {
  const low = point.x - SUBSYSTEM_HIGHLIGHT_RADIUS;
  const high = point.x + SUBSYSTEM_HIGHLIGHT_RADIUS;
  const planes = [low, high];
  const bounds = layerBounds.clone().makeEmpty();
  const triangle = [point.clone(), point.clone(), point.clone()];
  const intersection = point.clone();

  mesh.traverse((part) => {
    if (!part.isMesh) return;
    const partBounds = getBounds(part);
    if (partBounds.max.x < low || partBounds.min.x > high) return;
    if (partBounds.min.x >= low && partBounds.max.x <= high) {
      bounds.union(partBounds);
      return;
    }

    const positions = part.geometry.getAttribute('position');
    const indices = part.geometry.getIndex();
    const count = indices?.count ?? positions.count;
    for (let i = 0; i + 2 < count; i += 3) {
      for (let j = 0; j < 3; j++) {
        const vertex = indices ? indices.getX(i + j) : i + j;
        const world = triangle[j].fromBufferAttribute(positions, vertex).applyMatrix4(part.matrixWorld);
        if (world.x >= low && world.x <= high) bounds.expandByPoint(world);
      }
      for (let j = 0; j < 3; j++) {
        const a = triangle[j];
        const b = triangle[(j + 1) % 3];
        for (const plane of planes) {
          if ((a.x < plane && b.x > plane) || (b.x < plane && a.x > plane)) {
            bounds.expandByPoint(intersection.copy(a).lerp(b, (plane - a.x) / (b.x - a.x)));
          }
        }
      }
    }
  });
  return bounds;
}

function getDetailDistance(station, tanX, tanY, mobile) {
  const diameter = Math.hypot(station.size.y, station.size.z);
  return Math.max(
    station.camera.z,
    diameter / ((mobile ? 1.44 : 0.54) * tanX) + diameter / 2,
    station.size.x / ((mobile ? 0.70 : 0.93) * tanY) + diameter / 2
  );
}

function createInspection(stations, pageRef, stageRef, labelsRef, leadersRef) {
  const inner = { value: { x: 0, y: 0, z: 1 } };
  const outer = { value: { x: 0, y: 0, z: 0.22 } };
  const layers = new Map([['Inner_Airframe', inner], ['Outer_Airframe', outer]]);
  const prepared = [];
  let target, cameraGoal, targetGoal, nextTarget, projected, overviewCenter, overviewSize;
  let noseY, tailY;
  let airframe, activeCamera, activeStop;
  let motionProgress = 0;
  let initialized = false;
  let reveal = 0;

  function prepare(model, getBounds) {
    airframe = model;
    prepared.length = 0;
    const fullBounds = getBounds(model);
    noseY = fullBounds.max.x;
    tailY = fullBounds.min.x;
    overviewCenter = fullBounds.getCenter(model.position.clone());
    overviewSize = fullBounds.getSize(model.position.clone());
    for (const station of stations) {
      const bounds = fullBounds.clone().makeEmpty();
      const anchors = station.meshNames.map((name) => {
        const mesh = model.getObjectByName(name);
        if (!mesh) throw new Error(`Missing Vayuvega mesh: ${name}`);
        const layerBounds = getBounds(mesh);
        const center = layerBounds.getCenter(model.position.clone());
        const point = model.position.clone().fromArray(station.anchorOffset).add(center);
        const highlight = getHighlightBounds(mesh, layerBounds, point, getBounds);
        if (!highlight.isEmpty()) bounds.union(highlight);
        return { center, point, layer: layers.get(name) };
      });
      prepared.push({
        anchors,
        center: bounds.isEmpty() ? overviewCenter : bounds.getCenter(model.position.clone()),
        size: bounds.getSize(model.position.clone()),
        camera: model.position.clone().fromArray(station.camOffset),
        target: model.position.clone().fromArray(station.lookAtOffset)
      });
    }
    target = model.position.clone();
    cameraGoal = target.clone();
    targetGoal = target.clone();
    nextTarget = target.clone();
    projected = target.clone();
    initialized = false;
  }

  function setShotTarget(out, index, distance, tanX, tanY, mobile, descent) {
    const station = prepared[index];
    const follow = mobile ? 0.80 : 0.72;
    const halfHeight = tanY * distance;
    const frameEnd = stations[index].frameEnd;
    let centerY = overviewCenter.x + (station.center.x - overviewCenter.x) * follow;
    if (frameEnd === 'nose') centerY = noseY - halfHeight * (mobile ? 0.52 : 0.62);
    if (frameEnd === 'tail') centerY = tailY + halfHeight * (mobile ? 0.19 : 0.43);
    out.set(station.camera.x, centerY + airframe.position.y + station.camera.y, 0).add(station.target);
    out.y += descent * halfHeight;
    if (!station.anchors.length) return;

    if (!mobile) out.x += (stations[index].textSide === 'left' ? -0.14 : 0.14) * tanX * distance;
    if (!frameEnd) out.y -= (mobile ? 0.29 : 0.10) * halfHeight;
  }

  function frame(camera, { width, height }, delta) {
    if (!prepared.length || !pageRef.current || !stageRef.current || !width || !height) return;
    const rect = pageRef.current.getBoundingClientRect();
    const progress = clamp(0, 1, -rect.top / Math.max(1, rect.height - height));
    const stop = progress * (stations.length - 1 + 2 * readingHold) - readingHold;
    const index = clamp(0, stations.length - 1, Math.round(stop));
    const station = prepared[index];
    const mobile = width < 768;
    const step = Math.min(delta, 0.05);
    const damping = initialized ? 1 - Math.exp(-step * 12) : 1;
    const spinBlend = initialized ? 1 - Math.exp(-step * 5) : 1;
    motionProgress += (progress - motionProgress) * spinBlend;
    // The shared loader lays the spine along X. Rotate around it, then stand it on Y.
    airframe.rotation.set(motionProgress * Math.PI * 2, 0, Math.PI / 2, 'ZXY');
    airframe.position.y = -motionProgress * overviewSize.x * 0.14;
    const descent = (motionProgress - 0.5) * 0.12;
    const distanceFromStop = Math.abs(stop - index);
    const focus = travelEase(1 - clamp(0, 1, (distanceFromStop - readingHold) / (dwell - readingHold)));
    const tanY = Math.tan(camera.fov * Math.PI / 360);
    const tanX = tanY * camera.aspect;
    const first = clamp(0, stations.length - 1, Math.floor(stop));
    const next = Math.min(first + 1, stations.length - 1);
    const travel = travelEase(clamp(0, 1, (stop - first - readingHold) / (1 - 2 * readingHold)));
    const fallbackZ = Math.max(...prepared.map((entry) => getDetailDistance(entry, tanX, tanY, mobile)));
    const fromZ = prepared[first].anchors.length ? getDetailDistance(prepared[first], tanX, tanY, mobile) : fallbackZ;
    const toZ = prepared[next].anchors.length ? getDetailDistance(prepared[next], tanX, tanY, mobile) : fallbackZ;
    const travelZ = (fromZ + (toZ - fromZ) * travel) * (1 + Math.sin(Math.PI * travel) * 0.06);
    const far = Math.max(80, fallbackZ * 2);
    if (camera.far !== far) {
      camera.far = far;
      camera.updateProjectionMatrix();
    }

    // Pan between the two shot centers along one path at a constant viewing angle.
    setShotTarget(targetGoal, first, fromZ, tanX, tanY, mobile, descent);
    setShotTarget(nextTarget, next, toZ, tanX, tanY, mobile, descent);
    targetGoal.lerp(nextTarget, travel);
    cameraGoal.copy(targetGoal);
    cameraGoal.y += travelZ * 0.045;
    cameraGoal.z += travelZ;

    const gap = Math.max(camera.position.distanceTo(cameraGoal), target.distanceTo(targetGoal));
    const cameraBlend = initialized && gap > 0 ? Math.min(1 - Math.exp(-step * 5.5), 12 * step / gap) : 1;
    camera.position.lerp(cameraGoal, cameraBlend);
    target.lerp(targetGoal, cameraBlend);
    camera.lookAt(target);
    camera.updateMatrixWorld();

    if (activeStop !== index) reveal = 0;
    activeCamera = camera;
    activeStop = index;
    const dwellOpacity = 1 - clamp(0, 1, (distanceFromStop - readingHold) / readingFade);
    reveal += (dwellOpacity - reveal) * damping;
    initialized = true;
    // Let the camera clear the copy before revealing the callout.
    const settled = 1 - clamp(0, 1, (camera.position.distanceTo(cameraGoal) - 0.25) / 1.2);
    const opacity = Math.min(dwellOpacity, reveal) * settled;
    const clipTop = Math.max(0, rect.top);
    const clipBottom = Math.min(height, rect.bottom);
    if (mobile) {
      stageRef.current.style.setProperty('--airframe-edge-opacity', 1 - (station.anchors.length ? focus : 0));
    }
    stageRef.current.style.clipPath = `inset(${clipTop}px 0 ${height - clipBottom}px 0)`;

    for (const layer of layers.values()) {
      const anchor = station.anchors.find((entry) => entry.layer === layer);
      if (anchor) layer.value.x = anchor.point.x + airframe.position.y;
      layer.value.y += ((anchor ? dwellOpacity : 0) - layer.value.y) * damping;
    }

    const left = stations[index].textSide === 'left';
    const gutter = mobile ? 24 : Math.max(36, width * 0.07);
    for (const [i, label] of labelsRef.current.entries()) {
      if (!label) continue;
      label.style.opacity = i === index ? opacity : 0;
      if (i !== index || opacity < 0.005) {
        leadersRef.current[i].forEach((leader) => leader?.setAttribute('visibility', 'hidden'));
        continue;
      }

      const copyX = mobile || left ? gutter : width * 0.68;
      const heading = label.firstElementChild;
      const titleHalfHeight = heading.offsetHeight / 2;
      const titleRight = copyX + heading.offsetWidth;
      const anchorY = (1 - projected.set(0, station.center.x + airframe.position.y, 0).project(camera).y)
        * height / 2;
      const copyY = mobile
        ? height - label.offsetHeight - Math.max(24, height * 0.055)
        : clamp(height * 0.31, height * 0.69, anchorY + Math.max(55, height * 0.09) - titleHalfHeight);
      const textY = copyY + (1 - opacity) * 8;
      if (mobile) stageRef.current.style.setProperty('--airframe-copy-edge', `${Math.max(0, copyY - 12)}px`);
      label.style.transform = `translate3d(${copyX}px, ${textY}px, 0)`;

      station.anchors.forEach(({ point }, j) => {
        const leader = leadersRef.current[i][j];
        if (!leader) return;
        projected.copy(point).applyQuaternion(airframe.quaternion).add(airframe.position).project(camera);
        const startX = (1 + projected.x) * width / 2;
        const startY = (1 - projected.y) * height / 2;
        const visible = Math.abs(projected.z) <= 1 && startX > 0 && startX < width
          && startY > clipTop && startY < clipBottom;
        leader.setAttribute('visibility', visible ? 'visible' : 'hidden');
        if (!visible) return;

        const [line, dot] = leader.children;
        const endX = mobile ? clamp(copyX, titleRight, startX) : left ? titleRight + 8 : copyX - 8;
        const endY = mobile ? textY - 8 : textY + titleHalfHeight;
        const elbowX = mobile ? startX : startX + Math.sign(endX - startX) * Math.abs(endY - startY);
        line.setAttribute('points', `${startX},${startY} ${elbowX},${endY} ${endX},${endY}`);
        dot.setAttribute('cx', startX);
        dot.setAttribute('cy', startY);
        leader.setAttribute('opacity', opacity);
      });
    }
  }

  function logFraming() {
    if (!activeCamera) return;
    const station = stations[activeStop];
    const anchors = prepared[activeStop].anchors;
    if (!anchors.length) return;
    anchors.forEach(({ center }, index) => {
      projected.copy(center).applyQuaternion(airframe.quaternion).add(airframe.position);
      console.info('[Subsystem framing]', station.id, station.meshNames[index], {
        camera: activeCamera.position.clone().sub(projected).toArray(),
        target: target.clone().sub(projected).toArray()
      });
    });
  }

  return { inner, outer, prepare, frame, logFraming };
}

/** @param {{ station: (typeof SUBSYSTEMS)[number] }} props */
function StationCopy({ station }) {
  return (
    <>
      <h2>{station.title}</h2>
      <p>{station.summary}</p>
      <ul>{station.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul>
    </>
  );
}

/** @param {{ subsystemId: string }} props */
function SubsystemDossier({ subsystemId }) {
  const pageRef = useRef(null);
  const stageRef = useRef(null);
  const labelsRef = useRef([]);
  const leadersRef = useRef([]);
  const [eligible, setEligible] = useState(false);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState('idle');
  const stations = useMemo(() => {
    const start = SUBSYSTEMS.findIndex(({ id }) => id === subsystemId);
    return [...SUBSYSTEMS.slice(start), ...SUBSYSTEMS.slice(0, start)];
  }, [subsystemId]);
  const inspection = useMemo(() => {
    leadersRef.current = stations.map(() => []);
    return createInspection(stations, pageRef, stageRef, labelsRef, leadersRef);
  }, [stations]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateProfile = () => {
      const canRender = !preference.matches && !navigator.connection?.saveData
        && (navigator.hardwareConcurrency ?? 4) > 2 && (navigator.deviceMemory ?? 4) > 2
        && 'WebGL2RenderingContext' in window;
      setEligible(canRender);
      if (!canRender) setStatus('idle');
    };
    // Let the poster paint before requesting the Three.js chunk.
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => { secondFrame = requestAnimationFrame(updateProfile); });
    preference.addEventListener('change', updateProfile);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(pageRef.current);
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      preference.removeEventListener('change', updateProfile);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const onKey = (event) => {
      if (event.code === 'KeyP' && !event.repeat && visible && status === 'ready'
          && !event.target.closest?.('input, textarea, select, [contenteditable]')) inspection.logFraming();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspection, visible, status]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onContextLost = () => setStatus('error');
    stage.addEventListener('webglcontextlost', onContextLost, true);
    return () => stage.removeEventListener('webglcontextlost', onContextLost, true);
  }, [eligible, visible, status]);

  const ready = eligible && status === 'ready';
  return (
    <section ref={pageRef} className={`subsystem-dossier${ready ? ' is-live' : ''}`} aria-label="Subsystems">
      <div className="subsystem-dossier-static">
        <img src={vayuvegaStudyPoster.src} alt="Archived Vayuvega airframe CAD study." />
        <p>{studyCaption}</p>
      </div>
      {stations.map((station) => (
        <article key={station.id} className="subsystem-dossier-stop">
          <div className="subsystem-dossier-copy">
            <StationCopy station={station} />
          </div>
        </article>
      ))}

      {eligible && (visible || status !== 'idle') && status !== 'error' && (
        <div
          ref={stageRef}
          className="subsystem-dossier-stage"
          aria-hidden="true"
        >
          <StageErrorBoundary onError={() => setStatus('error')}>
            <Suspense fallback={null}>
              <Stage active={visible} inspection={inspection} onReady={setStatus} />
            </Suspense>
          </StageErrorBoundary>
          <svg className="subsystem-dossier-leaders pointer-events-none" width="100%" height="100%">
            {stations.map((station, i) => station.meshNames.map((name, j) => (
              <g key={`${station.id}-${name}`} visibility="hidden" ref={(node) => { leadersRef.current[i][j] = node; }}>
                <polyline fill="none" strokeWidth="1" />
                <circle r="2.5" />
              </g>
            )))}
          </svg>
          <div className="subsystem-dossier-caption">{studyCaption}</div>
          {stations.map((station, i) => (
            <div
              className="subsystem-dossier-copy subsystem-dossier-label"
              key={station.id}
              ref={(node) => { labelsRef.current[i] = node; }}
            >
              <StationCopy station={station} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** @param {{ subsystemId: string }} props */
export default function SubsystemPage({ subsystemId }) {
  return (
    <>
      <PageHeader title="Subsystems" description="Explore the engineering disciplines behind each flight." />
      <SubsystemDossier key={subsystemId} subsystemId={subsystemId} />
    </>
  );
}
