import { useMemo, useState } from 'react';
import { CITY } from '../data/cities';
import { FLIGHTS, type FlightStatus } from '../data/flights';
import { ROUTE } from '../data/routes';
import { useFmt, useT } from '../i18n';
import { formatHM } from '../lib/geo';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';
import { StatusChip } from './ui';

const DEP_MINUTES = [395, 450, 520, 610, 685, 745, 830, 915, 1020, 1110, 1185];

export function FlightSchedule() {
  const t = useT();
  const fmt = useFmt();
  const lang = useAppStore((s) => s.lang);
  const fa = lang === 'fa';

  const [scope, setScope] = useState<'all' | 'domestic' | 'intl'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | FlightStatus>('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    return FLIGHTS.map((f, idx) => {
      const route = ROUTE[f.routeId];
      const from = f.reverse ? route.to : route.from;
      const to = f.reverse ? route.from : route.to;
      const isIntl = !!(CITY[from].intl || CITY[to].intl);
      const depMin = DEP_MINUTES[idx % DEP_MINUTES.length];
      const arrMin = (depMin + route.durationMin) % 1440;
      return {
        ...f,
        from,
        to,
        isIntl,
        dep: formatHM(depMin),
        arr: formatHM(arrMin),
        durationMin: route.durationMin,
      };
    }).filter((r) => {
      if (scope === 'domestic' && r.isIntl) return false;
      if (scope === 'intl' && !r.isIntl) return false;
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      const q = query.trim().toLowerCase();
      if (q) {
        const hay = `${r.id} ${r.from} ${r.to} ${t.cities[r.from].name} ${t.cities[r.to].name} ${r.aircraft}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [scope, statusFilter, query, t.cities]);

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-title"
      className="pe relative border-t border-line bg-[rgb(var(--c-base-rgb)/0.92)] px-4 py-14 backdrop-blur-md lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="tele text-xs font-medium text-data">05</span>
              <span className="h-px w-10 bg-line-strong" />
            </div>
            <h2 id="schedule-title" className="display mt-2 text-2xl font-extrabold lg:text-[2rem]">
              {fa ? 'برنامه پروازی و وضعیت لحظه‌ای' : 'Flight schedule & live status'}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-dim">
              {fa
                ? 'برنامهٔ روزانهٔ پروازهای داخلی و بین‌المللی وِلارین با امکان جستجو بر اساس شماره پرواز، شهر یا وضعیت.'
                : 'Daily domestic and regional departures with live operational status and instant filtering.'}
            </p>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 text-xs text-dim">
            <span className="live-dot" aria-hidden="true" />
            {fa ? 'به‌روزرسانی نمایشی' : 'Simulated live feed'}
          </span>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.55)] p-3.5">
          <div className="flex gap-1 rounded-lg border border-line p-1" role="group" aria-label={fa ? 'نوع پرواز' : 'Scope'}>
            {(
              [
                ['all', fa ? 'همه' : 'All'],
                ['domestic', fa ? 'داخلی' : 'Domestic'],
                ['intl', fa ? 'خارجی' : 'International'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={scope === id}
                onClick={() => setScope(id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-semibold transition-colors',
                  scope === id ? 'bg-primary/25 text-primary-glow' : 'text-dim hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-line p-1" role="group" aria-label={fa ? 'وضعیت' : 'Status'}>
            {(
              [
                ['all', fa ? 'همه وضعیت‌ها' : 'All status'],
                ['onTime', t.status.onTime],
                ['boarding', t.status.boarding],
                ['delayed', t.status.delayed],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={statusFilter === id}
                onClick={() => setStatusFilter(id)}
                className={cn(
                  'rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                  statusFilter === id ? 'bg-white/10 text-ink' : 'text-dim hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="field !min-h-10 min-w-[200px] flex-1 text-sm"
            placeholder={fa ? 'جستجوی شماره پرواز یا شهر (مثلاً PA 214 یا دبی)...' : 'Search flight no. or city (e.g. PA 214, Dubai)...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="hud-scroll mt-4 overflow-x-auto rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.45)]">
          <table className="w-full min-w-[680px] text-start text-sm">
            <thead>
              <tr className="border-b border-line bg-white/[0.02] text-xs text-dim">
                <th className="px-4 py-3 text-start font-medium">{fa ? 'پرواز' : 'Flight'}</th>
                <th className="px-4 py-3 text-start font-medium">{fa ? 'مسیر' : 'Route'}</th>
                <th className="px-4 py-3 text-start font-medium">{fa ? 'خروج / ورود' : 'Dep / Arr'}</th>
                <th className="px-4 py-3 text-start font-medium">{fa ? 'مدت' : 'Duration'}</th>
                <th className="px-4 py-3 text-start font-medium">{fa ? 'ناوگان' : 'Aircraft'}</th>
                <th className="px-4 py-3 text-start font-medium">{fa ? 'گیت' : 'Gate'}</th>
                <th className="px-4 py-3 text-start font-medium">{fa ? 'وضعیت' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm text-dim">
                    {fa ? 'پروازی با این فیلتر یافت نشد.' : 'No flights match your current filters.'}
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-4 py-3.5">
                      <span className="tele font-bold text-primary-glow">{r.id}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-ink">
                          {t.cities[r.from].name} → {t.cities[r.to].name}
                        </span>
                        <span className="tele text-[11px] text-dim">{r.from}-{r.to}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="tele text-ink">{r.dep}</span>
                      <span className="mx-1.5 text-dim">→</span>
                      <span className="tele text-dim">{r.arr}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-dim">
                      {fmt(r.durationMin)} {t.network.min}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="tele text-xs text-dim">{r.aircraft}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="tele text-xs text-ink">{r.gate || (r.isIntl ? 'I-4' : 'D-2')}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <StatusChip status={r.status} />
                        {r.delayMin && (
                          <span className="text-[11px] text-danger">+{fmt(r.delayMin)} {t.network.min}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
