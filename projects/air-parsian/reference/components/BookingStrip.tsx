/**
 * SCENE 5 — Quick booking strip. Plain, fast 2D form in the HUD language.
 * Fully independent of the 3D scene (works in the WebGL fallback too).
 * MOCK ONLY: submitting generates sample options from /data, nothing is sent.
 */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { estimateFare, formatMoney } from '../data/airline';
import type { CabinClass } from '../data/cabin';
import { CITIES, HUB, type CityId } from '../data/cities';
import { findRoute, ROUTES } from '../data/routes';
import { useFmt, useT } from '../i18n';
import { formatHM } from '../lib/geo';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';
import { CheckoutModal, type CheckoutFlight } from './CheckoutModal';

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
  const lang = useAppStore((s) => s.lang);
  const persianDigits = useAppStore((s) => s.persianDigits);
  const fa = lang === 'fa';
  const booking = useAppStore((s) => s.booking);
  const setBooking = useAppStore((s) => s.setBooking);
  const [tripType, setTripType] = useState<'oneWay' | 'roundTrip'>('oneWay');
  const [returnDate, setReturnDate] = useState('');
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');
  const [scope, setScope] = useState<'all' | 'domestic' | 'intl'>('all');
  const [checkoutFlight, setCheckoutFlight] = useState<CheckoutFlight | null>(null);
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

        {/* Flight type, trip type & cabin controls */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex gap-1 rounded-lg border border-line bg-[rgb(var(--c-surface-rgb)/0.55)] p-1" role="group">
            {(
              [
                ['oneWay', fa ? 'یک‌طرفه' : 'One-way'],
                ['roundTrip', fa ? 'رفت و برگشت' : 'Round-trip'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={tripType === id}
                onClick={() => { setTripType(id); reset(); }}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-semibold transition-colors',
                  tripType === id ? 'bg-primary/25 text-primary-glow' : 'text-dim hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex gap-1 rounded-lg border border-line bg-[rgb(var(--c-surface-rgb)/0.55)] p-1" role="group">
            {(
              [
                ['all', fa ? 'همه مسیرها' : 'All routes'],
                ['domestic', fa ? 'پرواز داخلی' : 'Domestic'],
                ['intl', fa ? 'پرواز خارجی' : 'International'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={scope === id}
                onClick={() => setScope(id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  scope === id ? 'bg-white/10 text-ink' : 'text-dim hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex gap-1 rounded-lg border border-line bg-[rgb(var(--c-surface-rgb)/0.55)] p-1" role="group">
            {(
              [
                ['economy', fa ? 'اکونومی' : 'Economy'],
                ['business', fa ? 'بیزینس' : 'Business'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={cabinClass === id}
                onClick={() => { setCabinClass(id); reset(); }}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  cabinClass === id ? 'bg-primary/25 text-primary-glow' : 'text-dim hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-4 grid gap-x-3 gap-y-4 rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.6)] p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_1fr_auto_auto] lg:items-start lg:p-5"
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
              {CITIES.filter((c) => scope === 'all' || (scope === 'intl' ? !!c.intl : !c.intl)).map((c) => (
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
            {tripType === 'roundTrip' && (
              <div className="mt-3">
                <label htmlFor="bk-return" className="label mb-1.5 block">{fa ? 'تاریخ برگشت' : 'Return date'}</label>
                <input
                  id="bk-return"
                  type="date"
                  dir="ltr"
                  className="field font-mono text-sm"
                  min={booking.date || TODAY}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
              </div>
            )}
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
                <h3 className="flex flex-wrap items-center gap-3 text-base font-semibold text-ink">
                  <span>{t.booking.results}</span>
                  <span className="tele text-xs font-normal text-data">
                    {booking.from} → {booking.to} · {booking.date}
                  </span>
                </h3>
                <span className="text-xs text-dim">
                  {fmt(booking.pax)} {t.booking.pax}
                </span>
              </div>
              {options.length > 0 && !options[0].direct && <p className="mt-2 text-sm text-warn">{t.booking.noDirect}</p>}
              <ul className="mt-3 grid gap-3 md:grid-cols-3">
                {options.map((o, idx) => {
                  const isPicked = picked?.id === o.id;
                  const fare = estimateFare(booking.from, booking.to as CityId, cabinClass, tripType);
                  const mult = idx === 1 ? 1.08 : idx === 2 ? 0.96 : 1;
                  const unitToman = Math.round((fare.toman * mult) / 50000) * 50000;
                  const unitUsd = Math.round(fare.usd * mult);
                  return (
                    <li
                      key={o.id}
                      className={cn(
                        'flex flex-col justify-between gap-3 rounded-[12px] border p-4 transition-colors',
                        isPicked ? 'border-data/60 bg-data/10' : 'border-line bg-white/[0.02]',
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="tele text-[15px] font-bold text-ink">
                            {o.dep} → {o.arr}
                          </p>
                          <span className="tele text-[11px] text-primary-glow">{o.flightNo}</span>
                        </div>
                        <p className="mt-1 text-xs text-dim">
                          {o.direct ? t.booking.direct : t.booking.via} · {fmt(o.durationMin)} {t.network.min} · {cabinClass === 'business' ? (fa ? 'بیزینس' : 'Business') : fa ? 'اکونومی' : 'Economy'}
                        </p>
                        <p className="mt-3 text-base font-extrabold text-primary-glow">
                          {formatMoney(fa ? unitToman : unitUsd, lang, persianDigits)}
                          <span className="ms-1.5 text-[11px] font-normal text-dim">/ {fa ? 'نفر' : 'pax'}</span>
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="btn btn-primary !min-h-9 flex-1 !px-3 !text-[12.5px]"
                          onClick={() =>
                            setCheckoutFlight({
                              flightNo: o.flightNo,
                              from: booking.from,
                              to: booking.to as CityId,
                              date: booking.date,
                              returnDate: tripType === 'roundTrip' ? returnDate : undefined,
                              tripType,
                              dep: o.dep,
                              arr: o.arr,
                              durationMin: o.durationMin,
                              cabinClass,
                              pax: booking.pax,
                              unitToman,
                              unitUsd,
                            })
                          }
                        >
                          {fa ? 'خرید آنلاین' : 'Book ticket'}
                        </button>
                        <button
                          type="button"
                          aria-pressed={isPicked}
                          className={cn('btn !min-h-9 !px-3 !text-[12.5px]', isPicked ? 'btn-ghost !border-data !text-data' : 'btn-ghost')}
                          onClick={() => setPicked({ id: o.id, ref: `AP-${Math.random().toString(36).slice(2, 8).toUpperCase()}` })}
                        >
                          {isPicked ? t.booking.selected : t.booking.select}
                        </button>
                      </div>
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
      <CheckoutModal flight={checkoutFlight} onClose={() => setCheckoutFlight(null)} />
    </section>
  );
}
