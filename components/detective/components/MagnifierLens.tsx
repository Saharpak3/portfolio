import { useEffect, useRef } from 'react';

const magnification = 1.65;

interface MagnifierLensProps {
  source: HTMLDivElement | null;
  enabled: boolean;
  scene: string;
}

export function MagnifierLens({ source, enabled, scene }: MagnifierLensProps) {
  const lens = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = lens.current;
    const surface = glass.current;
    if (!enabled || !source || !frame || !surface) return;

    const copy = source.cloneNode(true) as HTMLDivElement;
    // Keep SVG definition IDs on the original board so referenced artwork still resolves.
    copy.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
    copy.classList.remove('board-transition');
    surface.append(copy);

    let pointer: { x: number; y: number } | null = null;
    let animation = 0;
    const render = () => {
      if (!pointer) return;
      const { x, y } = pointer;
      const rect = source.getBoundingClientRect();
      copy.style.transform = `translate3d(${surface.clientWidth / 2 + (rect.left - x) * magnification}px,${surface.clientHeight / 2 + (rect.top - y) * magnification}px,0) scale(${rect.width / source.offsetWidth * magnification})`;
      animation = requestAnimationFrame(render);
    };
    const hide = () => {
      frame.hidden = true;
      pointer = null;
      cancelAnimationFrame(animation);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || (event.target as Element).closest('.board-hud, [role="dialog"]')) {
        hide();
        return;
      }
      const wasHidden = !pointer;
      pointer = { x: event.clientX, y: event.clientY };
      frame.style.left = `${pointer.x}px`;
      frame.style.top = `${pointer.y}px`;
      frame.hidden = false;
      if (wasHidden) render();
    };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      hide();
      copy.remove();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [enabled, source, scene]);

  if (!enabled) return null;
  return <div ref={lens} className="board-magnifier" aria-hidden="true" inert hidden>
    <div ref={glass} className="board-magnifier-glass" />
  </div>;
}
