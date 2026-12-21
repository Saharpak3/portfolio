/**
 * `rig` — mutable, NON-reactive view state shared by the WebGL scene and the
 * DOM layer. Writing here never causes a React render; the camera rig reads it
 * every frame and eases toward it.
 *
 * Who writes what:
 *   scroll hook   → scroll
 *   pointer hook  → px, py
 *   keyboard hook → kx, ky
 *   Director/GSAP → lon, lat, focus, intro, cabinX, cabinZoom, idle
 *   CameraRig     → cLon, cLat, dist, cabin (derived, read by the HUD read-out)
 */
import { CAMERA } from '../config/tunables';

export const rig = {
  /** Target view centre on the globe (degrees). */
  lon: 43,
  lat: CAMERA.heroLat as number,
  /** Smoothed view centre actually rendered. */
  cLon: 43,
  cLat: CAMERA.heroLat as number,
  /** 0 = network framing, 1 = city close-up. */
  focus: 0,
  /** 1 = far away (boot), 0 = settled. */
  intro: 1,
  /** Continuous scene index from scroll: 0 hero · 1 network · 2 cabin · 3 booking. */
  scroll: 0,
  /** Pointer in NDC (−1..1). */
  px: 0,
  py: 0,
  /** Held rotation keys (−1, 0, 1). */
  kx: 0,
  ky: 0,
  /** Idle spin enabled (hero only). */
  idle: true,
  /** Idle spin is paused until this timestamp (s) after manual input. */
  holdUntil: 0,
  /** Cabin camera focus along the fuselage + zoom 0..1. */
  cabinX: 0,
  cabinZoom: 0.35,
  /** Derived: camera distance from globe centre, and globe→cabin blend 0..1. */
  dist: 0,
  cabin: 0,
  /** Derived: marker scale that keeps pins/aircraft a steady size on screen. */
  zoomK: 1,
  /** Derived: direction from globe centre to the panned camera (rad). */
  viewYaw: 0,
  viewPitch: 0,
};
