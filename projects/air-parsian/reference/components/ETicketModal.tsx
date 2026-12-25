import { useEffect } from 'react';
import { EXTRA_SERVICE_MAP, formatMoney } from '../data/airline';
import { useFmt, useT } from '../i18n';
import { useAccountStore } from '../store/useAccountStore';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

function Barcode({ code }: { code: string }) {
  // Deterministic decorative barcode bars from PNR string
  const bars: number[] = [];
  for (let i = 0; i < 42; i++) {
    const ch = code.charCodeAt(i % code.length);
    bars.push(((ch + i * 7) % 3) + 1);
  }
  return (
    <div className="flex h-12 items-end justify-center gap-[2px] rounded-lg bg-white px-3 py-2" aria-hidden="true">
      {bars.map((w, i) => (
        <span
          key={i}
          className="block h-full bg-[#17191b]"
          style={{ width: `${w * 1.4}px`, opacity: i % 5 === 0 ? 0.45 : 1 }}
        />
      ))}
    </div>
  );
}

export function ETicketModal() {
  const pnr = useAccountStore((s) => s.activeETicketPnr);
  const ticket = useAccountStore((s) => (pnr ? s.tickets.find((t) => t.pnr === pnr) : undefined));
  const close = () => useAccountStore.getState().openETicket(null);
  const lang = useAppStore((s) => s.lang);
  const persianDigits = useAppStore((s) => s.persianDigits);
  const t = useT();
  const fmt = useFmt();
  const fa = lang === 'fa';

  useEffect(() => {
    if (!ticket) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ticket]);

  if (!ticket) return null;

  const cancelled = ticket.status === 'cancelled';

  return (
    <div
      className="pe fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={fa ? 'بلیت الکترونیک و کارت پرواز' : 'e-Ticket & Boarding Pass'}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="hud-scroll max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-[18px] border border-line-strong bg-[#1b1e21] shadow-[0_32px_90px_rgb(0_0_0/0.85)]">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src={(process.env.NEXT_PUBLIC_AIR_BASE || '') + '/assets/velaryn-mark.svg'}
              alt="Velaryn Airways"
              className="size-7"
            />
            <div>
              <p className="text-sm font-bold text-ink">{fa ? 'بلیت الکترونیک و کارت پرواز' : 'e-Ticket & Boarding Pass'}</p>
              <p className="tele text-[10px] text-dim">PNR · {ticket.pnr}</p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={close} aria-label={fa ? 'بستن' : 'Close'}>
            ✕
          </button>
        </div>

        {/* Pass card */}
        <div className="p-5 sm:p-6">
          <div className="overflow-hidden rounded-[16px] border border-line-strong bg-[linear-gradient(155deg,#23272b_0%,#191c1f_100%)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-line-strong px-5 py-4">
              <div>
                <p className="label">{fa ? 'پرواز' : 'Flight'}</p>
                <p className="tele mt-1 text-xl font-bold text-primary-glow">{ticket.flightNo}</p>
              </div>
              <div className="flex items-center gap-4" dir="ltr">
                <div className="flex flex-col items-center">
                  <p className="tele block text-2xl font-extrabold text-ink">{ticket.from}</p>
                  <p className="tele block text-xs text-dim">{ticket.dep}</p>
                </div>
                <div className="flex flex-col items-center px-2">
                  <span className="tele block text-[10px] text-dim">{fmt(ticket.durationMin)} {t.network.min}</span>
                  <span className="mt-1 flex items-center gap-1.5 text-primary">
                    <span className="h-px w-8 bg-primary/60" />
                    ✈
                    <span className="h-px w-8 bg-primary/60" />
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <p className="tele block text-2xl font-extrabold text-ink">{ticket.to}</p>
                  <p className="tele block text-xs text-dim">{ticket.arr}</p>
                </div>
              </div>
              <span
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold',
                  cancelled
                    ? 'border-danger/50 bg-danger/10 text-danger'
                    : 'border-primary/50 bg-primary/15 text-primary-glow',
                )}
              >
                {cancelled ? (fa ? 'لغو و مسترد شده' : 'Cancelled & Refunded') : fa ? 'تأیید شده' : 'Confirmed'}
              </span>
            </div>

            <div className="grid gap-4 px-5 py-5 sm:grid-cols-4">
              <div>
                <p className="label">{fa ? 'تاریخ پرواز' : 'Date'}</p>
                <p className="tele mt-1 text-sm font-semibold text-ink">{ticket.date}</p>
              </div>
              <div>
                <p className="label">{fa ? 'کلاس کابین' : 'Cabin'}</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {ticket.cabinClass === 'business' ? (fa ? 'بیزینس' : 'Business') : fa ? 'اکونومی' : 'Economy'}
                </p>
              </div>
              <div>
                <p className="label">{fa ? 'صندلی‌ها' : 'Seats'}</p>
                <p className="tele mt-1 text-sm font-semibold text-primary-glow">{ticket.seats.join(', ')}</p>
              </div>
              <div>
                <p className="label">{fa ? 'مبلغ کل' : 'Total paid'}</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {formatMoney(fa ? ticket.totalToman : ticket.totalUsd, lang, persianDigits)}
                </p>
              </div>
            </div>

            <div className="border-t border-line px-5 py-4">
              <p className="label mb-2">{fa ? 'مسافران' : 'Passengers'}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {ticket.passengers.map((p, idx) => (
                  <li key={p.id} className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-3 py-2 text-xs">
                    <span className="font-semibold text-ink">{p.fullName}</span>
                    <span className="tele text-dim">{ticket.seats[idx] ?? '—'} · {p.docNumber}</span>
                  </li>
                ))}
              </ul>
            </div>

            {ticket.extras.length > 0 && (
              <div className="border-t border-line px-5 py-3.5">
                <p className="label mb-2">{fa ? 'خدمات اضافی فعال' : 'Included add-ons'}</p>
                <div className="flex flex-wrap gap-2">
                  {ticket.extras.map((id) => {
                    const srv = EXTRA_SERVICE_MAP[id as keyof typeof EXTRA_SERVICE_MAP];
                    if (!srv) return null;
                    return (
                      <span key={id} className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-1 text-[11px] text-primary-glow">
                        {fa ? srv.titleFa : srv.titleEn}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="border-t border-dashed border-line-strong bg-white/[0.02] px-5 py-4">
              <Barcode code={ticket.pnr + ticket.flightNo} />
              <p className="tele mt-2 block text-center text-[10px] tracking-[0.2em] text-dim">
                {ticket.pnr} · {ticket.from}-{ticket.to} · {ticket.tripType === 'roundTrip' ? 'RT' : 'OW'}
              </p>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-dim">
            {fa
              ? 'این بلیت الکترونیک صرفاً برای نمایش در نسخهٔ دمو صادر شده و اعتبار پرواز واقعی ندارد.'
              : 'This demo e-Ticket is issued for portfolio simulation only and is not valid for actual travel.'}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
            <button type="button" className="btn btn-ghost !min-h-10 !text-sm" onClick={() => window.print()}>
              {fa ? 'چاپ بلیت' : 'Print pass'}
            </button>
            <button type="button" className="btn btn-primary !min-h-10 !text-sm" onClick={close}>
              {fa ? 'بستن' : 'Done'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
