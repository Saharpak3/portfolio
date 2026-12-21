/**
 * MOCK DATA — cabin layout + hotspots. The layout numbers drive the procedural
 * aircraft in src/scene/Cabin.tsx, so hotspots always line up with the seats.
 * Units are scene units (fuselage radius = 0.6, nose points to −X).
 */
export type CabinClass = 'business' | 'economy';
export type HotspotId = 'bizSeat' | 'bizDining' | 'ecoSeat' | 'ecoIfe';
export type StatKey = 'pitch' | 'width' | 'recline' | 'menu' | 'service' | 'screen' | 'power' | 'wifi';

export interface ClassLayout {
  rows: number;
  /** X of the first row and distance between rows. */
  startX: number;
  pitch: number;
  /** Seat centres across the cabin (Z). */
  seatsZ: number[];
  /** Seat scale relative to the economy seat mesh. */
  scale: [number, number, number];
  /** Camera focus X for this class. */
  centerX: number;
  config: string;
}

export const CABIN_LAYOUT: Record<CabinClass, ClassLayout> = {
  business: {
    rows: 4,
    startX: -2.0,
    pitch: 0.38,
    seatsZ: [-0.4, -0.17, 0.17, 0.4],
    scale: [1.45, 1.15, 1.6],
    centerX: -1.43,
    config: '2-2',
  },
  economy: {
    rows: 13,
    startX: -0.35,
    pitch: 0.215,
    seatsZ: [-0.42, -0.285, -0.15, 0.15, 0.285, 0.42],
    scale: [1, 1, 1],
    centerX: 0.95,
    config: '3-3',
  },
};

export const seatCount = (c: CabinClass) => CABIN_LAYOUT[c].rows * CABIN_LAYOUT[c].seatsZ.length;

export interface Hotspot {
  id: HotspotId;
  cls: CabinClass;
  pos: [number, number, number];
  /** Values are telemetry-style (Latin); labels come from i18n by key. */
  stats: { k: StatKey; v: string }[];
}

export const HOTSPOTS: Hotspot[] = [
  { id: 'bizSeat', cls: 'business', pos: [-1.43, 0.3, 0.3], stats: [{ k: 'pitch', v: '78 in' }, { k: 'width', v: '21 in' }, { k: 'recline', v: '180°' }] },
  { id: 'bizDining', cls: 'business', pos: [-2.38, 0.42, 0], stats: [{ k: 'menu', v: '4 COURSE' }, { k: 'service', v: 'ON DEMAND' }] },
  { id: 'ecoSeat', cls: 'economy', pos: [0.5, 0.24, 0.29], stats: [{ k: 'pitch', v: '32 in' }, { k: 'width', v: '18 in' }, { k: 'recline', v: '6 in' }] },
  { id: 'ecoIfe', cls: 'economy', pos: [1.6, 0.3, -0.2], stats: [{ k: 'screen', v: '11.6 in' }, { k: 'power', v: 'USB-C 60W' }, { k: 'wifi', v: 'GATE–GATE' }] },
];

export const HOTSPOT = Object.fromEntries(HOTSPOTS.map((h) => [h.id, h])) as Record<HotspotId, Hotspot>;
