/**
 * SCENE 5 — Quick booking strip. Plain, fast 2D form in the HUD language.
 * Fully independent of the 3D scene (works in the WebGL fallback too).
 * MOCK ONLY: submitting generates sample options from /data, nothing is sent.
 */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CITIES, HUB, type CityId } from '../data/cities';
import { findRoute, ROUTES } from '../data/routes';
import { useFmt, useT } from '../i18n';
import { formatHM } from '../lib/geo';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

const DEPARTURES = ['06:40', '12:15', '19:30'];
const MAX_PAX = 9;
/** Local "today" for the date input's min attribute. */
const TODAY = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

interface Option {
  id: string;
  flightNo: string;
  dep: string;
  arr: string;
  durationMin: number;
  direct: boolean;
}

function addMin(hhmm: string, min: number) {
  const [h, m] = hhmm.split(':').map(Number);
  return formatHM((h * 60 + m + min) % 1440);
}

function buildOptions(from: CityId, to: CityId): Option[] {
  const direct = findRoute(from, to);
  if (direct) {
    const base = 300 + ROUTES.indexOf(direct) * 12;
    return DEPARTURES.map((dep, i) => ({
      id: `${from}-${to}-${i}`,
      flightNo: `PA ${base + i}`,
      dep,
      arr: addMin(dep, direct.durationMin),
      durationMin: direct.durationMin,
      direct: true,
    }));
  }
  const a = findRoute(from, HUB);
  const b = findRoute(HUB, to);
  if (!a || !b) return [];
  const total = a.durationMin + 70 + b.durationMin;
  return [{ id: `${from}-${to}-via`, flightNo: 'PA 9xx', dep: '07:20', arr: addMin('07:20', total), durationMin: total, direct: false }];
}

