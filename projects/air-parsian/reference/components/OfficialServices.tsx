import type { PointerEvent } from 'react';
import { useAppStore } from '../store/useAppStore';

const services = [
  ['#hero', 'نمای زمین', 'Earth overview', 'کرهٔ زمین را از مدار ببینید.', 'View the Earth from orbit.'],
  ['#network', 'شبکهٔ مسیرها', 'Route network', 'روی نقشه مقصدی را برای بررسی انتخاب کنید.', 'Pick a destination to explore its route.'],
  ['#cabin', 'کابین سه‌بعدی', '3D cabin', 'زاویهٔ کابین را با کشیدن تغییر دهید.', 'Drag to change the cabin viewing angle.'],
  ['#booking', 'رزرو آزمایشی', 'Demo booking', 'مسیر و تاریخ را در فرم آزمایشی انتخاب کنید.', 'Select a route and date in the demo booking form.'],
];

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
  return (
    <section className="official-services pe mx-auto max-w-6xl px-6 py-24" aria-labelledby="official-services-title">
      <h2 className="display mb-8 text-3xl font-bold" id="official-services-title">{fa ? 'امکانات وِلارین' : 'Explore Velaryn Airways'}</h2>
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
      <p className="mt-8 text-sm text-dim">{fa ? 'وِلارین یک برند خیالی برای این نمونه‌کار است. پروازها و رزرو شبیه‌سازی شده‌اند.' : 'Velaryn Airways is a fictional portfolio brand. Flights and bookings are simulated.'}</p>
    </section>
  );
}
