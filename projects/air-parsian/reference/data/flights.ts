/**
 * MOCK DATA — "live" flights. Nothing here is real: positions are a pure
 * function of time (see src/lib/sim.ts), so the 3D scene and the HUD always
 * agree without sharing mutable state.
 */
import type { CityId } from './cities';

export type FlightStatus = 'onTime' | 'boarding' | 'delayed';

export interface Flight {
  id: string;
  routeId: string;
  /** Fly the route's `to → from` direction on the outbound leg. */
  reverse?: boolean;
  /** Phase offset in legs (0–2). Spreads flights along their routes. */
  offset: number;
  status: FlightStatus;
  aircraft: string;
  cruiseAltFt: number;
  cruiseKt: number;
  gate?: string;
  delayMin?: number;
  /** Stops after the current destination. */
  nextStops: CityId[];
}

export const FLIGHTS: Flight[] = [
  { id: 'PA 214', routeId: 'THR-DXB', offset: 0.34, status: 'onTime', aircraft: 'A321neo', cruiseAltFt: 36000, cruiseKt: 455, nextStops: ['THR', 'SYZ'] },
  { id: 'PA 108', routeId: 'THR-MHD', offset: 0.62, status: 'onTime', aircraft: 'A320neo', cruiseAltFt: 34000, cruiseKt: 447, nextStops: ['THR', 'KIH'] },
  { id: 'PA 131', routeId: 'THR-SYZ', offset: 1.2, status: 'onTime', aircraft: 'A320neo', cruiseAltFt: 33000, cruiseKt: 442, nextStops: ['DXB'] },
  { id: 'PA 702', routeId: 'THR-IST', offset: 0.48, status: 'onTime', aircraft: 'A321neo', cruiseAltFt: 38000, cruiseKt: 461, nextStops: ['THR', 'MHD'] },
  { id: 'PA 317', routeId: 'THR-TBZ', offset: 0.15, status: 'delayed', delayMin: 25, aircraft: 'ATR 72-600', cruiseAltFt: 22000, cruiseKt: 275, nextStops: ['IST'] },
  { id: 'PA 422', routeId: 'THR-KIH', offset: 1.55, status: 'onTime', aircraft: 'A320neo', cruiseAltFt: 35000, cruiseKt: 450, nextStops: ['SYZ', 'THR'] },
  { id: 'PA 560', routeId: 'SYZ-KIH', offset: 0.8, status: 'onTime', aircraft: 'ATR 72-600', cruiseAltFt: 21000, cruiseKt: 270, nextStops: ['MHD'] },
  { id: 'PA 615', routeId: 'MHD-IFN', offset: 0.42, status: 'onTime', aircraft: 'A320neo', cruiseAltFt: 34000, cruiseKt: 445, nextStops: ['THR'] },
  { id: 'PA 840', routeId: 'TBZ-IST', offset: 1.3, status: 'onTime', aircraft: 'A320neo', cruiseAltFt: 36000, cruiseKt: 452, nextStops: ['THR'] },
  { id: 'PA 233', routeId: 'SYZ-DXB', offset: 0, status: 'boarding', gate: 'B4', aircraft: 'A320neo', cruiseAltFt: 32000, cruiseKt: 440, nextStops: ['SYZ', 'THR'] },
  { id: 'PA 119', routeId: 'THR-IFN', offset: 0, status: 'boarding', gate: 'A7', aircraft: 'ATR 72-600', cruiseAltFt: 20000, cruiseKt: 268, nextStops: ['MHD'] },
];

export const FLIGHT = Object.fromEntries(FLIGHTS.map((f) => [f.id, f])) as Record<string, Flight>;

export const AIRBORNE = FLIGHTS.filter((f) => f.status !== 'boarding');

export const ON_TIME_PCT = Math.round(
  (FLIGHTS.filter((f) => f.status !== 'delayed').length / FLIGHTS.length) * 100,
);
