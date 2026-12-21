/**
 * TUNABLES — every "feel" constant of the experience lives here.
 * Colours are NOT here: they are CSS variables in src/index.css.
 */

export const GLOBE = {
  /** World-space radius of the globe. Everything else is relative to it. */
  radius: 2,
  /**
   * Dot-matrix density = number of latitude rows. Point count grows roughly
   * with rows² (220 → ~17k land dots, 140 → ~7k).
   */
  dotRows: { full: 220, lite: 140 },
  /** Dot diameter as a fraction of the grid spacing (0.3 airy … 0.5 dense). */
  dotFill: 0.36,
  /** Idle rotation while on the hero, degrees / second. */
  idleSpeed: 1.1,
  /** Rotation speed while an arrow / WASD key is held, degrees / second. */
  keySpeed: 40,
  /** Latitude clamp for manual rotation. */
  maxLat: 62,
  /** Segments per great-circle arc. */
  arcSegments: 64,
  /** Arc "lift" above the surface, as a multiple of the arc's angle (rad). */
  arcLift: 0.3,
  /** Scale of the atmosphere halo shell. */
  atmosphereScale: 1.13,
  /** Halo opacity. Keep it faint — bloom adds on top. */
  atmosphereAlpha: 0.2,
} as const;

export const CAMERA = {
  /** Vertical field of view. */
  fov: 38,
  /** Hero framing: distance + how far the globe sits off-centre (fraction of the half-screen). */
  hero: { dist: 8.55, panX: 0.4, panYCompact: 0.40 },
  /** Route-network framing. */
  network: { dist: 7.2, panYCompact: 0.11 },
  /**
   * City close-up. `shiftLon` (deg) clears the desktop briefing panel;
   * `panYCompact` lifts the city above the mobile bottom sheet.
   */
  focus: { dist: 3.3, shiftLon: 5.5, panYCompact: 0.6 },
  /** Where "overview" looks: centred on the network region. */
  home: { lon: 47.5, lat: 33 },
  /** Latitude tilt during the hero's idle spin. */
  heroLat: 28,
  /** Extra distance at boot; the intro tween pushes in from here. */
  introDistance: 11,
  introDuration: 3.2,
  /** City-to-city flight duration (seconds, GSAP power3.inOut). */
  flyDuration: 1.7,
  /** Exponential damping (higher = snappier). */
  damping: 5.5,
  rotDamping: 5,
  /** Mouse-look amplitude in world units. Keep subtle. */
  mouseLook: { x: 0.28, y: 0.16 },
} as const;

export const CABIN_VIEW = {
  /** World position of the aircraft cut-away (far below the globe). */
  origin: [0, -14, 0] as const,
  dist: 6.6,
  zoomDist: 3.6,
  height: 1.9,
  /** Base orbit angle (rad) → three-quarter view from the nose. */
  angle: 0.42,
  angleCompact: 0.95,
} as const;

export const PERF = {
  /** devicePixelRatio caps. */
  dprMax: { full: 1.75, lite: 1.25 },
  stars: { full: 2400, lite: 800 },
  /** Bloom is the only post-process, and only in full mode. */
  bloom: { intensity: 0.23, threshold: 0.62, smoothing: 0.3, radius: 0.7, msaa: 0 },
  /** Trail particles per aircraft (0 in lite mode). */
  trail: 12,
} as const;

export const SIM = {
  /** Simulated seconds per real second (70 → a 60-min flight takes ~51s). */
  timeScale: 70,
} as const;

export const UI = {
  /** Minimum time each boot line stays on screen (ms). */
  bootStepMs: 430,
  /** Boot overlay safety timeout (ms). */
  bootTimeoutMs: 9000,
} as const;
