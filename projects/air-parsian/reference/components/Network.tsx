/**
 * SCENE 2 — Route network HUD.
 * Desktop: flights panel (inline-start) · globe · telemetry / briefing (inline-end).
 * Compact: one tabbed panel at the bottom; briefings open as a bottom sheet.
 */
import { useState } from 'react';
import { CITIES } from '../data/cities';
import { AIRBORNE, FLIGHT, FLIGHTS, ON_TIME_PCT } from '../data/flights';
import { findRoute, ROUTES, routeDistanceKm, TOTAL_DAILY } from '../data/routes';
import { useIsDesktop, useSimTick } from '../hooks';
import { useFmt, useT } from '../i18n';
import { formatHM, formatLat, formatLon } from '../lib/geo';
import { createSample, flightPhase, sampleFlight } from '../lib/sim';
import { tick } from '../lib/sound';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';
import { BriefingContent } from './Briefing';
import { Compass, CountUp, Panel, RingGauge, SectionHeading, StatusChip } from './ui';

const CELL = 'bg-[rgb(var(--c-surface-rgb)/0.55)]';

/* ── Active flights ─────────────────────────────────────────────────────── */
function FlightsContent() {
  const t = useT();
  const selected = useAppStore((s) => s.selectedFlight);
  const now = useSimTick(1000);
  const stats = [
    { v: AIRBORNE.length, l: t.network.airborne },
    { v: ON_TIME_PCT, l: t.network.onTime, suffix: '%' },
    { v: ROUTES.length, l: t.network.routes },
    { v: TOTAL_DAILY, l: t.network.departures },
  ];
  return (
    <>
      <dl className="grid grid-cols-4 gap-px border-b border-line bg-line">
        {stats.map((s) => (
          <div key={s.l} className={cn(CELL, 'flex flex-col-reverse gap-1 px-3 py-2.5')}>
            <dt className="label !text-[10.5px]">{s.l}</dt>
            <dd className="text-lg font-bold leading-none text-ink">
              <CountUp value={s.v} suffix={s.suffix} duration={1100} />
            </dd>
          </div>
        ))}
      </dl>
      <ul className="hud-scroll max-h-[clamp(132px,calc(100svh-480px),400px)] overflow-y-auto py-1">
        {FLIGHTS.map((f) => {
          const s = flightPhase(f, now, createSample());
          const active = f.id === selected;
          return (
            <li key={f.id}>
              <button
                type="button"
                aria-pressed={active}
                aria-label={`${t.network.selectFlight} ${f.id}, ${t.cities[s.from].name} → ${t.cities[s.to].name}, ${t.status[f.status]}`}
                onClick={() => {
                  useAppStore.getState().selectFlight(f.id);
                  tick('select');
                }}
                className={cn(
                  'relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-2.5 text-start transition-colors focus-visible:-outline-offset-2',
                  active ? 'bg-data/10' : 'hover:bg-white/[0.04]',
                )}
              >
                <span className={cn('tele text-[12.5px] font-medium', active ? 'text-data' : 'text-ink')}>{f.id}</span>
                <span className="tele text-[11.5px] text-dim">
                  {s.from} → {s.to}
                </span>
                <StatusChip status={f.status} />
                <span dir="ltr" className="absolute inset-x-4 bottom-0 block h-px bg-line" aria-hidden="true">
                  <span className={cn('block h-full', active ? 'bg-data' : 'bg-dim/60')} style={{ width: `${s.p * 100}%` }} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function AlertCard({ className }: { className?: string }) {
  const t = useT();
  const fmt = useFmt();
  return (
    <Panel tone="alert" depth={5} className={className} role="note" ariaLabel={t.network.alertTitle}>
      <div className="flex gap-3 px-4 py-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-danger)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
          <path d="M12 3.5 2.5 20h19L12 3.5zM12 10v4.5M12 17.2v.3" />
        </svg>
        <div>
          <p className="flex items-center gap-2 text-[13px] font-semibold text-danger">
            {t.network.alertTitle}
            <span className="tele text-[10px] font-normal text-dim">TBZ · PA 317</span>
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink/90">{fmt(t.network.alertBody)}</p>
        </div>
      </div>
    </Panel>
  );
}

/* ── Telemetry ──────────────────────────────────────────────────────────── */
function TelemetryContent() {
  const t = useT();
  const fmt = useFmt();
  const id = useAppStore((s) => s.selectedFlight);
  const f = FLIGHT[id] ?? FLIGHTS[0];
  const now = useSimTick(250);
  const s = sampleFlight(f, now, createSample());
  const route = findRoute(s.from, s.to);

  // Mock rotation: current destination, then the aircraft's next legs (45-min turnarounds).
  const stops = [s.to, ...f.nextStops];
  let acc = s.etaMin;
  const stopTimes = stops.map((c, i) => {
    if (i > 0) acc += 45 + (findRoute(stops[i - 1], c)?.durationMin ?? 90);
    return acc;
  });

  const readouts = [
    { l: 'LAT', v: formatLat(s.lat) },
    { l: 'LON', v: formatLon(s.lon) },
    { l: t.network.eta, v: formatHM(s.etaMin), tele: false },
    { l: t.network.remaining, v: `${s.distLeftKm.toLocaleString('en-US')} KM`, tele: false },
  ];

  return (
    <>
      <div className="px-4 pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col items-start">
            <p className="tele text-[1.6rem] font-bold leading-none text-ink">{f.id}</p>
            <p className="tele mt-1.5 text-[11px] text-faint">{f.aircraft}</p>
          </div>
          <StatusChip status={f.status} />
        </div>

        <div dir="ltr" className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-3">
          <div>
            <p className="tele text-lg font-bold leading-none">{s.from}</p>
            <p className="mt-1 text-[11.5px] text-dim">{t.cities[s.from].name}</p>
          </div>
          <div className="relative h-px bg-line-strong" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.p * 100)} aria-label={`${s.from} → ${s.to}`}>
            <span className="absolute inset-y-0 left-0 bg-data shadow-[0_0_8px_var(--c-data)]" style={{ width: `${s.p * 100}%` }} />
            <svg width="16" height="16" viewBox="0 0 24 24" className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-ink" style={{ left: `${s.p * 100}%` }} fill="currentColor" aria-hidden="true">
              <path d="M21 12 4 5.5l2.8 6.5L4 18.5 21 12z" />
            </svg>
          </div>
          <div className="text-right">
            <p className="tele text-lg font-bold leading-none">{s.to}</p>
            <p className="mt-1 text-[11.5px] text-dim">{t.cities[s.to].name}</p>
          </div>
        </div>

        {f.status === 'boarding' && (
          <p className="mt-3 rounded-md border border-warn/30 bg-warn/10 px-3 py-2 text-[12.5px] text-warn">
            {t.network.gate} <span className="tele font-bold">{f.gate}</span> · {t.network.boardingNote}
          </p>
        )}
        {f.status === 'delayed' && (
          <p className="mt-3 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-[12.5px] text-danger">
            <span className="tele font-bold">+{f.delayMin}</span> {t.network.delayNote}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-1 px-3 py-4">
        <RingGauge value={s.altFt / 41000} display={s.altFt.toLocaleString('en-US')} unit="FT" label={t.network.altitude} />
        <RingGauge value={s.speedKt / 500} display={String(s.speedKt)} unit="KT" label={t.network.speed} tone="primary" />
        <Compass heading={s.heading} label={t.network.heading} />
      </div>

      <dl className="grid grid-cols-2 gap-px border-y border-line bg-line">
        {readouts.map((r) => (
          <div key={r.l} className={cn(CELL, 'flex flex-col items-start px-4 py-2.5')}>
            <dt className={cn('label', r.tele !== false && 'tele')}>{r.l}</dt>
            <dd className="tele mt-1 text-[13.5px] font-medium text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>

      <div className="px-4 py-3">
        <p className="label">{t.network.nextStops}</p>
        <ol dir="ltr" className="mt-2 flex items-start gap-2">
          {stops.map((c, i) => (
            <li key={`${c}-${i}`} className="flex items-start gap-2">
              {i > 0 && <span className="mt-1 text-faint" aria-hidden="true">›</span>}
              <span>
                <span className={cn('tele block text-[12.5px] font-bold', i === 0 ? 'text-data' : 'text-ink')}>{c}</span>
                <span className="tele block text-[10px] text-faint">+{formatHM(stopTimes[i])}</span>
              </span>
            </li>
          ))}
          {route && (
            <li className="ms-auto text-end">
              <span dir="auto" className="block text-[11px] text-dim">{fmt(routeDistanceKm(route))} {t.network.km}</span>
              <span dir="auto" className="block text-[11px] text-faint">{fmt(route.durationMin)} {t.network.min}</span>
            </li>
          )}
        </ol>
      </div>
    </>
  );
}

/* ── Destination dock: every city as a real, focusable button ───────────── */
function DestinationDock() {
  const t = useT();
  const selected = useAppStore((s) => s.selectedCity);
  const hovered = useAppStore((s) => s.hoveredCity);
  const { selectCity, hoverCity } = useAppStore.getState();
  return (
    <div
      role="group"
      aria-label={t.network.destinations}
      className="pe hud-scroll flex max-w-full gap-1.5 overflow-x-auto rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.6)] p-1.5 backdrop-blur-xl"
    >
      {CITIES.map((c) => {
        const active = selected === c.id;
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              selectCity(active ? null : c.id);
              tick('select');
            }}
            onMouseEnter={() => hoverCity(c.id)}
            onMouseLeave={() => hoverCity(null)}
            onFocus={() => hoverCity(c.id)}
            onBlur={() => hoverCity(null)}
            className={cn(
              'flex shrink-0 flex-col items-center gap-0.5 rounded-[9px] border px-2.5 py-1.5 transition-colors focus-visible:-outline-offset-2',
              active
                ? 'border-primary/70 bg-primary/25 text-ink'
                : hovered === c.id
                  ? 'border-line-strong bg-white/[0.06] text-ink'
                  : 'border-transparent text-dim hover:text-ink',
            )}
          >
            <span className={cn('tele text-[10px] font-medium tracking-[0.1em]', active ? 'text-ink' : 'text-data')}>{c.id}</span>
            <span className="text-[12px] leading-tight">{t.cities[c.id].name}</span>
          </button>
        );
      })}
    </div>
  );
}

function KeyHints() {
  const k = useT().network.keys;
  return (
    <div className="pe flex flex-wrap items-center justify-center gap-x-5 gap-y-1 rounded-full bg-[rgb(var(--c-base-rgb)/0.6)] px-4 py-1.5 text-[11.5px] text-dim backdrop-blur-sm">
      <span className="flex items-center gap-1.5"><kbd>←</kbd><kbd>→</kbd>{k.rotate}</span>
      <span className="flex items-center gap-1.5"><kbd>W</kbd><kbd>S</kbd>{k.tilt}</span>
      <span className="flex items-center gap-1.5"><kbd>Esc</kbd>{k.overview}</span>
      <span className="flex items-center gap-1.5"><kbd>1</kbd>–<kbd>4</kbd>{k.sections}</span>
    </div>
  );
}

/* ── 2D fallback: routes as a plain list (shown when WebGL is unavailable) ─ */
function RoutesList() {
  const t = useT();
  const fmt = useFmt();
  return (
    <Panel label={t.network.routeList} code="2D" className="w-full max-w-xl">
      <p className="border-b border-line px-4 py-2.5 text-xs text-dim">{t.a11y.fallback}</p>
      <ul className="hud-scroll max-h-[42svh] overflow-y-auto">
        {ROUTES.map((r) => (
          <li key={r.id} className="border-b border-line last:border-0">
            <button
              type="button"
              onClick={() => useAppStore.getState().selectCity(r.to)}
              className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-2.5 text-start hover:bg-white/[0.04] focus-visible:-outline-offset-2"
            >
              <span className="tele text-xs text-data">{r.from} → {r.to}</span>
              <span className="text-sm">{t.cities[r.from].name} ↔ {t.cities[r.to].name}</span>
              <span className="text-xs text-dim">
                {fmt(r.durationMin)} {t.network.min} · {fmt(r.daily)} {t.network.perDay}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function Network() {
  const t = useT();
  const desktop = useIsDesktop();
  const city = useAppStore((s) => s.selectedCity);
  const webgl = useAppStore((s) => s.webgl);
  const [tab, setTab] = useState<'flights' | 'telemetry'>('flights');
  const heading = <SectionHeading index="02" id="network-title" title={t.network.title} body={t.network.body} />;

  return (
    <section id="network" aria-labelledby="network-title" className="relative flex min-h-svh flex-col px-4 pb-6 pt-24 lg:px-10 lg:pb-9">
      {/* Announce briefings to assistive tech without stealing focus. */}
      <p className="sr-only" aria-live="polite">
        {city ? `${t.briefing.label}: ${t.cities[city].name}` : ''}
      </p>

      {desktop ? (
        <div className="grid flex-1 grid-cols-[minmax(300px,340px)_minmax(0,1fr)_minmax(310px,360px)] items-center gap-6">
          <div className="flex flex-col gap-4">
            {heading}
            <Panel label={t.network.activeFlights} code="NET-01" actions={<span className="live-dot" aria-hidden="true" />}>
              <FlightsContent />
            </Panel>
            <AlertCard />
          </div>

          <div className="flex h-full flex-col items-center justify-end gap-3">
            {!webgl && <div className="my-auto w-full max-w-xl"><RoutesList /></div>}
            <DestinationDock />
            {webgl && <KeyHints />}
          </div>

          <div>
            {city ? (
              <Panel key={city} label={t.briefing.label} code={city} depth={12} bodyClassName="hud-scroll max-h-[calc(100svh-8.5rem)] overflow-y-auto">
                <BriefingContent />
              </Panel>
            ) : (
              <Panel label={t.network.telemetry} code="TLM-02" depth={12} bodyClassName="hud-scroll max-h-[calc(100svh-8.5rem)] overflow-y-auto">
                <TelemetryContent />
              </Panel>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* The heading steps aside while the briefing sheet + focused city own the screen. */}
          <div className={cn('network-compact-heading transition-opacity duration-300', city && 'opacity-0')}>{heading}</div>
          {!webgl && <div className="mt-4"><RoutesList /></div>}
          <div className="mt-auto flex flex-col gap-3 pt-[38svh]">
            <DestinationDock />
            <Panel bodyClassName="flex flex-col">
              <div className="flex border-b border-line" role="group" aria-label={t.network.title}>
                {(['flights', 'telemetry'] as const).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={tab === id}
                    onClick={() => setTab(id)}
                    className={cn(
                      'relative h-11 flex-1 text-sm font-medium transition-colors focus-visible:-outline-offset-2',
                      tab === id ? 'text-ink' : 'text-dim',
                    )}
                  >
                    {t.network.tabs[id]}
                    {tab === id && <span className="absolute inset-x-6 bottom-0 h-px bg-primary" aria-hidden="true" />}
                  </button>
                ))}
              </div>
              <div className="hud-scroll max-h-[44svh] overflow-y-auto">
                {tab === 'flights' ? <FlightsContent /> : <TelemetryContent />}
              </div>
            </Panel>
            <AlertCard />
          </div>
        </>
      )}
    </section>
  );
}
