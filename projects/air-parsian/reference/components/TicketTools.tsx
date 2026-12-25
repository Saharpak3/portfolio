import { useState, type FormEvent } from 'react';
import { formatMoney } from '../data/airline';
import { useAccountStore, type TicketRecord } from '../store/useAccountStore';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

export function TicketTools() {
  const lang = useAppStore((s) => s.lang);
  const persianDigits = useAppStore((s) => s.persianDigits);
  const fa = lang === 'fa';
  const { findTicket, cancelTicket, openETicket } = useAccountStore.getState();

  const [mode, setMode] = useState<'validate' | 'refund'>('validate');
  const [pnrInput, setPnrInput] = useState('VL-DEMO01');
  const [result, setResult] = useState<TicketRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [refundMsg, setRefundMsg] = useState('');

  const onLookup = (e: FormEvent) => {
    e.preventDefault();
    setRefundMsg('');
    const found = findTicket(pnrInput);
    if (!found) {
      setResult(null);
      setNotFound(true);
    } else {
      setNotFound(false);
      setResult(found);
    }
  };

  const onRefund = () => {
    if (!result) return;
    const updated = cancelTicket(result.pnr);
    if (updated) {
      setResult(updated);
      setRefundMsg(
        fa
          ? `بلیت ${updated.pnr} به‌صورت نمایشی لغو و مبلغ ${formatMoney(updated.refundedToman || 0, 'fa', persianDigits)} (۹۰٪) به اعتبار حساب برگشت داده شد.`
          : `Ticket ${updated.pnr} was cancelled (demo). ${formatMoney(updated.refundedUsd || 0, 'en', false)} (90%) refunded.`,
      );
    }
  };

  return (
    <section
      id="tools"
      aria-labelledby="tools-title"
      className="pe relative border-t border-line bg-[rgb(var(--c-surface-rgb)/0.45)] px-4 py-14 backdrop-blur-md lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="tele text-xs font-medium text-data">06</span>
              <span className="h-px w-10 bg-line-strong" />
            </div>
            <h2 id="tools-title" className="display mt-2 text-2xl font-extrabold lg:text-[2rem]">
              {fa ? 'اعتبارسنجی بلیت و استرداد آنی' : 'Ticket verification & instant refund'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-dim">
              {fa
                ? 'کد پیگیری (PNR) بلیت خود را وارد کنید تا اصالت آن را استعلام کنید یا در صورت تغییر برنامه سفر، استرداد آنی را انجام دهید. برای آزمایش از کد زیر استفاده کنید:'
                : 'Look up any PNR code to verify ticket authenticity or process an automated instant refund. Try the sample PNR:'}
            </p>
            <button
              type="button"
              onClick={() => setPnrInput('VL-DEMO01')}
              className="tele mt-3 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary-glow hover:bg-primary/20"
            >
              VL-DEMO01
            </button>
          </div>

          <div className="rounded-[16px] border border-line-strong bg-[rgb(var(--c-base-rgb)/0.85)] p-5">
            <div className="mb-4 flex gap-1.5 rounded-xl border border-line p-1">
              <button
                type="button"
                aria-pressed={mode === 'validate'}
                onClick={() => { setMode('validate'); setRefundMsg(''); }}
                className={cn(
                  'flex-1 rounded-lg py-2 text-xs font-semibold transition-colors',
                  mode === 'validate' ? 'bg-primary/20 text-primary-glow' : 'text-dim hover:text-ink',
                )}
              >
                {fa ? 'اعتبارسنجی بلیت' : 'Validate ticket'}
              </button>
              <button
                type="button"
                aria-pressed={mode === 'refund'}
                onClick={() => { setMode('refund'); setRefundMsg(''); }}
                className={cn(
                  'flex-1 rounded-lg py-2 text-xs font-semibold transition-colors',
                  mode === 'refund' ? 'bg-primary/20 text-primary-glow' : 'text-dim hover:text-ink',
                )}
              >
                {fa ? 'بازپرداخت و استرداد آنی' : 'Instant refund'}
              </button>
            </div>

            <form onSubmit={onLookup} className="flex flex-wrap gap-3">
              <input
                type="text"
                dir="ltr"
                className="field flex-1 font-mono text-sm uppercase"
                placeholder="VL-XXXXXX"
                value={pnrInput}
                onChange={(e) => setPnrInput(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary !min-h-12 !px-6 text-sm">
                {fa ? 'استعلام' : 'Check PNR'}
              </button>
            </form>

            {notFound && (
              <p className="mt-4 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-xs text-danger">
                {fa ? 'بلیت با این کد پیگیری یافت نشد. ابتدا بلیتی خریداری کنید یا از VL-DEMO01 استفاده نمایید.' : 'No ticket found with that PNR. Book a ticket or try VL-DEMO01.'}
              </p>
            )}

            {result && (
              <div className="mt-4 rounded-xl border border-line-strong bg-white/[0.02] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="tele text-sm font-bold text-primary-glow">{result.pnr}</span>
                    <span className="tele text-xs text-dim">
                      {result.flightNo} · {result.from} → {result.to}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                      result.status === 'confirmed'
                        ? 'border-primary/45 bg-primary/15 text-primary-glow'
                        : 'border-danger/45 bg-danger/10 text-danger',
                    )}
                  >
                    {result.status === 'confirmed' ? (fa ? 'معتبر و تأییدشده' : 'Valid & Confirmed') : fa ? 'لغو و مسترد شده' : 'Cancelled & Refunded'}
                  </span>
                </div>
                <p className="mt-2 text-xs text-dim">
                  <span className="tele">{result.date}</span> · {result.dep} → {result.arr} · {fa ? 'مسافران:' : 'Travelers:'}{' '}
                  <span className="text-ink">{result.passengers.map((p) => p.fullName).join('، ')}</span>
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                  <span className="text-sm font-semibold text-ink">
                    {formatMoney(fa ? result.totalToman : result.totalUsd, lang, persianDigits)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-ghost !min-h-9 !px-3.5 !text-xs"
                      onClick={() => openETicket(result.pnr)}
                    >
                      {fa ? 'مشاهده بلیت' : 'View e-Ticket'}
                    </button>
                    {mode === 'refund' && result.status === 'confirmed' && (
                      <button
                        type="button"
                        className="btn btn-primary !min-h-9 !px-3.5 !text-xs"
                        onClick={onRefund}
                      >
                        {fa ? 'تأیید استرداد (۹۰٪)' : 'Process refund (90%)'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {refundMsg && (
              <p className="mt-3 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-xs text-ink" role="status">
                {refundMsg}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
