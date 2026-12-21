/**
 * CABIN — a procedurally built, low-poly aircraft cut-away (no glTF, no
 * textures, nothing to download). "Hologram" language: translucent shell +
 * thin structure lines, with solid lit seats so the two classes read clearly.
 *
 * Geometry budget: 1 shell + 1 line set for the fuselage, 1 InstancedMesh
 * for all 94 seats, a handful of small meshes for wings / tail / galley.
 */
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  EdgesGeometry,
  ExtrudeGeometry,
  type Group,
  type InstancedMesh,
  LineBasicMaterial,
  MeshBasicMaterial,
  Object3D,
  Shape,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CABIN_VIEW } from '../config/tunables';
import { CABIN_LAYOUT, HOTSPOTS, type CabinClass } from '../data/cabin';
import { tick } from '../lib/sound';
import { useAppStore } from '../store/useAppStore';
import { getPalette } from './palette';
import { rig } from './rig';

/* ── Fuselage profile ───────────────────────────────────────────────────── */
const RADIUS = 0.6;
const X_NOSE = -3.6;
const X_TAIL = 3.9;
const RINGS = 50;
const SEG = 28;
const FLOOR_Y = -0.2;
/** Half-length of the cut-away window (the cabin). */
const CABIN_HALF = 2.5;

function profile(x: number, out: { r: number; cy: number }) {
  if (x < -2.6) {
    const u = Math.min(1, (-2.6 - x) / 1.0);
    out.r = RADIUS * Math.sqrt(Math.max(0, 1 - u * u));
    out.cy = -0.09 * u * u; // slight nose droop
  } else if (x > 2.6) {
    const u = (x - 2.6) / 1.3;
    out.r = RADIUS * (1 - 0.82 * Math.pow(u, 1.25));
    out.cy = 0.3 * RADIUS * u; // tail sweeps up
  } else {
    out.r = RADIUS;
    out.cy = 0;
  }
}

/** Lofted fuselage: translucent shell + hoop/stringer lines, with the camera-side roof cut open. */
function buildFuselage() {
  const pos: number[] = [];
  const tri: number[] = [];
  const lin: number[] = [];
  const xs: number[] = [];
  const pr = { r: 0, cy: 0 };
  for (let i = 0; i <= RINGS; i++) {
    const x = X_NOSE + ((X_TAIL - X_NOSE) * i) / RINGS;
    xs.push(x);
    profile(x, pr);
    for (let j = 0; j < SEG; j++) {
      const th = (j / SEG) * Math.PI * 2; // θ=0 faces the camera (+Z), θ=90° is the roof
      pos.push(x, pr.cy + pr.r * Math.sin(th), pr.r * Math.cos(th));
    }
  }
  const inCabin = (x: number) => Math.abs(x) < CABIN_HALF;
  const cutSeg = (j: number) => j >= 26 || j < 9; // ≈ −25° … 115°
  const cutVert = (j: number) => j >= 27 || j <= 8;
  const pushLine = (a: number, b: number) =>
    lin.push(pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]);

  for (let i = 0; i <= RINGS; i++) {
    const here = inCabin(xs[i]);
    for (let j = 0; j < SEG; j++) {
      const a = i * SEG + j;
      const b = i * SEG + ((j + 1) % SEG);
      if (i % 2 === 0 && !(here && cutSeg(j))) pushLine(a, b); // hoops
      if (i < RINGS) {
        const c = a + SEG;
        const d = b + SEG;
        const both = here && inCabin(xs[i + 1]);
        if (!(both && cutSeg(j))) tri.push(a, c, b, b, c, d);
        if ((j % 2 === 1 || j === 26) && !(both && cutVert(j))) pushLine(a, c); // stringers
      }
    }
  }
  const shell = new BufferGeometry();
  shell.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  shell.setIndex(tri);
  const lines = new BufferGeometry();
  lines.setAttribute('position', new BufferAttribute(new Float32Array(lin), 3));
  return { shell, lines };
}

/** Flat panel from an outline in (x, span); `vertical` keeps it upright (fin). */
function panel(pts: [number, number][], thickness: number, vertical = false) {
  const shape = new Shape();
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  const g = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  if (vertical) g.translate(0, 0, -thickness / 2);
  else g.rotateX(Math.PI / 2); // outline's second axis becomes Z (span)
  return g;
}

