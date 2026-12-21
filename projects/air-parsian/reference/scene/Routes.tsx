/**
 * ROUTES — great-circle arcs + the aircraft travelling along them.
 *  · Arcs: drei <Line> (screen-space width, crisp at any zoom).
 *  · Selected route: a dashed "flow" overlay whose dash offset animates.
 *  · Aircraft: ONE InstancedMesh; trails: ONE Points cloud. Matrices and
 *    trail positions are written into pre-allocated buffers each frame.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, type ComponentRef } from 'react';
import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  ConeGeometry,
  type InstancedMesh,
  Object3D,
  type PerspectiveCamera,
  ShaderMaterial,
  Vector3,
} from 'three';
import { GLOBE, PERF } from '../config/tunables';
import { CITY } from '../data/cities';
import { AIRBORNE, FLIGHT } from '../data/flights';
import { ROUTES } from '../data/routes';
import { DEG2RAD } from '../lib/geo';
import { createSample, flightPhase, simNow } from '../lib/sim';
import { useAppStore } from '../store/useAppStore';
import { buildArc, sampleArc } from './geo3d';
import { getPalette } from './palette';
import { rig } from './rig';

type Vec3Tuple = [number, number, number];

const TRAIL_VERT = /* glsl */ `
  attribute float aFade;
  uniform float uScale;
  varying float vFade;
  void main() {
    vFade = aFade;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.5, uScale * (0.4 + 0.6 * aFade) / -mv.z);
  }
`;
const TRAIL_FRAG = /* glsl */ `
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.1, d) * vFade * 0.75);
    #include <colorspace_fragment>
  }
`;

function Aircraft({ arcs, trail }: { arcs: Record<string, Float32Array>; trail: number }) {
  const selectedFlight = useAppStore((s) => s.selectedFlight);
  const mesh = useRef<InstancedMesh>(null);
  const count = AIRBORNE.length;

  const s = useMemo(() => {
    const cone = new ConeGeometry(0.0065, 0.03, 5);
    cone.rotateX(Math.PI / 2); // tip → +Z so Object3D.lookAt aims it along the route
    const trailGeo = new BufferGeometry();
    const positions = new Float32Array(count * Math.max(trail, 1) * 3);
    const fades = new Float32Array(count * Math.max(trail, 1));
    for (let i = 0; i < count; i++) for (let k = 0; k < trail; k++) fades[i * trail + k] = 1 - k / trail;
    trailGeo.setAttribute('position', new BufferAttribute(positions, 3));
    trailGeo.setAttribute('aFade', new BufferAttribute(fades, 1));
    const p = getPalette();
    return {
      cone,
      trailGeo,
      positions,
      trailMat: new ShaderMaterial({
        uniforms: { uScale: { value: 1 }, uColor: { value: new Color(p.data) } },
        vertexShader: TRAIL_VERT,
        fragmentShader: TRAIL_FRAG,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
      dummy: new Object3D(),
      a: new Vector3(),
      b: new Vector3(),
      sample: createSample(),
      white: new Color(p.text),
      hot: new Color('#ffffff'),
      warn: new Color(p.warn),
    };
  }, [count, trail]);

  useEffect(
    () => () => {
      s.cone.dispose();
      s.trailGeo.dispose();
      s.trailMat.dispose();
    },
    [s],
  );

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    AIRBORNE.forEach((f, i) =>
      m.setColorAt(i, f.id === selectedFlight ? s.hot : f.status === 'delayed' ? s.warn : s.white),
    );
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [selectedFlight, s]);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = simNow();
    const selected = useAppStore.getState().selectedFlight;
    for (let i = 0; i < count; i++) {
      const f = AIRBORNE[i];
      const arc = arcs[f.routeId];
      const ph = flightPhase(f, t, s.sample);
      const sign = ph.forward ? 1 : -1;
      sampleArc(arc, ph.u - 0.006, s.a);
      sampleArc(arc, ph.u + 0.006, s.b);
      const d = s.dummy;
      sampleArc(arc, ph.u, d.position);
      d.up.copy(d.position).normalize();
      // look along the direction of travel (central difference → never degenerate)
      s.b.sub(s.a).multiplyScalar(sign).add(d.position);
      d.lookAt(s.b);
      d.scale.setScalar((f.id === selected ? 1.7 : 1) * rig.zoomK);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      for (let k = 0; k < trail; k++) {
        sampleArc(arc, ph.u - sign * (k + 1) * 0.011, s.a);
        const o = (i * trail + k) * 3;
        s.positions[o] = s.a.x;
        s.positions[o + 1] = s.a.y;
        s.positions[o + 2] = s.a.z;
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (trail > 0) {
      s.trailGeo.attributes.position.needsUpdate = true;
      const cam = state.camera as PerspectiveCamera;
      s.trailMat.uniforms.uScale.value =
        (0.016 * state.size.height * state.viewport.dpr) / (2 * Math.tan((cam.fov * DEG2RAD) / 2));
    }
  });

  return (
    <>
      <instancedMesh ref={mesh} args={[s.cone, undefined, count]} frustumCulled={false} raycast={() => null}>
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {trail > 0 && <points geometry={s.trailGeo} material={s.trailMat} frustumCulled={false} />}
    </>
  );
}

export function Routes() {
  const selectedCity = useAppStore((s) => s.selectedCity);
  const selectedFlight = useAppStore((s) => s.selectedFlight);
  const lite = useAppStore((s) => s.lite);
  const palette = getPalette();
  const flow = useRef<ComponentRef<typeof Line>>(null);

  const { arcs, points } = useMemo(() => {
    const arcs: Record<string, Float32Array> = {};
    const points: Record<string, Vec3Tuple[]> = {};
    for (const r of ROUTES) {
      const arc = buildArc(CITY[r.from], CITY[r.to], GLOBE.arcSegments, GLOBE.radius, GLOBE.arcLift);
      arcs[r.id] = arc;
      const list: Vec3Tuple[] = [];
      for (let i = 0; i < arc.length; i += 3) list.push([arc[i], arc[i + 1], arc[i + 2]]);
      points[r.id] = list;
    }
    return { arcs, points };
  }, []);

  useEffect(() => {
    useAppStore.getState().advanceLoad(3); // route network synced
  }, []);

  const flightRoute = FLIGHT[selectedFlight]?.routeId;

  useFrame((_, delta) => {
    const mat = flow.current?.material;
    if (mat && !useAppStore.getState().reducedMotion) mat.dashOffset -= delta * 0.07;
  });

  return (
    <>
      {ROUTES.map((r) => {
        const touchesCity = selectedCity !== null && (r.from === selectedCity || r.to === selectedCity);
        const active = selectedCity ? touchesCity : r.id === flightRoute;
        return (
          <Line
            key={r.id}
            points={points[r.id]}
            color={palette.data}
            lineWidth={active ? 1.7 : 1}
            transparent
            opacity={active ? 0.95 : selectedCity ? 0.13 : 0.34}
            depthWrite={false}
            toneMapped={false}
          />
        );
      })}
      {flightRoute && !selectedCity && (
        <Line
          ref={flow}
          key={`flow-${flightRoute}`}
          points={points[flightRoute]}
          color="#ffffff"
          lineWidth={1.2}
          dashed
          dashSize={0.018}
          gapSize={0.034}
          transparent
          opacity={0.7}
          depthWrite={false}
          toneMapped={false}
        />
      )}
      <Aircraft arcs={arcs} trail={lite ? 0 : PERF.trail} />
    </>
  );
}
