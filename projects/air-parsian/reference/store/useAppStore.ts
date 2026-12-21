/**
 * Single source of truth for UI + scene state (Zustand).
 * Per-frame values (camera, pointer, scroll) are NOT here — they live in the
 * non-reactive `rig` object (src/scene/rig.ts) so they never trigger renders.
 */
import { create } from 'zustand';
import type { CabinClass, HotspotId } from '../data/cabin';
import type { CityId } from '../data/cities';
import { detectEnv } from '../lib/device';

export type Lang = 'fa' | 'en';
export type SectionId = 'hero' | 'network' | 'cabin' | 'booking';
export const SECTION_IDS: SectionId[] = ['hero', 'network', 'cabin', 'booking'];

export interface BookingDraft {
  from: CityId;
  to: CityId | '';
  date: string;
  pax: number;
}

interface AppState {
  // preferences
  lang: Lang;
  persianDigits: boolean;
  sound: boolean;
  lite: boolean;
  /** True once the user (or a URL param) chose lite explicitly. */
  liteManual: boolean;
  reducedMotion: boolean;
  motionForced: boolean;
  // lifecycle
  webgl: boolean;
  /** 0–4: engine chunk, geodata, routes, first frame. */
  loadStage: number;
  booted: boolean;
  // scene
  section: SectionId;
  selectedCity: CityId | null;
  hoveredCity: CityId | null;
  selectedFlight: string;
  /** Incremented to ask the camera to return to the overview. */
  homeSignal: number;
  cabinClass: CabinClass;
  hotspot: HotspotId | null;
  booking: BookingDraft;

  setLang: (lang: Lang) => void;
  togglePersianDigits: () => void;
  toggleSound: () => void;
  setLite: (lite: boolean, manual: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setWebgl: (v: boolean) => void;
  advanceLoad: (stage: number) => void;
  setBooted: () => void;
  setSection: (s: SectionId) => void;
  selectCity: (id: CityId | null) => void;
  hoverCity: (id: CityId | null) => void;
  selectFlight: (id: string) => void;
  goHome: () => void;
  setCabinClass: (c: CabinClass) => void;
  setHotspot: (h: HotspotId | null) => void;
  setBooking: (patch: Partial<BookingDraft>) => void;
}

const env = detectEnv();

export const useAppStore = create<AppState>()((set) => ({
  lang: env.lang,
  persianDigits: true,
  sound: false,
  lite: env.lite,
  liteManual: env.liteManual,
  reducedMotion: env.reducedMotion,
  motionForced: env.motionForced,
  webgl: env.webgl,
  loadStage: env.webgl ? 0 : 4,
  booted: env.skipBoot,
  section: 'hero',
  selectedCity: null,
  hoveredCity: null,
  selectedFlight: 'PA 214',
  homeSignal: 0,
  cabinClass: 'business',
  hotspot: null,
  booking: { from: 'THR', to: '', date: '', pax: 1 },

  setLang: (lang) => set({ lang }),
  togglePersianDigits: () => set((s) => ({ persianDigits: !s.persianDigits })),
  toggleSound: () => set((s) => ({ sound: !s.sound })),
  setLite: (lite, manual) =>
    set((s) => (manual || !s.liteManual ? { lite, liteManual: manual || s.liteManual } : s)),
  setReducedMotion: (v) => set((s) => ({ reducedMotion: v || s.motionForced })),
  setWebgl: (v) => set((s) => ({ webgl: v, loadStage: v ? s.loadStage : 4 })),
  advanceLoad: (stage) => set((s) => (stage > s.loadStage ? { loadStage: stage } : s)),
  setBooted: () => set({ booted: true }),
  setSection: (section) => set({ section }),
  selectCity: (id) => set({ selectedCity: id, hoveredCity: null }),
  hoverCity: (id) => set({ hoveredCity: id }),
  selectFlight: (id) => set({ selectedFlight: id, selectedCity: null }),
  goHome: () => set((s) => ({ selectedCity: null, homeSignal: s.homeSignal + 1 })),
  setCabinClass: (cabinClass) => set({ cabinClass, hotspot: null }),
  setHotspot: (hotspot) => set({ hotspot }),
  setBooking: (patch) => set((s) => ({ booking: { ...s.booking, ...patch } })),
}));
