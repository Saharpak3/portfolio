import { useState, type PointerEvent } from 'react';
import { SIGNATURE_SERVICES, type SignatureServiceItem } from '../data/airline';
import { useAppStore } from '../store/useAppStore';

const services = [
  ['#hero', 'نمای زمین', 'Earth overview', 'کرهٔ زمین را از مدار ببینید.', 'View the Earth from orbit.'],
  ['#network', 'شبکهٔ مسیرها', 'Route network', 'روی نقشه مقصدی را برای بررسی انتخاب کنید.', 'Pick a destination to explore its route.'],
  ['#cabin', 'کابین سه‌بعدی', '3D cabin', 'زاویهٔ کابین را با کشیدن تغییر دهید.', 'Drag to change the cabin viewing angle.'],
  ['#booking', 'رزرو آزمایشی', 'Demo booking', 'مسیر و تاریخ را در فرم آزمایشی انتخاب کنید.', 'Select a route and date in the demo booking form.'],
];

function ServiceIcon({ type }: { type: SignatureServiceItem['icon'] }) {
  const props = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (type) {
    case 'home': return <svg {...props}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9 20v-6h6v6" /></svg>;
    case 'bolt': return <svg {...props}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>;
    case 'car': return <svg {...props}><path d="M5 16h14M4 16v-3l2-5h12l2 5v3" /><circle cx="7.5" cy="17.5" r="1.5" /><circle cx="16.5" cy="17.5" r="1.5" /></svg>;
    case 'seat': return <svg {...props}><path d="M7 4v9a3 3 0 0 0 3 3h6" /><path d="M7 11h6" /><path d="M14 16l2 5" /><path d="M9 16v5" /></svg>;
    case 'bag': return <svg {...props}><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /><path d="M9 12h6" /></svg>;
    case 'shield': return <svg {...props}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" /><path d="m9 12 2 2 4-4" /></svg>;
  }
}

function tilt(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const card = event.currentTarget;
  const frame = card.parentElement;
  if (!frame) return;
  const { left, top, width, height } = frame.getBoundingClientRect();
  const x = (event.clientX - left) / width;
  const y = (event.clientY - top) / height;
  card.style.setProperty('--service-x', `${x * 100}%`);
  card.style.setProperty('--service-y', `${y * 100}%`);
  card.style.setProperty('--service-rx', `${(0.5 - y) * 10}deg`);
  card.style.setProperty('--service-ry', `${(x - 0.5) * 10}deg`);
}

export function OfficialServices() {
  const fa = useAppStore(state => state.lang) === 'fa';
  const [selected, setSelected] = useState<SignatureServiceItem | null>(null);

  return (
    <section id="services" className="official-services pe mx-auto max-w-6xl px-6 py-20" aria-labelledby="official-services-title">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="tele text-xs font-medium text-data">07</span>
            <span className="h-px w-10 bg-line-strong" />
          </div>
          <h2 className="display mt-2 text-3xl font-bold" id="official-services-title">
            {fa ? 'امکانات وِلارین' : 'Explore Velaryn Airways'}
          </h2>
        </div>
      </div>

      {/* Existing 4 interactive 3D-section cards preserved */}
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map(([path, nameFa, nameEn, descFa, descEn]) => (
          <div key={path} className="service-card-frame">
            <a className="service-card" href={path}
              onPointerMove={tilt} onPointerLeave={event => event.currentTarget.removeAttribute('style')}>
              <div className="service-card-content">
                <h3 className="text-xl font-bold text-primary">{fa ? nameFa : nameEn}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{fa ? descFa : descEn}</p>
                <span className="service-card-link" aria-hidden="true">
                  {fa ? 'مشاهدهٔ بخش' : 'Explore section'} <span className="service-card-arrow">↗</span>
                </span>
              </div>
            </a>
          </div>
        ))}
      </div>

      {/* Expanded Air Parsiana-inspired signature passenger services */}
      <div className="mt-16 border-t border-line pt-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="display text-2xl font-extrabold text-ink">
              {fa ? 'خدمات ویژه مسافران' : 'Signature passenger services'}
            </h3>
            <p className="mt-1 text-sm text-dim">
              {fa
                ? 'خدماتی که یک ایرلاین کامل از لحظه رزرو تا تحویل بار در مقصد ارائه می‌دهد.'
                : 'End-to-end travel services from doorstep check-in to priority arrival.'}
            </p>
          </div>
          <a href="#booking" className="text-xs font-semibold text-primary-glow underline-offset-4 hover:underline">
            {fa ? 'افزودن حین خرید بلیت ↗' : 'Add during booking ↗'}
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_SERVICES.map((srv) => (
            <button
              key={srv.id}
              type="button"
              onClick={() => setSelected(srv)}
              className="group flex flex-col items-start rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.5)] p-5 text-start transition-all hover:border-primary/50 hover:bg-[rgb(var(--c-surface-rgb)/0.85)]"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="grid size-10 place-items-center rounded-xl border border-primary/35 bg-primary/10 text-primary-glow">
                  <ServiceIcon type={srv.icon} />
                </span>
                <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-[10.5px] text-dim">
                  {fa ? srv.tagFa : srv.tagEn}
                </span>
              </div>
              <h4 className="mt-4 text-base font-bold text-ink group-hover:text-primary-glow">
                {fa ? srv.titleFa : srv.titleEn}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-dim">
                {fa ? srv.shortFa : srv.shortEn}
              </p>
              <span className="mt-4 text-xs font-semibold text-primary-glow">
                {fa ? 'جزئیات بیشتر ↗' : 'Learn more ↗'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-10 text-sm text-dim">
        {fa ? 'وِلارین یک برند خیالی برای این نمونه‌کار است. پروازها و رزرو شبیه‌سازی شده‌اند.' : 'Velaryn Airways is a fictional portfolio brand. Flights and bookings are simulated.'}
      </p>

      {selected && (
        <div
          className="pe fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
        >
          <div className="w-full max-w-lg rounded-[16px] border border-line-strong bg-[#1b1e21] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-primary/40 bg-primary/15 text-primary-glow">
                  <ServiceIcon type={selected.icon} />
                </span>
                <div>
                  <span className="text-[11px] text-primary-glow">{fa ? selected.tagFa : selected.tagEn}</span>
                  <h3 className="text-lg font-extrabold text-ink">{fa ? selected.titleFa : selected.titleEn}</h3>
                </div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelected(null)}>✕</button>
            </div>
            <p className="mt-4 text-sm leading-8 text-dim">{fa ? selected.detailFa : selected.detailEn}</p>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="btn btn-ghost !min-h-10 !text-sm" onClick={() => setSelected(null)}>
                {fa ? 'بستن' : 'Close'}
              </button>
              <a
                href="#booking"
                onClick={() => setSelected(null)}
                className="btn btn-primary !min-h-10 !text-sm"
              >
                {fa ? 'رزرو همراه پرواز' : 'Book with flight'}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
