/**
 * MOCK DATA — destinations. Coordinates are real-world approximations;
 * weather values are static placeholders. Names/descriptions live in i18n.
 */
export type CityId = 'THR' | 'IFN' | 'SYZ' | 'MHD' | 'KIH' | 'TBZ' | 'IST' | 'DXB';
export type WeatherCond = 'clear' | 'cloudy' | 'haze' | 'breeze';

export interface City {
  id: CityId;
  lat: number;
  lon: number;
  elevationM: number;
  hub?: boolean;
  intl?: boolean;
  /** Put the 3D label on the west side of the pin (avoids collisions). */
  labelLeft?: boolean;
  weather: { tempC: number; windKmh: number; cond: WeatherCond };
}

export const CITIES: City[] = [
  { id: 'THR', lat: 35.6892, lon: 51.389, elevationM: 1190, hub: true, weather: { tempC: 24, windKmh: 14, cond: 'clear' } },
  { id: 'IFN', lat: 32.6546, lon: 51.668, elevationM: 1574, weather: { tempC: 27, windKmh: 9, cond: 'clear' } },
  { id: 'SYZ', lat: 29.5918, lon: 52.5837, elevationM: 1500, weather: { tempC: 29, windKmh: 11, cond: 'haze' } },
  { id: 'MHD', lat: 36.2605, lon: 59.6168, elevationM: 995, weather: { tempC: 21, windKmh: 18, cond: 'cloudy' } },
  { id: 'KIH', lat: 26.5325, lon: 53.98, elevationM: 30, labelLeft: true, weather: { tempC: 33, windKmh: 16, cond: 'breeze' } },
  { id: 'TBZ', lat: 38.08, lon: 46.2919, elevationM: 1351, labelLeft: true, weather: { tempC: 17, windKmh: 34, cond: 'cloudy' } },
  { id: 'IST', lat: 41.0082, lon: 28.9784, elevationM: 40, intl: true, weather: { tempC: 19, windKmh: 21, cond: 'breeze' } },
  { id: 'DXB', lat: 25.2048, lon: 55.2708, elevationM: 5, intl: true, weather: { tempC: 36, windKmh: 12, cond: 'haze' } },
];

export const CITY = Object.fromEntries(CITIES.map((c) => [c.id, c])) as Record<CityId, City>;
export const HUB: CityId = 'THR';
