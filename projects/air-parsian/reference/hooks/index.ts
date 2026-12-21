import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';
import { clamp } from '../lib/geo';
import { scrollToSection } from '../lib/scroll';
import { simNow } from '../lib/sim';
import { rig } from '../scene/rig';
import { SECTION_IDS, useAppStore } from '../store/useAppStore';
import { STRINGS } from '../i18n/strings';

/** True once the element has entered the viewport (stays true). */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = '0px 0px -8% 0px'): boolean {
  // Without IntersectionObserver, treat everything as visible from the start.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView, rootMargin]);
  return inView;
}

const DESKTOP_QUERY = '(min-width: 1024px)';
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
/** Layout switch: multi-panel HUD (≥1024px) vs single panel + bottom sheet. */
export const useIsDesktop = () =>
  useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP_QUERY).matches);

/** Re-render every `ms` with the current sim time (telemetry read-outs). */
export function useSimTick(ms: number): number {
  const [t, setT] = useState(simNow);
  useEffect(() => {
    const id = window.setInterval(() => setT(simNow()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return t;
}

/** Mirrors preferences onto <html> (lang/dir, lite flag, boot lock, motion). */
export function useEnvSync() {
  const lang = useAppStore((s) => s.lang);
  const lite = useAppStore((s) => s.lite);
  const booted = useAppStore((s) => s.booted);
  const reduced = useAppStore((s) => s.reducedMotion);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = STRINGS[lang].dir;
    document.title = STRINGS[lang].title;
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.lite = String(lite);
  }, [lite]);
  useEffect(() => {
    document.documentElement.classList.toggle('booting', !booted);
  }, [booted]);
  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduced);
  }, [reduced]);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => useAppStore.getState().setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
}

/**
 * Scroll → continuous scene index in `rig.scroll` (drives the camera path)
 * and the discrete active section in the store (drives nav + HUD).
 */
export function useScrollScenes() {
  useEffect(() => {
    let tops: number[] = [];
    const update = () => {
      const y = window.scrollY;
      let s = 0;
      for (let i = 0; i < tops.length - 1; i++) {
        if (y >= tops[i + 1]) {
          s = i + 1;
          continue;
        }
        s = i + clamp((y - tops[i]) / Math.max(tops[i + 1] - tops[i], 1), 0, 1);
        break;
      }
      rig.scroll = s;
      const next = SECTION_IDS[clamp(Math.round(s), 0, SECTION_IDS.length - 1)];
      const st = useAppStore.getState();
      if (next !== st.section) {
        st.setSection(next);
        if (next === 'hero' && st.selectedCity) st.selectCity(null);
      }
    };
    const measure = () => {
      tops = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Number.MAX_SAFE_INTEGER;
      });
      update();
    };
    measure();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, []);
}

/**
 * Keyboard map
 *   ← → / A D   rotate globe          W S   tilt globe
 *   ↑ ↓         tilt globe ONLY while the globe itself is focused —
 *               otherwise they keep scrolling the page (usability first)
 *   Esc         close card → close briefing → back to overview
 *   1–4         jump to section
 */
export function useKeyboard() {
  useEffect(() => {
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName));
    const onGlobe = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('[data-globe]');

    const onDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const st = useAppStore.getState();
      if (!st.booted) return;
      if (e.key === 'Escape') {
        if (st.hotspot) st.setHotspot(null);
        else st.goHome();
        return;
      }
      if (isField(e.target)) return;
      const k = e.key.toLowerCase();
      if (k.length === 1 && k >= '1' && k <= '4') {
        scrollToSection(SECTION_IDS[Number(k) - 1]);
        return;
      }
      if (k === 'arrowleft' || k === 'a') rig.kx = -1;
      else if (k === 'arrowright' || k === 'd') rig.kx = 1;
      else if (k === 'w') rig.ky = 1;
      else if (k === 's') rig.ky = -1;
      else if ((k === 'arrowup' || k === 'arrowdown') && onGlobe(e.target)) {
        rig.ky = k === 'arrowup' ? 1 : -1;
        e.preventDefault();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'arrowright' || k === 'a' || k === 'd') rig.kx = 0;
      if (k === 'arrowup' || k === 'arrowdown' || k === 'w' || k === 's') rig.ky = 0;
    };
    const reset = () => {
      rig.kx = 0;
      rig.ky = 0;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', reset);
    };
  }, []);
}

/**
 * One pointer listener feeds both the camera mouse-look (`rig.px/py`) and the
 * HUD panel parallax (CSS variables on the scroll layer). rAF-throttled.
 */
export function usePointerParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      rig.px = x;
      rig.py = -y;
      el.style.setProperty('--mx', (-x).toFixed(3));
      el.style.setProperty('--my', (-y).toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}
