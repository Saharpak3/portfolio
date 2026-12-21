import { useAppStore, type SectionId } from '../store/useAppStore';

/** Scroll to a scene. Smooth unless the user prefers reduced motion. */
export function scrollToSection(id: SectionId) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: useAppStore.getState().reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}
