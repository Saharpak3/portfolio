/**
 * Pure geo + easing math. No three.js import on purpose: the HUD (initial
 * bundle) uses this, and the 3D chunk stays lazy.
 */
export interface LatLon {
  lat: number;
  lon: number;
}

export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;
const EARTH_KM = 6371;

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Ken Perlin's smootherstep on 0..1 — zero velocity AND acceleration at ends. */
export const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** Frame-rate independent exponential damping. */
export const damp = (cur: number, target: number, lambda: number, dt: number) =>
  lerp(cur, target, 1 - Math.exp(-lambda * dt));

/** Returns `to` shifted by ±360·n so it is within 180° of `from`. */
export function shortestLon(from: number, to: number): number {
  const d = ((((to - from) % 360) + 540) % 360) - 180;
  return from + d;
}
export const wrapLon = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

export function haversineKm(a: LatLon, b: LatLon): number {
  const dLat = (b.lat - a.lat) * DEG2RAD;
  const dLon = (b.lon - a.lon) * DEG2RAD;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * DEG2RAD) * Math.cos(b.lat * DEG2RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.sqrt(s));
}

/** Initial great-circle bearing a → b, degrees 0..360. */
export function bearingDeg(a: LatLon, b: LatLon): number {
  const p1 = a.lat * DEG2RAD;
  const p2 = b.lat * DEG2RAD;
  const dl = (b.lon - a.lon) * DEG2RAD;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * RAD2DEG + 360) % 360;
}

/** Point at fraction t along the great circle a → b (writes into `out`). */
export function interpolateGreatCircle(a: LatLon, b: LatLon, t: number, out: LatLon): LatLon {
  const p1 = a.lat * DEG2RAD, l1 = a.lon * DEG2RAD;
  const p2 = b.lat * DEG2RAD, l2 = b.lon * DEG2RAD;
  const ax = Math.cos(p1) * Math.cos(l1), ay = Math.cos(p1) * Math.sin(l1), az = Math.sin(p1);
  const bx = Math.cos(p2) * Math.cos(l2), by = Math.cos(p2) * Math.sin(l2), bz = Math.sin(p2);
  const omega = Math.acos(clamp(ax * bx + ay * by + az * bz, -1, 1));
  if (omega < 1e-6) {
    out.lat = a.lat;
    out.lon = a.lon;
    return out;
  }
  const so = Math.sin(omega);
  const k1 = Math.sin((1 - t) * omega) / so;
  const k2 = Math.sin(t * omega) / so;
  const x = ax * k1 + bx * k2, y = ay * k1 + by * k2, z = az * k1 + bz * k2;
  out.lat = Math.atan2(z, Math.hypot(x, y)) * RAD2DEG;
  out.lon = Math.atan2(y, x) * RAD2DEG;
  return out;
}

const pad = (n: number, w: number) => n.toFixed(2).padStart(w, '0');
export const formatLat = (lat: number) => `${pad(Math.abs(lat), 5)}°${lat >= 0 ? 'N' : 'S'}`;
export const formatLon = (lon: number) => `${pad(Math.abs(lon), 6)}°${lon >= 0 ? 'E' : 'W'}`;
export const formatHM = (min: number) => {
  const m = Math.max(0, Math.round(min));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
