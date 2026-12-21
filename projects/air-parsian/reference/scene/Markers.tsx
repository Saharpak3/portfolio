/**
 * CITY MARKERS — glowing pins with pulse rings.
 * Four instanced meshes (rings, stems, heads, invisible hit targets) = four
 * draw calls for any number of cities. Hover / selection state is pushed to
 * instance attributes only when it changes, never per frame. Pins are
 * zoom-compensated (`rig.zoomK`) so they hold a steady size on screen.
 */
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import {
  AdditiveBlending,
  Color,
  type InstancedBufferAttribute,
  type InstancedMesh,
  Object3D,
  ShaderMaterial,
  Vector3,
} from 'three';
import { GLOBE } from '../config/tunables';
import { CITIES } from '../data/cities';
import { useT } from '../i18n';
import { smoothstep } from '../lib/geo';
import { scrollToSection } from '../lib/scroll';
import { tick } from '../lib/sound';
import { useAppStore } from '../store/useAppStore';
import { latLonToVec3 } from './geo3d';
import { getPalette } from './palette';
import { rig } from './rig';

const R = GLOBE.radius;
const N = CITIES.length;
/** Pin height above the surface (at network zoom). */
const PIN_H = 0.05;
/** Pulse-ring quad size in world units (at network zoom). */
const RING_SIZE = 0.13;
const Y_AXIS = new Vector3(0, 1, 0);
const Z_AXIS = new Vector3(0, 0, 1);

