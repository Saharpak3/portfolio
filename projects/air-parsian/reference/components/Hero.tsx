import type { CSSProperties } from 'react';
import { CITIES } from '../data/cities';
import { ON_TIME_PCT } from '../data/flights';
import { ROUTES, TOTAL_DAILY } from '../data/routes';
import { useT } from '../i18n';
import { scrollToSection } from '../lib/scroll';
import { CountUp } from './ui';

const delay = (i: number) => ({ '--i': i }) as CSSProperties;

export function Hero() {
  const t = useT();
  const stats = [
    { value: CITIES.length, label: t.hero.stats.destinations },
    { value: ROUTES.length, label: t.hero.stats.routes },
    { value: TOTAL_DAILY, label: t.hero.stats.daily },
    { value: ON_TIME_PCT, label: t.hero.stats.onTime, suffix: '%' },
  ];

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col justify-end px-5 pb-8 pt-24 lg:justify-center lg:px-14 lg:pb-16">
      <div className="hero-scrim" aria-hidden="true" />

      <div className="relative max-w-[35rem]">
        <p className="reveal flex items-center gap-3" style={delay(0)}>
          <span className="live-dot" aria-hidden="true" />
          <span className="label">{t.hero.eyebrow}</span>
          <span className="tele text-[10px] tracking-[0.16em] text-faint" aria-hidden="true">
            SYS·ONLINE
          </span>
        </p>

        <h1 id="hero-title" className="display reveal mt-4 text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[1.18]" style={delay(1)}>
          <span className="glitch-once block">{t.hero.title1}</span>
          <span className="block text-primary-glow">{t.hero.title2}</span>
        </h1>

        <p className="reveal mt-5 max-w-md text-base leading-[1.9] text-dim lg:text-[17px]" style={delay(2)}>
          {t.hero.body}
        </p>

        <div className="reveal mt-7 flex flex-wrap gap-3" style={delay(3)}>
          <button type="button" className="btn btn-primary" onClick={() => scrollToSection('network')}>
            {t.hero.explore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => scrollToSection('booking')}>
            {t.hero.book}
          </button>
        </div>

        <dl className="reveal mt-9 grid max-w-md grid-cols-4 gap-3 border-t border-line pt-5" style={delay(4)}>
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1.5">
              <dt className="label">{s.label}</dt>
              <dd className="text-2xl font-bold leading-none text-ink lg:text-[1.7rem]">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="reveal relative mt-6 text-xs text-faint lg:absolute lg:bottom-6 lg:end-14 lg:mt-0" style={delay(5)}>
        {t.hero.concept}
      </p>
      <div className="scroll-hint label absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden="true">
        {t.hero.scroll}
      </div>
    </section>
  );
}
