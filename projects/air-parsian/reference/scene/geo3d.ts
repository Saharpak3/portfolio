/** three.js-side geo helpers (kept out of the initial bundle). */
import type { Vector3 } from 'three';
import { clamp, DEG2RAD, type LatLon } from '../lib/geo';

/**
 * lat/lon → position on a sphere. lon 0 faces +Z, east is +X, north is +Y,
 * so rotating the globe by (lat, −lon) brings that point to face the camera.
 */
export function latLonToVec3(lat: number, lon: number, r: number, out: Vector3): Vector3 {
  const phi = lat * DEG2RAD;
  const lam = lon * DEG2RAD;
  const c = Math.cos(phi);
  return out.set(r * c * Math.sin(lam), r * Math.sin(phi), r * c * Math.cos(lam));
}

/**
 * Great-circle arc a → b, lifted off the surface in the middle.
 * Returns a flat xyz array with (segments + 1) points.
 */
export function buildArc(a: LatLon, b: LatLon, segments: number, radius: number, liftK: number): Float32Array {
  const out = new Float32Array((segments + 1) * 3);
  const p1 = a.lat * DEG2RAD, l1 = a.lon * DEG2RAD;
  const p2 = b.lat * DEG2RAD, l2 = b.lon * DEG2RAD;
  const ax = Math.cos(p1) * Math.sin(l1), ay = Math.sin(p1), az = Math.cos(p1) * Math.cos(l1);
  const bx = Math.cos(p2) * Math.sin(l2), by = Math.sin(p2), bz = Math.cos(p2) * Math.cos(l2);
  const omega = Math.acos(clamp(ax * bx + ay * by + az * bz, -1, 1));
  const so = Math.sin(omega) || 1;
  const lift = Math.max(0.012, omega * liftK);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const k1 = Math.sin((1 - t) * omega) / so;
    const k2 = Math.sin(t * omega) / so;
    const h = radius * (1.004 + lift * Math.sin(Math.PI * t));
    out[i * 3] = (ax * k1 + bx * k2) * h;
    out[i * 3 + 1] = (ay * k1 + by * k2) * h;
    out[i * 3 + 2] = (az * k1 + bz * k2) * h;
  }
  return out;
}

/** Linear sample of a pre-built arc at u ∈ 0..1 (allocation-free). */
export function sampleArc(arc: Float32Array, u: number, out: Vector3): Vector3 {
  const n = arc.length / 3 - 1;
  const f = clamp(u, 0, 1) * n;
  const i = Math.min(Math.floor(f), n - 1);
  const t = f - i;
  const o = i * 3;
  return out.set(
    arc[o] + (arc[o + 3] - arc[o]) * t,
    arc[o + 1] + (arc[o + 4] - arc[o + 1]) * t,
    arc[o + 2] + (arc[o + 5] - arc[o + 2]) * t,
  );
}
