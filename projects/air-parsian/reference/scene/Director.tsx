/**
 * DIRECTOR — turns store changes into camera moves (GSAP timelines on `rig`).
 * The HUD never talks to the camera directly: it only sets state
 * (selected city, section, cabin class…) and the Director reacts.
 * With prefers-reduced-motion there are no fly-throughs: the canvas dips
 * its opacity and the view is set instantly.
 */
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { CAMERA } from '../config/tunables';
import { CABIN_LAYOUT, HOTSPOT } from '../data/cabin';
import { CITY } from '../data/cities';
import { shortestLon } from '../lib/geo';
import { useAppStore } from '../store/useAppStore';
import { rig } from './rig';

// Keep camera moves time-accurate on slow devices (no slow-motion catch-up).
gsap.ticker.lagSmoothing(0);

type RigTarget = Partial<Pick<typeof rig, 'lon' | 'lat' | 'focus' | 'cabinX' | 'cabinZoom'>>;

function move(target: RigTarget, reduced: boolean, canvas: HTMLCanvasElement, duration: number, ease: string) {
  if (reduced) {
    // Simple fade instead of a camera move.
    canvas.style.opacity = '0.25';
    window.setTimeout(() => {
      gsap.killTweensOf(rig, Object.keys(target).join(','));
      Object.assign(rig, target);
      canvas.style.opacity = '1';
    }, 160);
    return;
  }
  gsap.to(rig, { ...target, duration, ease, overwrite: 'auto' });
}

export function Director() {
  const canvas = useThree((s) => s.gl.domElement);
  const compact = useThree((s) => s.size.width < 1024);
  const booted = useAppStore((s) => s.booted);
  const reduced = useAppStore((s) => s.reducedMotion);
  const section = useAppStore((s) => s.section);
  const city = useAppStore((s) => s.selectedCity);
  const lang = useAppStore((s) => s.lang);
  const homeSignal = useAppStore((s) => s.homeSignal);
  const cabinClass = useAppStore((s) => s.cabinClass);
  const hotspot = useAppStore((s) => s.hotspot);

  // Intro: push in from deep space once the boot overlay lifts.
  useEffect(() => {
    if (!booted) return;
    if (reduced) {
      rig.intro = 0;
      return;
    }
    const tween = gsap.to(rig, { intro: 0, duration: CAMERA.introDuration, ease: 'power3.out' });
    return () => {
      tween.kill();
    };
  }, [booted, reduced]);

  // Globe view: idle spin (hero) · network overview · city close-up.
  useEffect(() => {
    if (section === 'cabin' || section === 'booking') return;
    if (city) {
      const c = CITY[city];
      // Offset the view so the city clears the briefing panel
      // (inline-end side on desktop; compact screens pan the camera instead).
      const side = lang === 'fa' ? -1 : 1;
      rig.idle = false;
      move(
        {
          lon: shortestLon(rig.lon, c.lon + (compact ? 0 : side * CAMERA.focus.shiftLon)),
          lat: c.lat,
          focus: 1,
        },
        reduced, canvas, CAMERA.flyDuration, 'power3.inOut',
      );
    } else if (section === 'hero') {
      rig.idle = true;
      move({ lat: CAMERA.heroLat, focus: 0 }, reduced, canvas, 1.4, 'power2.inOut');
    } else {
      rig.idle = false;
      move(
        { lon: shortestLon(rig.lon, CAMERA.home.lon), lat: CAMERA.home.lat, focus: 0 },
        reduced, canvas, CAMERA.flyDuration, 'power3.inOut',
      );
    }
  }, [section, city, lang, compact, homeSignal, reduced, canvas]);

  // Cabin: slide along the fuselage to the active class / hotspot.
  useEffect(() => {
    const spot = hotspot ? HOTSPOT[hotspot] : null;
    move(
      {
        cabinX: spot ? spot.pos[0] : CABIN_LAYOUT[cabinClass].centerX * 0.75,
        cabinZoom: spot ? 1 : 0.35,
      },
      reduced, canvas, 1.2, 'power2.inOut',
    );
  }, [cabinClass, hotspot, reduced, canvas]);

  return null;
}
