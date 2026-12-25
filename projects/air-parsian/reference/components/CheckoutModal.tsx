import { useEffect, useMemo, useState } from 'react';
import { EXTRA_SERVICES, formatMoney } from '../data/airline';
import type { CabinClass } from '../data/cabin';
import type { CityId } from '../data/cities';
import { useAccountStore, type PassengerEntry, type TicketRecord } from '../store/useAccountStore';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

export interface CheckoutFlight {
  flightNo: string;
  from: CityId;
  to: CityId;
  date: string;
  returnDate?: string;
  tripType: 'oneWay' | 'roundTrip';
  dep: string;
  arr: string;
  durationMin: number;
  cabinClass: CabinClass;
  pax: number;
  unitToman: number;
  unitUsd: number;
}

const OCCUPIED_SEATS = new Set(['1B', '2C', '4A', '4B', '5E', '6D', '7F', '8C', '9B']);
const BIZ_ROWS = [1, 2];
const BIZ_COLS = ['A', 'B', 'C', 'D'];
const ECO_ROWS = [4, 5, 6, 7, 8, 9];
const ECO_COLS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function CheckoutModal({ flight, onClose }: { flight: CheckoutFlight | null; onClose: () => void }) {
  const lang = useAppStore((s) => s.lang);
  const persianDigits = useAppStore((s) => s.persianDigits);
  const fa = lang === 'fa';

  const currentUserEmail = useAccountStore((s) => s.currentUserEmail);
  const users = useAccountStore((s) => s.users);
  const savedPassengers = useAccountStore((s) => s.savedPassengers);
  const { addTicket, openModal, openETicket } = useAccountStore.getState();

  const user = users.find((u) => u.email.toLowerCase() === (currentUserEmail || '').toLowerCase()) || null;

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [passengers, setPassengers] = useState<PassengerEntry[]>([]);
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [seats, setSeats] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [cardNumber, setCardNumber] = useState('6037 9971 2234 5510');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('482');
  const [error, setError] = useState('');
  const [issuedTicket, setIssuedTicket] = useState<TicketRecord | null>(null);

  useEffect(() => {
    if (!flight) return;
    setStep(1);
    setError('');
    setIssuedTicket(null);
    setExtras([]);
    setContactEmail(user?.email || '');
    setContactPhone(user?.phone || '');
    const list: PassengerEntry[] = Array.from({ length: flight.pax }, (_, i) => ({
      id: `pax-${i}`,
      fullName: i === 0 && user ? user.name : '',
      docNumber: i === 0 && user ? '0012345678' : '',
      phone: i === 0 && user ? user.phone : '',
    }));
    setPassengers(list);

    // Pre-assign clean available seats for convenience
    const pool = (flight.cabinClass === 'business' ? BIZ_ROWS.flatMap((r) => BIZ_COLS.map((c) => `${r}${c}`)) : ECO_ROWS.flatMap((r) => ECO_COLS.map((c) => `${r}${c}`)))
      .filter((s) => !OCCUPIED_SEATS.has(s));
    setSeats(pool.slice(0, flight.pax));
  }, [flight, user?.email, user?.name, user?.phone]);

  useEffect(() => {
    if (!flight) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flight, onClose]);

  const totals = useMemo(() => {
    if (!flight) return { baseToman: 0, baseUsd: 0, extrasToman: 0, extrasUsd: 0, taxToman: 0, taxUsd: 0, totalToman: 0, totalUsd: 0 };
    const baseToman = flight.unitToman * flight.pax;
    const baseUsd = flight.unitUsd * flight.pax;
    let extrasToman = 0;
    let extrasUsd = 0;
    for (const id of extras) {
      const srv = EXTRA_SERVICES.find((e) => e.id === id);
      if (!srv) continue;
      const mult = srv.perPassenger ? flight.pax : 1;
      extrasToman += srv.priceToman * mult;
      extrasUsd += srv.priceUsd * mult;
    }
    const taxToman = Math.round((baseToman + extrasToman) * 0.09);
    const taxUsd = Math.round((baseUsd + extrasUsd) * 0.09);
    return {
      baseToman,
      baseUsd,
      extrasToman,
      extrasUsd,
      taxToman,
      taxUsd,
      totalToman: baseToman + extrasToman + taxToman,
      totalUsd: baseUsd + extrasUsd + taxUsd,
    };
  }, [flight, extras]);

  if (!flight) return null;

  const toggleSeat = (code: string) => {
    if (OCCUPIED_SEATS.has(code)) return;
    setSeats((prev) => {
      if (prev.includes(code)) return prev.filter((s) => s !== code);
      if (prev.length >= flight.pax) return [...prev.slice(1), code];
      return [...prev, code];
    });
  };

  const toggleExtra = (id: string) => {
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applySavedPassenger = (idx: number, sp: PassengerEntry) => {
    setPassengers((prev) => prev.map((p, i) => (i === idx ? { ...p, fullName: sp.fullName, docNumber: sp.docNumber, phone: sp.phone || '' } : p)));
  };

  const nextStep = () => {
    setError('');
    if (step === 1) {
      if (passengers.some((p) => !p.fullName.trim() || !p.docNumber.trim())) {
        setError(fa ? 'نام کامل و شماره ملی/پاسپورت همهٔ مسافران را وارد کنید.' : 'Enter full name and ID/passport for all passengers.');
        return;
      }
      if (!contactEmail.trim()) {
        setError(fa ? 'ایمیل تماس برای ارسال بلیت الزامی است.' : 'Contact email is required to issue the e-Ticket.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (seats.length !== flight.pax) {
        setError(fa ? `لطفاً دقیقاً ${flight.pax} صندلی انتخاب کنید.` : `Please select exactly ${flight.pax} seat(s).`);
        return;
      }
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      const record = addTicket({
        ownerEmail: user?.email || contactEmail.trim().toLowerCase(),
        flightNo: flight.flightNo,
        from: flight.from,
        to: flight.to,
        date: flight.date,
        returnDate: flight.returnDate,
        tripType: flight.tripType,
        dep: flight.dep,
        arr: flight.arr,
        durationMin: flight.durationMin,
        cabinClass: flight.cabinClass,
        passengers,
        seats,
        extras,
        totalToman: totals.totalToman,
        totalUsd: totals.totalUsd,
        contactEmail: contactEmail.trim(),
        contactPhone: contactPhone.trim() || '+98 912 000 0000',
      });
      setIssuedTicket(record);
      setStep(5);
    }
  };

  const stepsMeta = [
    fa ? 'مسافران' : 'Travelers',
    fa ? 'صندلی' : 'Seats',
    fa ? 'خدمات ویژه' : 'Add-ons',
    fa ? 'پرداخت' : 'Payment',
  ];

  const seatRows = flight.cabinClass === 'business' ? BIZ_ROWS : ECO_ROWS;
  const seatCols = flight.cabinClass === 'business' ? BIZ_COLS : ECO_COLS;

  return (
    <div
      className="pe fixed inset-0 z-[68] flex items-center justify-center bg-black/78 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={fa ? 'فرآیند خرید بلیت' : 'Ticket Checkout'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hud-scroll flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-[18px] border border-line-strong bg-[#1a1d20] shadow-[0_32px_90px_rgb(0_0_0/0.85)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-base font-bold text-ink">
              {fa ? 'تکمیل خرید بلیت' : 'Complete booking'}{' '}
              <span className="tele ms-2 text-xs text-primary-glow">
                {flight.flightNo} · {flight.from} → {flight.to}
              </span>
            </p>
            <p className="tele mt-0.5 text-[11px] text-dim">
              {flight.date} · {flight.dep} → {flight.arr} · {flight.cabinClass === 'business' ? (fa ? 'بیزینس' : 'Business') : fa ? 'اکونومی' : 'Economy'} · {flight.pax} PAX
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={fa ? 'بستن' : 'Close'}>
            ✕
          </button>
        </div>

        {/* Stepper */}
        {step < 5 && (
          <div className="grid grid-cols-4 border-b border-line bg-white/[0.02] px-4 py-2.5">
            {stepsMeta.map((label, idx) => {
              const n = (idx + 1) as 1 | 2 | 3 | 4;
              const active = step === n;
              const done = step > n;
              return (
                <div key={label} className="flex items-center justify-center gap-2 text-xs">
                  <span
                    className={cn(
                      'grid size-5 place-items-center rounded-full border text-[10px] font-bold',
                      active
                        ? 'border-primary bg-primary text-base'
                        : done
                          ? 'border-primary/60 bg-primary/20 text-primary-glow'
                          : 'border-line-strong text-dim',
                    )}
                  >
                    {done ? '✓' : n}
                  </span>
                  <span className={cn('hidden sm:inline', active ? 'font-semibold text-ink' : 'text-dim')}>{label}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Content */}
        <div className="hud-scroll flex-1 overflow-y-auto p-5">
          {step === 1 && (
            <div className="space-y-4">
              {!user && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-xs text-ink">
                  <span>{fa ? 'با ورود به حساب کاربری، بلیت‌ها و امتیاز مایل در داشبورد شما ذخیره می‌شوند.' : 'Sign in to auto-fill details and collect Velaryn Miles.'}</span>
                  <button type="button" className="font-bold text-primary-glow underline underline-offset-4" onClick={() => { onClose(); openModal('login'); }}>
                    {fa ? 'ورود / ثبت‌نام' : 'Sign in'}
                  </button>
                </div>
              )}

              {passengers.map((p, idx) => (
                <div key={p.id} className="rounded-xl border border-line bg-white/[0.02] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">{fa ? `مسافر ${idx + 1}` : `Passenger ${idx + 1}`}</p>
                    {savedPassengers.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {savedPassengers.slice(0, 2).map((sp) => (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => applySavedPassenger(idx, sp)}
                            className="rounded-full border border-line-strong px-2.5 py-0.5 text-[11px] text-dim hover:border-primary hover:text-primary-glow"
                          >
                            + {sp.fullName}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label mb-1 block">{fa ? 'نام و نام خانوادگی' : 'Full name'}</label>
                      <input
                        className="field !min-h-10 text-sm"
                        value={p.fullName}
                        placeholder={fa ? 'مطابق کارت ملی / پاسپورت' : 'As shown on ID / Passport'}
                        onChange={(e) => setPassengers((prev) => prev.map((x, i) => (i === idx ? { ...x, fullName: e.target.value } : x)))}
                      />
                    </div>
                    <div>
                      <label className="label mb-1 block">{fa ? 'کد ملی / شماره پاسپورت' : 'National ID / Passport'}</label>
                      <input
                        dir="ltr"
                        className="field !min-h-10 text-sm"
                        value={p.docNumber}
                        placeholder="0012345678"
                        onChange={(e) => setPassengers((prev) => prev.map((x, i) => (i === idx ? { ...x, docNumber: e.target.value } : x)))}
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="grid gap-3 rounded-xl border border-line bg-white/[0.02] p-4 sm:grid-cols-2">
                <div>
                  <label className="label mb-1 block">{fa ? 'ایمیل دریافت بلیت' : 'Contact email'}</label>
                  <input type="email" dir="ltr" className="field !min-h-10 text-sm" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="you@example.com" />
                </div>
                <div>
                  <label className="label mb-1 block">{fa ? 'شماره تماس' : 'Phone number'}</label>
                  <input type="tel" dir="ltr" className="field !min-h-10 text-sm" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="+98 912 ..." />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-dim">
                  {fa
                    ? `لطفاً ${flight.pax} صندلی از کابین ${flight.cabinClass === 'business' ? 'بیزینس' : 'اکونومی'} انتخاب کنید.`
                    : `Select ${flight.pax} seat(s) in the ${flight.cabinClass} cabin.`}
                </p>
                <div className="flex items-center gap-3 text-[11px] text-dim">
                  <span className="flex items-center gap-1.5"><span className="size-3 rounded border border-line-strong bg-white/5" />{fa ? 'آزاد' : 'Open'}</span>
                  <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-primary" />{fa ? 'انتخاب‌شده' : 'Selected'}</span>
                  <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-white/20 opacity-40" />{fa ? 'پر' : 'Taken'}</span>
                </div>
              </div>

              <div className="mx-auto max-w-md rounded-2xl border border-line-strong bg-[#14171a] p-5" dir="ltr">
                <p className="tele mb-4 text-center text-[10px] tracking-[0.25em] text-dim">FRONT OF CABIN · {flight.cabinClass.toUpperCase()}</p>
                <div className="space-y-2.5">
                  {seatRows.map((row) => (
                    <div key={row} className="flex items-center justify-center gap-2">
                      <span className="tele w-5 text-center text-xs text-dim">{row}</span>
                      {seatCols.map((col, idx) => {
                        const code = `${row}${col}`;
                        const taken = OCCUPIED_SEATS.has(code);
                        const chosen = seats.includes(code);
                        const aisleAfter = (flight.cabinClass === 'business' && idx === 1) || (flight.cabinClass === 'economy' && idx === 2);
                        return (
                          <div key={code} className={cn('flex items-center', aisleAfter && 'me-5')}>
                            <button
                              type="button"
                              disabled={taken}
                              aria-pressed={chosen}
                              onClick={() => toggleSeat(code)}
                              className={cn(
                                'tele grid size-9 place-items-center rounded-lg border text-[11px] font-semibold transition-all',
                                taken
                                  ? 'cursor-not-allowed border-line bg-white/10 text-dim/40'
                                  : chosen
                                    ? 'border-primary bg-primary text-base shadow-[0_0_16px_rgb(204_154_89/0.45)]'
                                    : 'border-line-strong bg-white/[0.04] text-ink hover:border-primary',
                              )}
                            >
                              {code}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center text-xs text-dim">
                {fa ? 'صندلی‌های انتخاب‌شده:' : 'Selected seats:'}{' '}
                <span className="tele font-bold text-primary-glow">{seats.join(', ') || '—'}</span>
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-dim">
                {fa
                  ? 'خدمات تکمیلی وِلارین (مشابه خدمات ویژه ایرلاین‌های برتر) را به سفارش خود اضافه کنید:'
                  : 'Customize your journey with optional Air Parsiana–inspired travel services:'}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {EXTRA_SERVICES.map((srv) => {
                  const active = extras.includes(srv.id);
                  const mult = srv.perPassenger ? flight.pax : 1;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleExtra(srv.id)}
                      className={cn(
                        'rounded-xl border p-4 text-start transition-colors',
                        active ? 'border-primary bg-primary/10' : 'border-line bg-white/[0.02] hover:border-line-strong',
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-bold text-ink">{fa ? srv.titleFa : srv.titleEn}</span>
                        <span className={cn('grid size-5 shrink-0 place-items-center rounded border text-[11px]', active ? 'border-primary bg-primary text-base' : 'border-line-strong')}>
                          {active ? '✓' : ''}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-dim">{fa ? srv.descFa : srv.descEn}</p>
                      <p className="mt-3 text-xs font-semibold text-primary-glow">
                        + {formatMoney(fa ? srv.priceToman * mult : srv.priceUsd * mult, lang, persianDigits)}
                        {srv.perPassenger && flight.pax > 1 && <span className="ms-1 text-dim">({flight.pax}×)</span>}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <div className="rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-xs text-ink">
                  {fa
                    ? 'پرداخت کاملاً شبیه‌سازی‌شده است؛ هیچ مبلغی کسر نمی‌شود و کد پیگیری نمایشی صادر می‌گردد.'
                    : 'Simulated payment gateway only — no real charge is processed.'}
                </div>
                <div>
                  <label className="label mb-1 block">{fa ? 'شماره کارت (دمو)' : 'Card number (demo)'}</label>
                  <input dir="ltr" className="field font-mono text-sm" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label mb-1 block">{fa ? 'تاریخ انقضا' : 'Expiry'}</label>
                    <input dir="ltr" className="field font-mono text-sm" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} />
                  </div>
                  <div>
                    <label className="label mb-1 block">CVV2</label>
                    <input dir="ltr" className="field font-mono text-sm" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-line-strong bg-white/[0.02] p-4 space-y-2.5 text-sm">
                <h3 className="font-bold text-ink">{fa ? 'خلاصه سفارش' : 'Fare summary'}</h3>
                <div className="flex justify-between text-xs text-dim">
                  <span>{fa ? `بلیت پایه (${flight.pax} نفر)` : `Base fare (${flight.pax} pax)`}</span>
                  <span>{formatMoney(fa ? totals.baseToman : totals.baseUsd, lang, persianDigits)}</span>
                </div>
                <div className="flex justify-between text-xs text-dim">
                  <span>{fa ? 'خدمات اضافی' : 'Add-ons'}</span>
                  <span>{formatMoney(fa ? totals.extrasToman : totals.extrasUsd, lang, persianDigits)}</span>
                </div>
                <div className="flex justify-between text-xs text-dim">
                  <span>{fa ? 'مالیات و عوارض (۹٪)' : 'Taxes & fees (9%)'}</span>
                  <span>{formatMoney(fa ? totals.taxToman : totals.taxUsd, lang, persianDigits)}</span>
                </div>
                <div className="flex justify-between border-t border-line pt-3 font-bold text-primary-glow">
                  <span>{fa ? 'قابل پرداخت' : 'Total due'}</span>
                  <span>{formatMoney(fa ? totals.totalToman : totals.totalUsd, lang, persianDigits)}</span>
                </div>
              </div>
            </div>
          )}

          {step === 5 && issuedTicket && (
            <div className="space-y-4 py-4 text-center">
              <div className="mx-auto grid size-14 place-items-center rounded-full border border-primary/50 bg-primary/15 text-2xl text-primary-glow">
                ✓
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                {fa ? 'بلیت شما با موفقیت صادر شد!' : 'Your ticket is issued!'}
              </h3>
              <p className="text-sm text-dim">
                {fa ? 'کد پیگیری (PNR):' : 'Booking reference (PNR):'}{' '}
                <span className="tele rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-base font-bold text-primary-glow">
                  {issuedTicket.pnr}
                </span>
              </p>
              <p className="mx-auto max-w-md text-xs text-dim">
                {user
                  ? fa ? 'این بلیت در بخش «بلیت‌های من» ذخیره شد و امتیاز مایل شما به‌روزرسانی گردید.' : 'Saved under My Tickets and loyalty miles have been added to your account.'
                  : fa ? 'با کد پیگیری فوق می‌توانید هر زمان در بخش «اعتبارسنجی بلیت» وضعیت آن را بررسی یا مسترد کنید.' : 'Use this PNR anytime inside Ticket Validation & Refunds to verify or cancel.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const code = issuedTicket.pnr;
                    onClose();
                    openETicket(code);
                  }}
                >
                  {fa ? 'مشاهده بلیت و کارت پرواز' : 'View e-Ticket'}
                </button>
                <button type="button" className="btn btn-ghost" onClick={onClose}>
                  {fa ? 'بازگشت به سایت' : 'Back to site'}
                </button>
              </div>
            </div>
          )}

          {error && <p className="mt-4 rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">{error}</p>}
        </div>

        {/* Footer */}
        {step < 5 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white/[0.02] px-5 py-3.5">
            <div>
              <p className="label">{fa ? 'جمع کل' : 'Total'}</p>
              <p className="text-base font-bold text-primary-glow">
                {formatMoney(fa ? totals.totalToman : totals.totalUsd, lang, persianDigits)}
              </p>
            </div>
            <div className="flex gap-2">
              {step > 1 && (
                <button type="button" className="btn btn-ghost !min-h-10 !text-sm" onClick={() => setStep((step - 1) as 1 | 2 | 3 | 4)}>
                  {fa ? 'مرحله قبل' : 'Back'}
                </button>
              )}
              <button type="button" className="btn btn-primary !min-h-10 !px-5 !text-sm" onClick={nextStep}>
                {step === 4
                  ? fa ? 'پرداخت و صدور بلیت' : 'Pay & issue ticket'
                  : fa ? 'ادامه' : 'Continue'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
