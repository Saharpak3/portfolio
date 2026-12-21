/** HUD primitives: glass panel, status chip, ring gauge, compass, count-up. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { FlightStatus } from '../data/flights';
import { useInView } from '../hooks';
import { useT } from '../i18n';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

interface PanelProps {
  label?: string;
  /** Small Latin code shown at the end of the header (e.g. "NET-01"). */
  code?: string;
  tone?: 'default' | 'alert';
  /** Mouse-parallax depth in px. */
  depth?: number;
  actions?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
  role?: string;
  ariaLabel?: string;
}

/** Glass HUD panel with boot-in animation and mouse parallax. */
export function Panel({ label, code, tone = 'default', depth = 8, actions, className, bodyClassName, children, role, ariaLabel }: PanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={cn('parallax pe', className)} style={{ '--depth': depth } as CSSProperties}>
      <section
        className={cn('hud-panel', tone === 'alert' && 'hud-panel--alert', bodyClassName)}
        data-in={inView}
        role={role}
        aria-label={ariaLabel ?? label}
      >
        {label && (
          <header className="hud-head">
            <h3 className="label flex items-center gap-2">{label}</h3>
            <div className="flex items-center gap-2">
              {code && <span className="tele text-[10px] text-faint">{code}</span>}
              {actions}
            </div>
          </header>
        )}
        {children}
      </section>
    </div>
  );
}

export function StatusChip({ status }: { status: FlightStatus }) {
  const t = useT();
  return <span className={`chip chip--${status}`}>{t.status[status]}</span>;
}

interface GaugeProps {
  /** 0..1 */
  value: number;
  display: string;
  unit: string;
  label: string;
  tone?: 'data' | 'primary';
}

/** 270° ring gauge. The numerals stay Latin/LTR (telemetry). */
export function RingGauge({ value, display, unit, label, tone = 'data' }: GaugeProps) {
  const r = 31;
  const c = 2 * Math.PI * r;
  const sweep = c * 0.75;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative size-[86px]">
        <svg viewBox="0 0 80 80" className="size-full rotate-[135deg]" aria-hidden="true">
          <circle cx="40" cy="40" r={r} fill="none" stroke="var(--c-line-strong)" strokeWidth="3" strokeDasharray={`${sweep} ${c}`} strokeLinecap="round" />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke={tone === 'data' ? 'var(--c-data)' : 'var(--c-primary-glow)'}
            strokeWidth="3"
            strokeDasharray={`${sweep * v} ${c}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.4s ease', filter: 'drop-shadow(0 0 4px currentColor)' }}
          />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <span className="tele text-[13px] font-bold leading-none text-ink">{display}</span>
          <span className="tele mt-1 text-[9px] leading-none tracking-widest text-faint">{unit}</span>
        </div>
      </div>
      <span className="label">{label}</span>
    </div>
  );
}

export function Compass({ heading, label }: { heading: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative size-[86px]">
        <svg viewBox="0 0 80 80" className="size-full" aria-hidden="true">
          <circle cx="40" cy="40" r="31" fill="none" stroke="var(--c-line-strong)" strokeWidth="1" />
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="40"
              y1={i % 3 === 0 ? 6 : 8}
              x2="40"
              y2="12"
              stroke={i === 0 ? 'var(--c-primary-glow)' : 'var(--c-text-faint)'}
              strokeWidth={i % 3 === 0 ? 1.5 : 1}
              transform={`rotate(${i * 30} 40 40)`}
            />
          ))}
          <g transform={`rotate(${heading} 40 40)`}>
            <path d="M40 15 L44 27 L40 24.5 L36 27 Z" fill="var(--c-data)" />
          </g>
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <span className="tele text-[13px] font-bold leading-none text-ink">{String(Math.round(heading) % 360).padStart(3, '0')}°</span>
          <span className="tele mt-1 text-[9px] leading-none tracking-widest text-faint">HDG</span>
        </div>
      </div>
      <span className="label">{label}</span>
    </div>
  );
}

/** Counts up once when visible (and after boot). Instant with reduced motion. */
export function CountUp({ value, suffix = '', duration = 1500, className }: { value: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const booted = useAppStore((s) => s.booted);
  const reduced = useAppStore((s) => s.reducedMotion);
  const [n, setN] = useState(0);
  const run = inView && booted;

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = reduced ? 1 : Math.min(1, (now - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, value, duration, reduced]);

  return (
    <span ref={ref} className={cn('tele', className)}>
      {n}
      {suffix}
    </span>
  );
}

export function SectionHeading({ index, id, title, body }: { index: string; id: string; title: string; body: string }) {
  return (
    <div className="max-w-sm">
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="tele text-xs font-medium text-data">{index}</span>
        <span className="h-px w-10 bg-line-strong" />
      </div>
      <h2 id={id} className="display mt-2 text-2xl font-extrabold leading-snug lg:text-[2rem]">
        {title}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-dim">{body}</p>
    </div>
  );
}

/** Accessible on/off switch used in the footer preferences. */
export function Switch({ checked, onChange, label, hint, disabled }: { checked: boolean; onChange: () => void; label: string; hint?: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className="group flex w-full items-center justify-between gap-4 rounded-lg py-2 text-start disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span>
        <span className="block text-sm text-ink">{label}</span>
        {hint && <span className="block text-xs text-faint">{hint}</span>}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full border transition-colors',
          checked ? 'border-data/60 bg-data/20' : 'border-line-strong bg-white/5',
        )}
      >
        <span
          className={cn(
            'absolute top-1/2 size-4 -translate-y-1/2 rounded-full transition-all',
            checked ? 'start-[22px] bg-data shadow-[0_0_10px_var(--c-data)]' : 'start-1 bg-dim',
          )}
        />
      </span>
    </button>
  );
}
