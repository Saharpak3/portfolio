import { useEffect, useState } from 'react';
import { useT } from '../i18n';
import { scrollToSection } from '../lib/scroll';
import { tick } from '../lib/sound';
import { useAccountStore } from '../store/useAccountStore';
import { SECTION_IDS, useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

function UtcClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="tele hidden px-2 text-[11px] text-dim xl:inline-block" aria-hidden="true">
      {now.toISOString().slice(11, 19)} <span className="text-faint">UTC</span>
    </span>
  );
}

const SoundIcon = ({ on }: { on: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" />
    {on ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
  </svg>
);
const LiteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8z" />
  </svg>
);

export function TopBar() {
  const t = useT();
  const section = useAppStore((s) => s.section);
  const sound = useAppStore((s) => s.sound);
  const lite = useAppStore((s) => s.lite);
  const lang = useAppStore((s) => s.lang);
  const webgl = useAppStore((s) => s.webgl);
  const currentUserEmail = useAccountStore((s) => s.currentUserEmail);
  const users = useAccountStore((s) => s.users);
  const openAccount = useAccountStore((s) => s.openModal);
  const user = users.find((u) => u.email.toLowerCase() === (currentUserEmail || '').toLowerCase()) || null;
  const fa = lang === 'fa';
  const labels = [t.nav.hero, t.nav.network, t.nav.cabin, t.nav.booking];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 p-3 lg:px-6">
      <div className="pe flex h-14 items-center gap-2 rounded-[14px] border border-line bg-[rgb(var(--c-surface-rgb)/0.62)] px-3 backdrop-blur-xl lg:px-4">
        <a href="#hero" onClick={(event) => { event.preventDefault(); scrollToSection('hero'); }}
          className="flex shrink-0 items-center rounded-md px-1 py-1">
          <img src={(process.env.NEXT_PUBLIC_AIR_BASE || '') + '/assets/velaryn-mark.svg'}
            alt={lang === 'fa' ? 'هواپیمایی وِلارین' : 'Velaryn Airways'} className="size-8" />
          <span className="ms-2 hidden text-sm font-bold text-primary-glow sm:inline">{t.brand.primary}</span>
        </a>

        <nav aria-label={t.nav.label} className="mx-auto hidden items-center gap-1 lg:flex">
          {SECTION_IDS.map((id, i) => {
            const active = section === id;
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => scrollToSection(id)}
                className={cn(
                  'relative flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] transition-colors',
                  active ? 'text-ink' : 'text-dim hover:text-ink',
                )}
              >
                <span className="tele text-[10px] text-data">0{i + 1}</span>
                {labels[i]}
                {active && <span aria-hidden="true" className="absolute inset-x-3 -bottom-[11px] h-px bg-primary shadow-[0_0_12px_var(--c-primary)]" />}
              </button>
            );
          })}
          <a href="#schedule" className="flex h-9 items-center rounded-lg px-2.5 text-[13px] text-dim transition-colors hover:text-ink">
            {fa ? 'برنامه پروازی' : 'Schedule'}
          </a>
          <a href="#tools" className="flex h-9 items-center rounded-lg px-2.5 text-[13px] text-dim transition-colors hover:text-ink">
            {fa ? 'استعلام بلیت' : 'PNR'}
          </a>
        </nav>

        <div className="ms-auto flex items-center gap-1 lg:ms-0">
          <UtcClock />
          <button
            type="button"
            className="icon-btn"
            aria-pressed={sound}
            aria-label={sound ? t.controls.soundOff : t.controls.soundOn}
            title={sound ? t.controls.soundOff : t.controls.soundOn}
            onClick={() => {
              useAppStore.getState().toggleSound();
              tick('select'); // audible confirmation when turning on
            }}
          >
            <SoundIcon on={sound} />
          </button>
          {webgl && (
            <button
              type="button"
              className="icon-btn"
              aria-pressed={lite}
              aria-label={t.controls.lite}
              title={`${t.controls.lite} — ${t.controls.liteHint}`}
              onClick={() => useAppStore.getState().setLite(!lite, true)}
            >
              <LiteIcon />
            </button>
          )}
          <button
            type="button"
            className="icon-btn font-semibold"
            lang={lang === 'fa' ? 'en' : 'fa'}
            aria-label={t.controls.switchLang}
            title={t.controls.switchLang}
            onClick={() => useAppStore.getState().setLang(lang === 'fa' ? 'en' : 'fa')}
          >
            <span className={lang === 'fa' ? 'font-mono text-xs' : 'text-sm'}>{t.controls.langShort}</span>
          </button>
          <button
            type="button"
            onClick={() => openAccount(user ? 'tickets' : 'login')}
            className="btn btn-ghost ms-1 !min-h-9 !px-3 !text-[12.5px]"
            aria-label={user ? (fa ? 'حساب کاربری' : 'Account') : fa ? 'ورود / ثبت‌نام' : 'Sign in'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20a8 8 0 0 1 16 0" />
            </svg>
            <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : fa ? 'ورود' : 'Sign in'}</span>
          </button>
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('booking');
            }}
            className="btn btn-primary ms-1 hidden !min-h-9 !px-4 !text-[13px] sm:inline-flex"
          >
            {t.nav.book}
          </a>
        </div>
      </div>
    </header>
  );
}
