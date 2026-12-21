/**
 * SCENE 3 — Destination briefing. Rendered inside the inline-end panel on
 * desktop and inside a bottom sheet on compact screens.
 */
import { CITY, HUB, type CityId } from '../data/cities';
import { dailyFlightsOf, findRoute, routeDistanceKm, routesOf } from '../data/routes';
import { useIsDesktop } from '../hooks';
import { useFmt, useT } from '../i18n';
import { formatLat, formatLon } from '../lib/geo';
import { scrollToSection } from '../lib/scroll';
import { tick } from '../lib/sound';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

const CELL = 'bg-[rgb(var(--c-surface-rgb)/0.55)] px-4 py-3';

export function BriefingContent() {
  const t = useT();
  const fmt = useFmt();
  const id = useAppStore((s) => s.selectedCity);
  if (!id) return null;

  const c = CITY[id];
  const info = t.cities[id];
  const isHub = id === HUB;
  const route = isHub ? undefined : findRoute(HUB, id);
  const connections: CityId[] = routesOf(id).map((r) => (r.from === id ? r.to : r.from));
  const { selectCity, goHome, setBooking } = useAppStore.getState();

  const book = () => {
    setBooking(isHub ? { from: HUB } : { from: HUB, to: id });
    scrollToSection('booking');
    // Land the keyboard user on the next field they need.
    window.setTimeout(() => document.getElementById(isHub ? 'bk-to' : 'bk-date')?.focus({ preventScroll: true }), 650);
  };

  return (
    <div>
      <div className="px-4 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tele text-xs font-medium tracking-[0.14em] text-data">{id}</span>
          <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] text-dim">
            {c.intl ? t.briefing.international : t.briefing.domestic}
          </span>
          {isHub && <span className="rounded-full border border-primary/60 bg-primary/20 px-2 py-0.5 text-[11px] text-ink">{t.briefing.hub}</span>}
        </div>
        <h3 className="display mt-2 text-[2rem] font-extrabold leading-tight text-ink">{info.name}</h3>
        <p className="text-sm text-dim">{info.country}</p>
        <p className="tele mt-2 text-[11px] text-faint">
          {formatLat(c.lat)} · {formatLon(c.lon)} · ELEV {c.elevationM.toLocaleString('en-US')} M
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-px border-y border-line bg-line">
        <div className={CELL}>
          <dt className="label flex items-center gap-2">
            {t.briefing.weather}
            <span className="rounded border border-line-strong px-1 text-[9.5px] text-faint">{t.briefing.placeholder}</span>
          </dt>
          <dd className="mt-1.5">
            <span className="text-xl font-bold leading-none text-ink">{fmt(c.weather.tempC)}°</span>
            <span className="ms-2 text-[12.5px] text-dim">{t.briefing.conditions[c.weather.cond]}</span>
            <span className="mt-1 block text-xs text-faint">
              {t.briefing.wind} <span className="tele">{c.weather.windKmh} KM/H</span>
            </span>
          </dd>
        </div>
        <div className={CELL}>
          <dt className="label">{t.briefing.flightTime}</dt>
          <dd className="mt-1.5">
            {route ? (
              <>
                <span className="text-xl font-bold leading-none text-ink">{fmt(route.durationMin)}</span>
                <span className="ms-1.5 text-[12.5px] text-dim">{t.network.min}</span>
                <span className="mt-1 block text-xs text-faint">{t.briefing.fromTehran}</span>
              </>
            ) : (
              <>
                <span className="text-xl font-bold leading-none text-ink">{t.briefing.hub}</span>
                <span className="mt-1 block text-xs text-faint">{t.briefing.hubNote}</span>
              </>
            )}
          </dd>
        </div>
        <div className={CELL}>
          <dt className="label">{t.briefing.dailyFlights}</dt>
          <dd className="mt-1.5 text-xl font-bold leading-none text-ink">{fmt(dailyFlightsOf(id))}</dd>
        </div>
        <div className={CELL}>
          <dt className="label">{route ? t.briefing.distance : t.briefing.connections}</dt>
          <dd className="mt-1.5">
            <span className="text-xl font-bold leading-none text-ink">{fmt(route ? routeDistanceKm(route).toLocaleString('en-US') : connections.length)}</span>
            {route && <span className="ms-1.5 text-[12.5px] text-dim">{t.network.km}</span>}
          </dd>
        </div>
      </dl>

      <p className="px-4 pt-3.5 text-[14px] leading-[1.85] text-ink/85">{info.desc}</p>

      <div className="px-4 pt-3.5">
        <p className="label">{t.briefing.connections}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {connections.map((cid) => (
            <button
              key={cid}
              type="button"
              onClick={() => {
                selectCity(cid);
                tick('select');
              }}
              className="flex items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-[12px] text-dim transition-colors hover:border-data hover:text-ink"
            >
              <span className="tele text-[10px] text-data">{cid}</span>
              {t.cities[cid].name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <button type="button" className="btn btn-primary w-full" onClick={book}>
          {isHub ? t.briefing.bookFromHub : t.briefing.book}
        </button>
        <button type="button" className="btn btn-ghost w-full !min-h-10 !text-sm" onClick={goHome}>
          {t.briefing.back}
          <kbd>Esc</kbd>
        </button>
      </div>
    </div>
  );
}

/** Compact layouts: the briefing slides up as a bottom sheet. */
export function BriefingSheet() {
  const t = useT();
  const desktop = useIsDesktop();
  const city = useAppStore((s) => s.selectedCity);
  const section = useAppStore((s) => s.section);
  const open = !!city && !desktop && section === 'network';

  return (
    <div
      role="dialog"
      aria-label={t.briefing.label}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden',
        open ? 'translate-y-0' : 'pointer-events-none translate-y-[105%]',
      )}
    >
      <div className="hud-panel hud-scroll max-h-[68svh] overflow-y-auto !rounded-b-none !bg-[rgb(var(--c-surface-rgb)/0.94)]" data-in="true">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-[rgb(var(--c-surface-rgb)/0.96)] px-4 py-2.5">
          <span className="label">{t.briefing.label}</span>
          <span className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white/20" aria-hidden="true" />
          <button type="button" className="icon-btn !h-9" aria-label={t.briefing.close} onClick={() => useAppStore.getState().goHome()}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        {open && <BriefingContent />}
      </div>
    </div>
  );
}
