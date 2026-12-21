/**
 * SCENE 4 — Cabin experience HUD. The class switch and hotspot list are the
 * accessible controls; the numbered 3D hotspots are a pointer shortcut to the
 * same state, so everything works with a keyboard and without WebGL.
 */
import { CABIN_LAYOUT, HOTSPOT, HOTSPOTS, seatCount, type CabinClass } from '../data/cabin';
import { useFmt, useT } from '../i18n';
import { tick } from '../lib/sound';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';
import { Panel, SectionHeading } from './ui';

const CELL = 'bg-[rgb(var(--c-surface-rgb)/0.55)] px-4 py-2.5';

export function CabinSection() {
  const t = useT();
  const fmt = useFmt();
  const cabinClass = useAppStore((s) => s.cabinClass);
  const hotspot = useAppStore((s) => s.hotspot);
  const { setCabinClass, setHotspot } = useAppStore.getState();
  const spot = hotspot ? HOTSPOT[hotspot] : null;

  return (
    <section id="cabin" aria-labelledby="cabin-title" className="relative flex min-h-svh flex-col px-4 pb-6 pt-24 lg:px-10 lg:pb-10">
      <SectionHeading index="03" id="cabin-title" title={t.cabin.title} body={t.cabin.body} />

      <div className="mt-auto flex flex-col gap-4 pt-[34svh] lg:flex-row lg:items-end lg:justify-between lg:pt-0">
        <Panel label={t.cabin.classLabel} code="CAB-03" className="lg:w-[360px]">
          <div className="grid grid-cols-2 gap-1.5 p-3" role="group" aria-label={t.cabin.classLabel}>
            {(['business', 'economy'] as CabinClass[]).map((c) => {
              const active = cabinClass === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCabinClass(c);
                    tick('select');
                  }}
                  className={cn(
                    'h-11 rounded-[9px] border text-sm font-semibold transition-colors',
                    active
                      ? c === 'business'
                        ? 'border-primary/70 bg-primary/25 text-ink'
                        : 'border-data/60 bg-data/15 text-ink'
                      : 'border-line text-dim hover:border-line-strong hover:text-ink',
                  )}
                >
                  {t.cabin[c]}
                </button>
              );
            })}
          </div>

          <dl className="grid grid-cols-2 gap-px border-y border-line bg-line">
            <div className={CELL}>
              <dt className="label">{t.cabin.seats}</dt>
              <dd className="tele mt-1 text-lg font-bold text-ink">{seatCount(cabinClass)}</dd>
            </div>
            <div className={CELL}>
              <dt className="label">{t.cabin.layout}</dt>
              <dd className="tele mt-1 text-lg font-bold text-ink">{CABIN_LAYOUT[cabinClass].config}</dd>
            </div>
          </dl>

          <div className="p-3">
            <p className="label px-1">{t.cabin.hotspots}</p>
            <ul className="mt-2 space-y-1.5">
              {HOTSPOTS.map((h, i) => {
                if (h.cls !== cabinClass) return null;
                const active = hotspot === h.id;
                return (
                  <li key={h.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setHotspot(active ? null : h.id);
                        tick('select');
                      }}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-[9px] border px-3 py-2.5 text-start text-sm transition-colors',
                        active ? 'border-line-strong bg-white/[0.07] text-ink' : 'border-transparent text-dim hover:bg-white/[0.04] hover:text-ink',
                      )}
                    >
                      <span
                        className={cn(
                          'tele grid size-6 place-items-center rounded-full border text-[11px] font-bold',
                          active ? 'border-white bg-primary text-white' : 'border-line-strong text-ink',
                        )}
                      >
                        {i + 1}
                      </span>
                      {t.cabin.spots[h.id].title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Panel>

        <div className="lg:w-[340px]" aria-live="polite">
          {spot ? (
            <Panel
              key={spot.id}
              label={t.cabin[spot.cls]}
              depth={12}
              actions={
                <button type="button" className="icon-btn !h-7 !min-w-7 !px-1" aria-label={t.cabin.close} onClick={() => setHotspot(null)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              }
            >
              <div className="px-4 pt-4">
                <h3 className="display text-xl font-extrabold text-ink">{t.cabin.spots[spot.id].title}</h3>
                <p className="mt-2 text-[14px] leading-[1.85] text-ink/85">{fmt(t.cabin.spots[spot.id].body)}</p>
              </div>
              <dl className="mt-4 grid gap-px border-t border-line bg-line" style={{ gridTemplateColumns: `repeat(${spot.stats.length}, minmax(0, 1fr))` }}>
                {spot.stats.map((s) => (
                  <div key={s.k} className={CELL}>
                    <dt className="label !text-[10.5px]">{t.cabin.stats[s.k]}</dt>
                    <dd className="tele mt-1.5 text-[13px] font-bold text-data">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          ) : (
            <p className="pe hidden rounded-[10px] border border-dashed border-line-strong px-4 py-3 text-sm text-dim lg:block">{t.cabin.hint}</p>
          )}
        </div>
      </div>
    </section>
  );
}
