import { GLOBE } from '../config/tunables';
import { useEffect, useRef } from 'react';
import { useT } from '../i18n';
import { formatLat, formatLon, wrapLon } from '../lib/geo';
import { rig } from '../scene/rig';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';
import { Switch } from './ui';

export function Footer() {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const digits = useAppStore((s) => s.persianDigits);
  const lite = useAppStore((s) => s.lite);
  const sound = useAppStore((s) => s.sound);
  const webgl = useAppStore((s) => s.webgl);
  const { setLang, togglePersianDigits, setLite, toggleSound } = useAppStore.getState();
  const k = t.network.keys;

  return (
    <footer className="relative z-10 border-t border-line bg-base px-4 py-12 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 rotate-45 bg-primary" />
            <span className="text-lg font-extrabold">{t.brand.primary}</span>
            <span className={cn('text-faint', lang === 'fa' ? 'font-mono text-[10px] tracking-[0.2em]' : 'text-xs')}>{t.brand.secondary}</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-dim">{t.footer.disclaimer}</p>

          <h2 className="label mt-7">{t.footer.shortcuts}</h2>
          <ul className="mt-3 grid max-w-sm grid-cols-2 gap-2 text-xs text-dim">
            <li className="flex items-center gap-1.5"><kbd>←</kbd><kbd>→</kbd><kbd>A</kbd><kbd>D</kbd> {k.rotate}</li>
            <li className="flex items-center gap-1.5"><kbd>W</kbd><kbd>S</kbd> {k.tilt}</li>
            <li className="flex items-center gap-1.5"><kbd>Esc</kbd> {k.overview}</li>
            <li className="flex items-center gap-1.5"><kbd>1</kbd>–<kbd>4</kbd> {k.sections}</li>
          </ul>
        </div>

        <div>
          <h2 className="label">{t.footer.contact}</h2>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="text-xs text-faint">{t.footer.phone}</dt>
              <dd><a className="tele text-ink hover:text-data" href="tel:+982100000000">+98 21 0000 0000</a></dd>
            </div>
            <div>
              <dt className="text-xs text-faint">{t.footer.email}</dt>
              <dd><a className="tele text-ink hover:text-data" href="mailto:saharpak3@gmail.com">saharpak3@gmail.com</a></dd>
            </div>
            <div>
              <dd className="text-dim">{t.footer.address}</dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-dim">
            <a href="#booking" className="hover:text-primary-glow">{lang === 'fa' ? 'خرید بلیت' : 'Book flight'}</a>
            <a href="#schedule" className="hover:text-primary-glow">{lang === 'fa' ? 'برنامه پروازی' : 'Schedule'}</a>
            <a href="#tools" className="hover:text-primary-glow">{lang === 'fa' ? 'استعلام و استرداد' : 'PNR & Refunds'}</a>
            <a href="#services" className="hover:text-primary-glow">{lang === 'fa' ? 'خدمات ویژه' : 'Services'}</a>
            <a href="#hub" className="hover:text-primary-glow">{lang === 'fa' ? 'آژانس‌ها و اخبار' : 'Agencies & News'}</a>
          </div>
        </div>

        <div>
          <h2 className="label">{t.footer.preferences}</h2>
          <div className="mt-3 flex gap-1.5 rounded-[10px] border border-line p-1" role="group" aria-label={t.controls.language}>
            {(['fa', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={cn(
                  'h-10 flex-1 rounded-[7px] text-sm font-medium transition-colors focus-visible:-outline-offset-2',
                  lang === l ? 'bg-primary/25 text-ink shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--c-primary)_70%,transparent)]' : 'text-dim hover:text-ink',
                )}
              >
                {l === 'fa' ? 'فارسی' : 'English'}
              </button>
            ))}
          </div>
          <div className="mt-2 divide-y divide-line">
            <Switch checked={digits && lang === 'fa'} onChange={togglePersianDigits} label={t.controls.digits} disabled={lang !== 'fa'} />
            {webgl && <Switch checked={lite} onChange={() => setLite(!lite, true)} label={t.controls.lite} hint={t.controls.liteHint} />}
            <Switch checked={sound} onChange={toggleSound} label={t.controls.sound} />
          </div>
        </div>
      </div>
      <p className="tele mx-auto mt-10 block max-w-6xl border-t border-line pt-5 text-[10px] tracking-[0.14em] text-faint">
        {lang === 'fa' ? 'وِلارین · بازطراحی مستقل پورتفولیو' : 'VELARYN AIRWAYS · INDEPENDENT PORTFOLIO REDESIGN'}
      </p>
    </footer>
  );
}

/** Fixed corner read-out of the camera's view (decorative, updated outside React). */
export function ViewReadout() {
  const t = useT();
  const section = useAppStore((s) => s.section);
  const webgl = useAppStore((s) => s.webgl);
  const ref = useRef<HTMLSpanElement>(null);
  const visible = webgl && (section === 'hero' || section === 'network');

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => {
      if (!ref.current) return;
      const range = Math.round((Math.max(0, rig.dist - GLOBE.radius) / GLOBE.radius) * 6371);
      ref.current.textContent = `VIEW ${formatLat(rig.cLat)} ${formatLon(wrapLon(rig.cLon))} · RNG ${range.toLocaleString('en-US')} KM`;
    }, 200);
    return () => window.clearInterval(id);
  }, [visible]);

  if (!visible) return null;
  return (
    <div className="pointer-events-none fixed bottom-2.5 start-6 z-20 hidden lg:block" aria-hidden="true" title={t.a11y.viewReadout}>
      <span ref={ref} className="tele text-[10px] tracking-[0.12em] text-faint" />
    </div>
  );
}
