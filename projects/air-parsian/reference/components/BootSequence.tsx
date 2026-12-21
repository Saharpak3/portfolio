/**
 * BOOT SEQUENCE — doubles as the real loader. Each line maps to an actual
 * load stage reported by the lazy 3D chunk (engine → geodata → routes →
 * first frame); a minimum step time keeps it readable. Always skippable.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { UI } from '../config/tunables';
import { useT } from '../i18n';
import { useAppStore } from '../store/useAppStore';

const STEPS = 4;

export function BootSequence() {
  const t = useT();
  const stage = useAppStore((s) => s.loadStage);
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(() => useAppStore.getState().booted); // ?noboot
  const skipRef = useRef<HTMLButtonElement>(null);
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setLeaving(true);
    useAppStore.getState().setBooted(); // camera push-in starts under the fading overlay
    window.setTimeout(() => setGone(true), 750);
  }, []);

  // Advance one visual step at a time, never ahead of the real load stage.
  useEffect(() => {
    if (gone || shown >= STEPS || shown >= stage) return;
    const id = window.setTimeout(() => setShown((n) => n + 1), UI.bootStepMs);
    return () => window.clearTimeout(id);
  }, [shown, stage, gone]);

  useEffect(() => {
    if (shown < STEPS || gone) return;
    const id = window.setTimeout(finish, 420);
    return () => window.clearTimeout(id);
  }, [shown, gone, finish]);

  // Safety net + keyboard skip.
  useEffect(() => {
    if (gone) return;
    const id = window.setTimeout(finish, UI.bootTimeoutMs);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') finish();
    };
    window.addEventListener('keydown', onKey);
    skipRef.current?.focus({ preventScroll: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [gone, finish]);

  if (gone) return null;
  const pct = Math.round((shown / STEPS) * 100);

  return (
    <div className="boot" data-leaving={leaving} role="dialog" aria-modal="true" aria-label={t.boot.dialog}>
      <div className="boot-grid" aria-hidden="true" />
      <div className="boot-sweep" aria-hidden="true" />

      <div className="relative w-[min(92vw,30rem)] px-2">
        <div className="mb-10 flex items-center gap-3">
          <span aria-hidden="true" className="size-2.5 rotate-45 bg-primary shadow-[0_0_14px_var(--c-primary)]" />
          <span className="text-xl font-extrabold leading-none">{t.brand.primary}</span>
          <span className="font-mono text-[10px] leading-none tracking-[0.22em] text-faint">FLIGHT CONTROL · v0.1</span>
        </div>

        <p className="text-lg font-medium text-ink" role="status">
          {t.boot.title}
          <span className="caret" aria-hidden="true" />
        </p>

        <ol className="mt-6 space-y-2.5 text-sm">
          {t.boot.lines.map((line, i) => {
            const state = i < shown ? 'done' : i === shown ? 'run' : 'wait';
            return (
              <li key={line} className="boot-line" data-state={state}>
                <span className="tele text-[10px] text-faint">0{i + 1}</span>
                <span className="text-dim">{line}</span>
                <span className="leader" aria-hidden="true" />
                <span className={`tele text-[11px] ${state === 'done' ? 'text-data' : 'text-faint'}`}>
                  {state === 'done' ? 'OK' : state === 'run' ? '···' : '—'}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex items-center gap-4" dir="ltr">
          <div
            className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-label={t.boot.title}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary-deep via-primary to-data transition-[width] duration-500 ease-out"
              style={{ width: `${Math.max(pct, 4)}%` }}
            />
          </div>
          <span className="tele w-10 text-end text-xs text-dim">{String(pct).padStart(3, '0')}%</span>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <button ref={skipRef} type="button" onClick={finish} className="btn btn-ghost !min-h-10 !px-4 !text-sm">
            {t.boot.skip}
          </button>
          <span className="tele text-[10px] text-faint">{t.boot.skipHint}</span>
        </div>
      </div>
    </div>
  );
}