export function BookingStrip() {
  const t = useT();
  const fmt = useFmt();
  const booking = useAppStore((s) => s.booking);
  const setBooking = useAppStore((s) => s.setBooking);
  const [errors, setErrors] = useState<{ to?: string; date?: string }>({});
  const [phase, setPhase] = useState<'idle' | 'searching' | 'done'>('idle');
  const [options, setOptions] = useState<Option[]>([]);
  const [picked, setPicked] = useState<{ id: string; ref: string } | null>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const reset = () => {
    setPhase('idle');
    setPicked(null);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { to?: string; date?: string } = {};
    if (!booking.to) next.to = t.booking.errTo;
    else if (booking.to === booking.from) next.to = t.booking.errSame;
    if (!booking.date) next.date = t.booking.errDate;
    setErrors(next);
    if (next.to || next.date) {
      document.getElementById(next.to ? 'bk-to' : 'bk-date')?.focus();
      return;
    }
    const { from, to } = booking;
    setPhase('searching');
    setPicked(null);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setOptions(buildOptions(from, to as CityId));
      setPhase('done');
    }, 650);
  };

  const swap = () => {
    if (!booking.to) return;
    setBooking({ from: booking.to, to: booking.from });
    reset();
  };

  const cityLabel = (id: CityId) => `${t.cities[id].name} (${id})`;

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="pe relative border-t border-line bg-[rgb(var(--c-base-rgb)/0.9)] px-4 py-14 backdrop-blur-md lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="tele text-xs font-medium text-data">04</span>
              <span className="h-px w-10 bg-line-strong" />
            </div>
            <h2 id="booking-title" className="display mt-2 text-2xl font-extrabold lg:text-[2rem]">
              {t.booking.title}
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-dim">{t.booking.body}</p>
          </div>
          <p className="rounded-full border border-line-strong px-3 py-1 text-xs text-dim">{t.booking.mockNote}</p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-7 grid gap-x-3 gap-y-4 rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.6)] p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_1fr_auto_auto] lg:items-start lg:p-5"
        >
          <div>
            <label htmlFor="bk-from" className="label mb-2 block">{t.booking.from}</label>
            <select
              id="bk-from"
              className="field"
              value={booking.from}
              onChange={(e) => {
                setBooking({ from: e.target.value as CityId });
                reset();
              }}
            >
              {CITIES.map((c) => (
                <option key={c.id} value={c.id}>{cityLabel(c.id)}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={swap}
            aria-label={t.booking.swap}
            title={t.booking.swap}
            className="icon-btn hidden !h-12 !min-w-12 border-line-strong lg:mt-[26px] lg:inline-grid"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />
            </svg>
          </button>

          <div>
            <label htmlFor="bk-to" className="label mb-2 block">{t.booking.to}</label>
            <select
              id="bk-to"
              className="field"
              value={booking.to}
              aria-invalid={!!errors.to}
              aria-describedby={errors.to ? 'bk-to-err' : undefined}
              onChange={(e) => {
                setBooking({ to: e.target.value as CityId | '' });
                setErrors((x) => ({ ...x, to: undefined }));
                reset();
              }}
            >
              <option value="">{t.booking.choose}</option>
              {CITIES.map((c) => (
                <option key={c.id} value={c.id} disabled={c.id === booking.from}>{cityLabel(c.id)}</option>
              ))}
            </select>
            {errors.to && <p id="bk-to-err" className="mt-1.5 text-xs text-danger">{errors.to}</p>}
          </div>

          <div>
            <label htmlFor="bk-date" className="label mb-2 block">{t.booking.date}</label>
            <input
              id="bk-date"
              type="date"
              dir="ltr"
              className="field font-mono text-sm"
              min={TODAY}
              value={booking.date}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? 'bk-date-err' : undefined}
              onChange={(e) => {
                setBooking({ date: e.target.value });
                setErrors((x) => ({ ...x, date: undefined }));
                reset();
              }}
            />
            {errors.date && <p id="bk-date-err" className="mt-1.5 text-xs text-danger">{errors.date}</p>}
          </div>

          <div role="group" aria-labelledby="bk-pax-label">
            <span id="bk-pax-label" className="label mb-2 block">{t.booking.passengers}</span>
            <div className="field flex items-center justify-between gap-1 !px-1.5" dir="ltr">
              <button
                type="button"
                className="icon-btn !h-9 !min-w-9"
                aria-label={t.booking.decrease}
                disabled={booking.pax <= 1}
                onClick={() => setBooking({ pax: Math.max(1, booking.pax - 1) })}
              >
                −
              </button>
              <output id="bk-pax" className="block min-w-8 text-center text-base font-semibold text-ink" aria-live="polite">{fmt(booking.pax)}</output>
              <button
                type="button"
                className="icon-btn !h-9 !min-w-9"
                aria-label={t.booking.increase}
                disabled={booking.pax >= MAX_PAX}
                onClick={() => setBooking({ pax: Math.min(MAX_PAX, booking.pax + 1) })}
              >
                +
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary !min-h-12 sm:col-span-2 lg:col-span-1 lg:mt-[26px]" disabled={phase === 'searching'}>
            {phase === 'searching' ? t.booking.searching : t.booking.submit}
          </button>
        </form>

        {/* Mock results */}
        <div aria-live="polite" className="mt-5">
          {phase === 'done' && booking.to && (
            <div className="rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.45)] p-4 lg:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold">
                  {t.booking.results}
                  <span className="tele ms-3 text-xs font-normal text-data">
                    {booking.from} → {booking.to} · {booking.date}
                  </span>
                </h3>
                <span className="text-xs text-dim">
                  {fmt(booking.pax)} {t.booking.pax}
                </span>
              </div>
              {options.length > 0 && !options[0].direct && <p className="mt-2 text-sm text-warn">{t.booking.noDirect}</p>}
              <ul className="mt-3 grid gap-2 md:grid-cols-3">
                {options.map((o) => {
                  const isPicked = picked?.id === o.id;
                  return (
                    <li
                      key={o.id}
                      className={cn(
                        'flex items-center justify-between gap-3 rounded-[10px] border px-4 py-3 transition-colors',
                        isPicked ? 'border-data/60 bg-data/10' : 'border-line bg-white/[0.02]',
                      )}
                    >
                      <div>
                        <p className="tele text-[15px] font-bold text-ink">
                          {o.dep} → {o.arr}
                        </p>
                        <p className="mt-1 text-xs text-dim">
                          <span className="tele">{o.flightNo}</span> · {o.direct ? t.booking.direct : t.booking.via} · {fmt(o.durationMin)} {t.network.min}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-pressed={isPicked}
                        className={cn('btn !min-h-9 !px-3.5 !text-[13px]', isPicked ? 'btn-ghost !border-data !text-data' : 'btn-primary')}
                        onClick={() => setPicked({ id: o.id, ref: `AP-${Math.random().toString(36).slice(2, 8).toUpperCase()}` })}
                      >
                        {isPicked ? t.booking.selected : t.booking.select}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {picked && (
                <p className="mt-4 rounded-[10px] border border-data/40 bg-data/10 px-4 py-3 text-sm text-ink" role="status">
                  {t.booking.confirm} <span className="tele font-bold text-data">{picked.ref}</span>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