const RING_VERT = /* glsl */ `
  attribute float aState;
  attribute float aPhase;
  uniform float uZoom;
  varying vec2 vUv;
  varying float vState;
  varying float vPhase;
  void main() {
    vUv = uv;
    vState = aState;
    vPhase = aPhase;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position * uZoom, 1.0);
  }
`;
const RING_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uActive;
  varying vec2 vUv;
  varying float vState;
  varying float vPhase;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float hov = step(0.5, vState);
    float sel = step(1.5, vState);
    float t = fract(uTime * 0.42 + vPhase);
    float pulse = smoothstep(0.06, 0.0, abs(r - mix(0.16, 0.95, t))) * (1.0 - t) * (1.0 - t);
    float base = smoothstep(0.05, 0.0, abs(r - 0.24));
    float lock = sel * smoothstep(0.045, 0.0, abs(r - 0.52));
    float core = smoothstep(0.14, 0.0, r) * 0.5;
    vec3 col = mix(uColor, uActive, max(sel, hov * 0.7));
    float a = pulse * mix(0.45, 0.9, hov) + base * 0.85 + lock + core;
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`;

export function Markers() {
  const t = useT();
  const hovered = useAppStore((s) => s.hoveredCity);
  const selected = useAppStore((s) => s.selectedCity);
  const canvas = useThree((s) => s.gl.domElement);

  const rings = useRef<InstancedMesh>(null);
  const stems = useRef<InstancedMesh>(null);
  const heads = useRef<InstancedMesh>(null);
  const hits = useRef<InstancedMesh>(null);
  const stateAttr = useRef<InstancedBufferAttribute>(null);
  const labelEls = useRef<(HTMLDivElement | null)[]>([]);

  const data = useMemo(() => {
    const normals = CITIES.map((c) => latLonToVec3(c.lat, c.lon, 1, new Vector3()));
    return {
      normals,
      labelPos: normals.map((n) => n.clone().multiplyScalar(R + PIN_H * 0.6).toArray()),
      phases: new Float32Array(CITIES.map((_, i) => (i * 0.37) % 1)),
      states: new Float32Array(N),
      lastAlpha: new Float32Array(N).fill(-1),
      zoom: 0,
      tmp: new Vector3(),
      tmp2: new Vector3(),
      dummy: new Object3D(),
      white: new Color('#ffffff'),
      active: new Color(getPalette().data),
    };
  }, []);

  const ringMat = useMemo(() => {
    const p = getPalette();
    return new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uZoom: { value: 1 },
        uColor: { value: new Color(p.primaryGlow) },
        uActive: { value: new Color(p.data) },
      },
      vertexShader: RING_VERT,
      fragmentShader: RING_FRAG,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
  }, []);
  useEffect(() => () => ringMat.dispose(), [ringMat]);

  /** Writes stem + head matrices for the given zoom factor (8 instances — trivial). */
  const layoutPins = (zoom: number) => {
    const d = data.dummy;
    data.zoom = zoom;
    CITIES.forEach((c, i) => {
      const n = data.normals[i];
      d.position.copy(n).multiplyScalar(R + (PIN_H * zoom) / 2);
      d.quaternion.setFromUnitVectors(Y_AXIS, n);
      d.scale.setScalar(zoom);
      d.updateMatrix();
      stems.current?.setMatrixAt(i, d.matrix);

      d.position.copy(n).multiplyScalar(R + PIN_H * zoom);
      d.quaternion.identity();
      d.scale.setScalar((c.hub ? 1.3 : 1) * (data.states[i] > 0 ? 1.5 : 1) * zoom);
      d.updateMatrix();
      heads.current?.setMatrixAt(i, d.matrix);
    });
    if (stems.current) stems.current.instanceMatrix.needsUpdate = true;
    if (heads.current) heads.current.instanceMatrix.needsUpdate = true;
  };

  // Static instance transforms (rings, hit targets).
  useLayoutEffect(() => {
    const d = data.dummy;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    CITIES.forEach((c, i) => {
      const n = data.normals[i];
      d.scale.setScalar(c.hub ? 1.25 : 1);
      d.position.copy(n).multiplyScalar(R * 1.003);
      d.quaternion.setFromUnitVectors(Z_AXIS, n);
      d.updateMatrix();
      rings.current?.setMatrixAt(i, d.matrix);

      d.scale.setScalar(coarse ? 1.5 : 1); // bigger touch targets
      d.position.copy(n).multiplyScalar(R + PIN_H * 0.6);
      d.quaternion.identity();
      d.updateMatrix();
      hits.current?.setMatrixAt(i, d.matrix);
    });
    for (const m of [rings.current, hits.current]) {
      if (m) m.instanceMatrix.needsUpdate = true;
    }
  }, [data]);

  // Hover / selection → instance state (head scale + colour, ring state).
  useLayoutEffect(() => {
    CITIES.forEach((c, i) => {
      const state = c.id === selected ? 2 : c.id === hovered ? 1 : 0;
      data.states[i] = state;
      heads.current?.setColorAt(i, state === 2 ? data.active : data.white);
    });
    if (heads.current?.instanceColor) heads.current.instanceColor.needsUpdate = true;
    if (stateAttr.current) {
      stateAttr.current.set(data.states);
      stateAttr.current.needsUpdate = true;
    }
    layoutPins(data.zoom || 1);
    canvas.dataset.hover = hovered ? '1' : '0';
  }, [hovered, selected, data, canvas]);

  useFrame((state) => {
    if (!useAppStore.getState().reducedMotion) ringMat.uniforms.uTime.value = state.clock.elapsedTime;
    ringMat.uniforms.uZoom.value = rig.zoomK;
    if (Math.abs(rig.zoomK - data.zoom) > 0.015) layoutPins(rig.zoomK);

    // Label visibility: facing the camera, zoomed in enough, globe scene active.
    const parent = rings.current?.parent;
    if (!parent) return;
    const zoomAlpha = (1 - smoothstep(4.9, 5.9, rig.dist)) * (rig.cabin > 0.05 ? 0 : 1);
    for (let i = 0; i < N; i++) {
      const el = labelEls.current[i];
      if (!el) continue;
      const n = data.tmp.copy(data.normals[i]).applyQuaternion(parent.quaternion);
      const view = data.tmp2.copy(state.camera.position).addScaledVector(n, -R).normalize();
      const facing = smoothstep(0.15, 0.4, n.dot(view));
      const alpha = facing * (data.states[i] > 0 && rig.cabin < 0.05 ? 1 : zoomAlpha);
      if (Math.abs(alpha - data.lastAlpha[i]) > 0.02) {
        data.lastAlpha[i] = alpha;
        el.style.opacity = alpha.toFixed(2);
      }
    }
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    if (e.instanceId === undefined) return;
    useAppStore.getState().hoverCity(CITIES[e.instanceId].id);
    tick('hover');
  };
  const onOut = () => useAppStore.getState().hoverCity(null);
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 6 || e.instanceId === undefined) return; // it was a drag, not a click
    const st = useAppStore.getState();
    st.selectCity(CITIES[e.instanceId].id);
    tick('select');
    if (st.section === 'hero') scrollToSection('network');
  };

  return (
    <>
      <instancedMesh ref={rings} args={[undefined, undefined, N]} material={ringMat} frustumCulled={false} raycast={() => null}>
        <planeGeometry args={[RING_SIZE, RING_SIZE]}>
          <instancedBufferAttribute ref={stateAttr} attach="attributes-aState" args={[data.states, 1]} />
          <instancedBufferAttribute attach="attributes-aPhase" args={[data.phases, 1]} />
        </planeGeometry>
      </instancedMesh>

      <instancedMesh ref={stems} args={[undefined, undefined, N]} frustumCulled={false} raycast={() => null}>
        <cylinderGeometry args={[0.0016, 0.0016, PIN_H, 5]} />
        <meshBasicMaterial color={getPalette().primaryGlow} transparent opacity={0.9} />
      </instancedMesh>

      <instancedMesh ref={heads} args={[undefined, undefined, N]} frustumCulled={false} raycast={() => null}>
        <sphereGeometry args={[0.0075, 12, 10]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {/* Invisible, generous hit targets. */}
      <instancedMesh
        ref={hits}
        args={[undefined, undefined, N]}
        frustumCulled={false}
        onPointerOver={onOver}
        onPointerOut={onOut}
        onClick={onClick}
      >
        <sphereGeometry args={[0.05, 10, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </instancedMesh>

      {/* DOM labels anchored in 3D. Purely visual — the HUD dock lists every city as a real button. */}
      {CITIES.map((c, i) => (
        <Html key={c.id} position={data.labelPos[i]} zIndexRange={[5, 0]} pointerEvents="none" style={{ pointerEvents: 'none' }}>
          <div
            ref={(el) => {
              labelEls.current[i] = el;
            }}
            className={c.labelLeft ? 'city-label city-label--left' : 'city-label'}
            data-active={c.id === hovered || c.id === selected}
            aria-hidden="true"
          >
            <span className="code">{c.id}</span>
            <span>{t.cities[c.id].name}</span>
          </div>
        </Html>
      ))}
    </>
  );
}
