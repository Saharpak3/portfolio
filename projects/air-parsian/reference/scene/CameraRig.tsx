/**
 * CAMERA RIG
 *
 * The globe rotates; the camera only dollies / pans. Each frame we build two
 * poses — a "globe pose" (hero → network → city focus) and a "cabin pose" —
 * and blend them by scroll. Targets come from `rig` (written by scroll, keys,
 * pointer and GSAP); the rig then eases toward the result with frame-rate
 * independent damping, so input from any source is never jerky.
 */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { Vector3 } from 'three';
import { CABIN_VIEW, CAMERA, GLOBE } from '../config/tunables';
import { clamp, damp, DEG2RAD, lerp, RAD2DEG, smoother } from '../lib/geo';
import { useAppStore } from '../store/useAppStore';
import { rig } from './rig';

const TAN_HALF_FOV = Math.tan((CAMERA.fov * DEG2RAD) / 2);
const [OX, OY, OZ] = CABIN_VIEW.origin;

export function CameraRig() {
  const gl = useThree((s) => s.gl);
  // Scratch vectors — allocated once, reused every frame.
  const v = useMemo(
    () => ({
      pos: new Vector3(0, 0, CAMERA.hero.dist + CAMERA.introDistance),
      tgt: new Vector3(),
      P: new Vector3(),
      T: new Vector3(),
      CP: new Vector3(),
      CT: new Vector3(),
      scroll: 0,
      mx: 0,
      my: 0,
    }),
    [],
  );
  const started = useRef(false);
  const cabinOrbit = useRef({ yaw: 0, height: 0 });

  // Drag to rotate (mouse: both axes · touch: horizontal only, vertical scrolls the page).
  useEffect(() => {
    const el = gl.domElement;
    let drag: { cabin: boolean; id: number; x: number; y: number; touch: boolean; moved: boolean } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || rig.scroll > 2.55) return;
      drag = { cabin: rig.cabin > 0.5, id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch', moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved) {
        if (Math.abs(dx) + Math.abs(dy) < 4) return;
        drag.moved = true;
        gsap.killTweensOf(rig, 'lon,lat');
      }
      drag.x = e.clientX;
      drag.y = e.clientY;
      if (drag.cabin) {
        cabinOrbit.current.yaw = clamp(cabinOrbit.current.yaw + dx * 0.007, -0.95, 0.95);
        if (!drag.touch) cabinOrbit.current.height = clamp(cabinOrbit.current.height + dy * 0.012, -2.1, 2.8);
        return;
      }
      // Degrees of globe surface under one CSS pixel at the current zoom.
      const visible = 2 * Math.max(rig.dist - GLOBE.radius, 0.5) * TAN_HALF_FOV;
      const degPerPx = (visible / Math.max(el.clientHeight, 1) / GLOBE.radius) * RAD2DEG;
      rig.lon -= dx * degPerPx;
      if (!drag.touch) rig.lat = clamp(rig.lat + dy * degPerPx, -GLOBE.maxLat, GLOBE.maxLat);
      rig.holdUntil = performance.now() / 1000 + 4;
    };
    const onUp = (e: PointerEvent) => {
      if (drag && e.pointerId === drag.id) drag = null;
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const st = useAppStore.getState();
    const reduced = st.reducedMotion;
    const dt = Math.min(delta, 0.1);
    const now = performance.now() / 1000;
    const { width, height } = state.size;
    const aspect = width / Math.max(height, 1);
    const compact = width < 1024;

    // ── Globe rotation targets ────────────────────────────────────────────
    if (!reduced && rig.idle && now > rig.holdUntil) rig.lon += GLOBE.idleSpeed * dt;
    if (rig.kx !== 0 || rig.ky !== 0) {
      rig.lon += rig.kx * GLOBE.keySpeed * dt;
      rig.lat = clamp(rig.lat + rig.ky * GLOBE.keySpeed * 0.7 * dt, -GLOBE.maxLat, GLOBE.maxLat);
      rig.holdUntil = now + 3;
    }
    rig.cLon = reduced ? rig.lon : damp(rig.cLon, rig.lon, CAMERA.rotDamping, dt);
    rig.cLat = reduced ? rig.lat : damp(rig.cLat, rig.lat, CAMERA.rotDamping, dt);

    // Reduced motion: no scroll-scrubbed fly-through, scenes simply cut.
    v.scroll = !started.current || reduced ? rig.scroll : damp(v.scroll, rig.scroll, CAMERA.damping, dt);
    const s = reduced ? Math.min(Math.round(v.scroll), 2) : v.scroll;

    // ── Globe pose (hero → network → city focus) ──────────────────────────
    const k = smoother(clamp(s, 0, 1));
    const heroDist = CAMERA.hero.dist * clamp(1.2 / aspect, 1, 1.92);
    const netDist = CAMERA.network.dist * clamp(0.84 / aspect, 1, 1.86);
    let dist = lerp(heroDist, netDist, k);
    dist = lerp(dist, CAMERA.focus.dist * (compact ? 1.2 : 1), rig.focus);
    dist += rig.intro * CAMERA.introDistance;
    const halfH = dist * TAN_HALF_FOV;
    // Pan so the globe sits beside the headline (inline-end side) on desktop,
    // and above the content on compact layouts.
    const dir = st.lang === 'fa' ? 1 : -1;
    const camX = compact ? 0 : lerp(CAMERA.hero.panX * dir, 0, k) * halfH * aspect;
    const panY = lerp(lerp(CAMERA.hero.panYCompact, CAMERA.network.panYCompact, k), CAMERA.focus.panYCompact, rig.focus);
    const camY = compact ? -panY * halfH : 0;
    // The globe turns to face the *panned* camera, so the view centre (and a
    // focused city) lands exactly where the framing puts the globe's centre.
    const yaw = Math.atan2(camX, dist);
    const pitch = Math.atan2(camY, Math.hypot(camX, dist));
    rig.viewYaw = reduced || !started.current ? yaw : damp(rig.viewYaw, yaw, CAMERA.damping, dt);
    rig.viewPitch = reduced || !started.current ? pitch : damp(rig.viewPitch, pitch, CAMERA.damping, dt);
    v.P.set(camX, camY, dist);
    v.T.set(camX, camY, 0);

    // ── Cabin pose (three-quarter orbit around the cut-away) ──────────────
    const zoom = rig.cabinZoom;
    const cdist = lerp(CABIN_VIEW.dist, CABIN_VIEW.zoomDist, zoom) * clamp(1.05 / aspect, 1, 1.7);
    const ang =
      (compact ? CABIN_VIEW.angleCompact : CABIN_VIEW.angle) + cabinOrbit.current.yaw;
    v.CP.set(
      OX + rig.cabinX - Math.sin(ang) * cdist,
      OY + lerp(CABIN_VIEW.height, CABIN_VIEW.height * 0.62, zoom) + cabinOrbit.current.height,
      OZ + Math.cos(ang) * cdist,
    );
    v.CT.set(OX + rig.cabinX, OY - (compact ? 0.15 : 0.04) * cdist, OZ);

    // ── Blend by scroll ───────────────────────────────────────────────────
    const cb = smoother(clamp(s - 1, 0, 1));
    v.P.lerp(v.CP, cb);
    v.T.lerp(v.CT, cb);
    v.P.z += Math.sin(cb * Math.PI) * 1.5;
    if (s > 2) v.P.y += smoother(clamp(s - 2, 0, 1)) * 0.9;

    // ── Mouse-look (subtle) ───────────────────────────────────────────────
    v.mx = damp(v.mx, reduced ? 0 : rig.px, 3, dt);
    v.my = damp(v.my, reduced ? 0 : rig.py, 3, dt);
    v.P.x += v.mx * CAMERA.mouseLook.x;
    v.P.y += v.my * CAMERA.mouseLook.y;

    // ── Ease the real camera toward the pose ──────────────────────────────
    if (!started.current || reduced) {
      v.pos.copy(v.P);
      v.tgt.copy(v.T);
    } else {
      const a = 1 - Math.exp(-CAMERA.damping * dt);
      v.pos.lerp(v.P, a);
      v.tgt.lerp(v.T, a);
    }
    state.camera.position.copy(v.pos);
    state.camera.lookAt(v.tgt);

    rig.dist = v.pos.length();
    rig.cabin = cb;
    rig.zoomK = clamp((rig.dist - GLOBE.radius) / (CAMERA.network.dist - GLOBE.radius), 0.42, 1.7);

    if (!started.current) {
      started.current = true;
      st.advanceLoad(4); // first frame rendered → boot sequence may finish
    }
  });

  return null;
}