function buildPlatform() {
  const pts: number[] = [];
  const y = -1.15;
  for (const r of [2.3, 3.5, 4.7]) {
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const b = ((i + 1) / 96) * Math.PI * 2;
      pts.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(b) * r, y, Math.sin(b) * r);
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push(Math.cos(a) * 4.7, y, Math.sin(a) * 4.7, Math.cos(a) * 4.95, y, Math.sin(a) * 4.95);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pts), 3));
  return g;
}

interface Seat {
  x: number;
  z: number;
  cls: CabinClass;
}
const SEATS: Seat[] = (['business', 'economy'] as CabinClass[]).flatMap((cls) => {
  const l = CABIN_LAYOUT[cls];
  const list: Seat[] = [];
  for (let r = 0; r < l.rows; r++) for (const z of l.seatsZ) list.push({ x: l.startX + r * l.pitch, z, cls });
  return list;
});

export function Cabin() {
  const group = useRef<Group>(null);
  const seats = useRef<InstancedMesh>(null);
  const section = useAppStore((s) => s.section);
  const cabinClass = useAppStore((s) => s.cabinClass);
  const hotspot = useAppStore((s) => s.hotspot);

  const a = useMemo(() => {
    const p = getPalette();
    const fuselage = buildFuselage();
    // Seat = cushion + back-rest, merged so every seat is a single instance.
    const cushion = new BoxGeometry(0.13, 0.045, 0.115).translate(0, 0.075, 0);
    const back = new BoxGeometry(0.03, 0.2, 0.115).translate(0.065, 0.16, 0);
    const seat = mergeGeometries([cushion, back]) ?? cushion.clone();
    cushion.dispose();
    back.dispose();

    const engine = new CylinderGeometry(0.17, 0.15, 0.62, 12, 1, true).rotateZ(Math.PI / 2);
    const solids: { geo: BufferGeometry; pos: [number, number, number] }[] = [
      { geo: panel([[-0.75, 0.5], [0.75, 3.3], [1.15, 3.3], [0.8, 0.5]], 0.035), pos: [0, -0.28, 0] },
      { geo: panel([[-0.75, -0.5], [0.75, -3.3], [1.15, -3.3], [0.8, -0.5]], 0.035), pos: [0, -0.28, 0] },
      { geo: panel([[3.0, 0.2], [3.62, 1.25], [3.88, 1.25], [3.7, 0.2]], 0.03), pos: [0, 0.24, 0] },
      { geo: panel([[3.0, -0.2], [3.62, -1.25], [3.88, -1.25], [3.7, -0.2]], 0.03), pos: [0, 0.24, 0] },
      { geo: panel([[2.8, 0.5], [3.68, 1.55], [3.98, 1.55], [3.86, 0.42]], 0.03, true), pos: [0, 0, 0] },
      { geo: engine, pos: [-0.12, -0.52, 1.32] },
      { geo: engine, pos: [-0.12, -0.52, -1.32] },
      { geo: new BoxGeometry(0.2, 0.42, 0.5), pos: [-2.38, FLOOR_Y + 0.21, 0] }, // galley
    ];
    const edges = solids.map((s) => new EdgesGeometry(s.geo, 20));

    const base = new Color(p.base);
    return {
      fuselage,
      seat,
      solids,
      edges,
      platform: buildPlatform(),
      fill: new MeshBasicMaterial({ color: p.data, transparent: true, opacity: 0.045, side: DoubleSide, depthWrite: false }),
      line: new LineBasicMaterial({ color: p.data, transparent: true, opacity: 0.3 }),
      faint: new LineBasicMaterial({ color: p.text, transparent: true, opacity: 0.1 }),
      floorColor: base.clone().lerp(new Color(p.text), 0.07),
      seatColors: {
        business: { on: new Color(p.primary), off: new Color(p.primaryDeep).lerp(base, 0.55) },
        economy: { on: new Color(p.data).lerp(base, 0.25), off: new Color(p.dim).lerp(base, 0.72) },
      },
      primary: p.primary,
      data: p.data,
      dummy: new Object3D(),
    };
  }, []);

  useEffect(
    () => () => {
      a.fuselage.shell.dispose();
      a.fuselage.lines.dispose();
      a.seat.dispose();
      a.platform.dispose();
      a.solids.forEach((s) => s.geo.dispose());
      a.edges.forEach((e) => e.dispose());
      a.fill.dispose();
      a.line.dispose();
      a.faint.dispose();
    },
    [a],
  );

  // Seat transforms (once).
  useLayoutEffect(() => {
    const m = seats.current;
    if (!m) return;
    SEATS.forEach((s, i) => {
      const [sx, sy, sz] = CABIN_LAYOUT[s.cls].scale;
      a.dummy.position.set(s.x, FLOOR_Y, s.z);
      a.dummy.scale.set(sx, sy, sz);
      a.dummy.updateMatrix();
      m.setMatrixAt(i, a.dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [a]);

  // Class highlight → per-instance colours (only when the class changes).
  useLayoutEffect(() => {
    const m = seats.current;
    if (!m) return;
    SEATS.forEach((s, i) => m.setColorAt(i, a.seatColors[s.cls][s.cls === cabinClass ? 'on' : 'off']));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [cabinClass, a]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    g.visible = rig.cabin > 0.015; // nothing to draw while the globe owns the frame
    if (g.visible && !useAppStore.getState().reducedMotion) {
      g.position.y = CABIN_VIEW.origin[1] + Math.sin(state.clock.elapsedTime * 0.6) * 0.025;
    }
  });

  const biz = CABIN_LAYOUT.business;
  const eco = CABIN_LAYOUT.economy;
  const bizLen = biz.rows * biz.pitch + 0.1;
  const ecoLen = eco.rows * eco.pitch + 0.1;

  return (
    <group ref={group} position={CABIN_VIEW.origin} visible={false}>
      <ambientLight intensity={1.3} />
      <directionalLight position={[-3, 5, 6]} intensity={2.4} />

      {/* fuselage */}
      <mesh geometry={a.fuselage.shell} material={a.fill} />
      <lineSegments geometry={a.fuselage.lines} material={a.line} />

      {/* wings, tail, engines, galley */}
      {a.solids.map((s, i) => (
        <group key={i} position={s.pos}>
          <mesh geometry={s.geo} material={a.fill} />
          <lineSegments geometry={a.edges[i]} material={a.line} />
        </group>
      ))}

      {/* floor + class zones */}
      <mesh position={[0, FLOOR_Y - 0.012, 0]}>
        <boxGeometry args={[CABIN_HALF * 2 - 0.1, 0.02, 1.1]} />
        <meshStandardMaterial color={a.floorColor} flatShading />
      </mesh>
      <mesh position={[biz.startX + bizLen / 2 - 0.2, FLOOR_Y, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[bizLen, 1.06]} />
        <meshBasicMaterial color={a.primary} transparent opacity={cabinClass === 'business' ? 0.3 : 0.08} depthWrite={false} />
      </mesh>
      <mesh position={[eco.startX + ecoLen / 2 - 0.16, FLOOR_Y, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[ecoLen, 1.06]} />
        <meshBasicMaterial color={a.data} transparent opacity={cabinClass === 'economy' ? 0.2 : 0.05} depthWrite={false} />
      </mesh>
      {/* class divider */}
      <mesh position={[-0.6, FLOOR_Y + 0.27, 0]}>
        <boxGeometry args={[0.02, 0.54, 1.02]} />
        <meshBasicMaterial color={a.primary} transparent opacity={0.22} depthWrite={false} />
      </mesh>

      {/* seats */}
      <instancedMesh ref={seats} args={[a.seat, undefined, SEATS.length]} frustumCulled={false}>
        <meshStandardMaterial flatShading roughness={0.75} metalness={0.05} />
      </instancedMesh>

      {/* staging rings */}
      <lineSegments geometry={a.platform} material={a.faint} />

      {/* Hotspots: pointer shortcut only — the HUD lists the same items as accessible buttons. */}
      {section === 'cabin' &&
        HOTSPOTS.map((h, i) => (
          <Html key={h.id} position={h.pos} center zIndexRange={[6, 0]}>
            <button
              type="button"
              className="hotspot"
              tabIndex={-1}
              aria-hidden="true"
              data-active={hotspot === h.id}
              data-dim={h.cls !== cabinClass}
              onClick={() => {
                const st = useAppStore.getState();
                if (st.cabinClass !== h.cls) st.setCabinClass(h.cls);
                st.setHotspot(st.hotspot === h.id ? null : h.id);
                tick('select');
              }}
            >
              {i + 1}
            </button>
          </Html>
        ))}
    </group>
  );
}
