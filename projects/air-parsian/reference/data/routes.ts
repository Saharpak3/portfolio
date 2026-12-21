/**
 * MOCK DATA — route network (domestic + two international destinations).
 * Durations and frequencies are invented for the concept.
 */
import { haversineKm } from '../lib/geo';
import { CITY, type CityId } from './cities';

export interface Route {
  id: string;
  from: CityId;
  to: CityId;
  durationMin: number;
  /** Flights per day (one direction). */
  daily: number;
}

export const ROUTES: Route[] = [
  { id: 'THR-IFN', from: 'THR', to: 'IFN', durationMin: 60, daily: 6 },
  { id: 'THR-SYZ', from: 'THR', to: 'SYZ', durationMin: 85, daily: 7 },
  { id: 'THR-MHD', from: 'THR', to: 'MHD', durationMin: 90, daily: 9 },
  { id: 'THR-KIH', from: 'THR', to: 'KIH', durationMin: 110, daily: 5 },
  { id: 'THR-TBZ', from: 'THR', to: 'TBZ', durationMin: 70, daily: 4 },
  { id: 'THR-IST', from: 'THR', to: 'IST', durationMin: 195, daily: 3 },
  { id: 'THR-DXB', from: 'THR', to: 'DXB', durationMin: 130, daily: 4 },
  { id: 'SYZ-DXB', from: 'SYZ', to: 'DXB', durationMin: 65, daily: 2 },
  { id: 'SYZ-KIH', from: 'SYZ', to: 'KIH', durationMin: 50, daily: 3 },
  { id: 'MHD-IFN', from: 'MHD', to: 'IFN', durationMin: 95, daily: 2 },
  { id: 'MHD-KIH', from: 'MHD', to: 'KIH', durationMin: 125, daily: 2 },
  { id: 'TBZ-IST', from: 'TBZ', to: 'IST', durationMin: 150, daily: 1 },
];

export const ROUTE = Object.fromEntries(ROUTES.map((r) => [r.id, r])) as Record<string, Route>;

export const findRoute = (a: CityId, b: CityId): Route | undefined =>
  ROUTES.find((r) => (r.from === a && r.to === b) || (r.from === b && r.to === a));

export const routesOf = (city: CityId): Route[] =>
  ROUTES.filter((r) => r.from === city || r.to === city);

export const dailyFlightsOf = (city: CityId): number =>
  routesOf(city).reduce((n, r) => n + r.daily, 0);

export const routeDistanceKm = (r: Route): number =>
  Math.round(haversineKm(CITY[r.from], CITY[r.to]));

export const TOTAL_DAILY = ROUTES.reduce((n, r) => n + r.daily, 0);
