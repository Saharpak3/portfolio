/**
 * Mock flight simulation. Every value is a pure function of wall-clock time,
 * so the HUD and the WebGL scene can sample independently and stay in sync.
 */
import { SIM } from '../config/tunables';
import { CITY, type CityId } from '../data/cities';
import type { Flight } from '../data/flights';
import { ROUTE, routeDistanceKm } from '../data/routes';
import { bearingDeg, interpolateGreatCircle, smoothstep, type LatLon } from './geo';

export const simNow = () => performance.now() / 1000;

export interface FlightSample {
  /** Progress of the current leg, 0..1. */
  p: number;
  /** Position along the route arc as built from→to (0..1). */
  u: number;
  /** True when moving in the arc's from→to direction. */
  forward: boolean;
  from: CityId;
  to: CityId;
  lat: number;
  lon: number;
  altFt: number;
  speedKt: number;
  heading: number;
  etaMin: number;
  distLeftKm: number;
  airborne: boolean;
}

export const createSample = (): FlightSample => ({
  p: 0, u: 0, forward: true, from: 'THR', to: 'THR',
  lat: 0, lon: 0, altFt: 0, speedKt: 0, heading: 0, etaMin: 0, distLeftKm: 0, airborne: false,
});

/** Cheap phase-only sample (no trig) — used per-frame by the 3D aircraft. */
export function flightPhase(f: Flight, tSec: number, out: FlightSample): FlightSample {
  const route = ROUTE[f.routeId];
  if (f.status === 'boarding') {
    out.p = 0;
    out.forward = !f.reverse;
    out.airborne = false;
  } else {
    const legSec = (route.durationMin * 60) / SIM.timeScale;
    const phase = (tSec / legSec + f.offset) % 2;
    const returning = phase >= 1;
    out.p = phase - (returning ? 1 : 0);
    out.forward = returning === !!f.reverse;
    out.airborne = true;
  }
  out.u = out.forward ? out.p : 1 - out.p;
  out.from = out.forward ? route.from : route.to;
  out.to = out.forward ? route.to : route.from;
  return out;
}

const here: LatLon = { lat: 0, lon: 0 };

/** Full telemetry sample — used by the HUD a few times per second. */
export function sampleFlight(f: Flight, tSec: number, out: FlightSample): FlightSample {
  flightPhase(f, tSec, out);
  const route = ROUTE[f.routeId];
  const a = CITY[out.from];
  const b = CITY[out.to];
  interpolateGreatCircle(a, b, out.p, here);
  out.lat = here.lat;
  out.lon = here.lon;
  out.heading = bearingDeg(out.p > 0.995 ? a : here, b);
  // Simple climb / cruise / descent envelope.
  const env = out.airborne ? Math.min(smoothstep(0, 0.18, out.p), smoothstep(0, 0.18, 1 - out.p)) : 0;
  out.altFt = Math.round((f.cruiseAltFt * env) / 100) * 100;
  out.speedKt = out.airborne ? Math.round(f.cruiseKt * (0.42 + 0.58 * env)) : 0;
  out.etaMin = (1 - out.p) * route.durationMin + (f.delayMin ?? 0) * (out.airborne ? 0 : 1);
  out.distLeftKm = Math.round((1 - out.p) * routeDistanceKm(route));
  return out;
}
