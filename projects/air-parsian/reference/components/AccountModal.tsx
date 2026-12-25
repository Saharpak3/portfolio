import { useEffect, useState, type FormEvent } from 'react';
import { formatMoney } from '../data/airline';
import { useAccountStore, type AccountTab } from '../store/useAccountStore';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

export function AccountModal() {
  const modalOpen = useAccountStore((s) => s.modalOpen);
  const tab = useAccountStore((s) => s.modalTab);
  const users = useAccountStore((s) => s.users);
  const currentUserEmail = useAccountStore((s) => s.currentUserEmail);
  const tickets = useAccountStore((s) => s.tickets);
  const savedPassengers = useAccountStore((s) => s.savedPassengers);
  const { closeModal, setModalTab, login, loginDemo, register, logout, cancelTicket, openETicket, addSavedPassenger, removeSavedPassenger } =
    useAccountStore.getState();

  const lang = useAppStore((s) => s.lang);
  const persianDigits = useAppStore((s) => s.persianDigits);
  const fa = lang === 'fa';

  const user = users.find((u) => u.email.toLowerCase() === (currentUserEmail || '').toLowerCase()) || null;
  const userTickets = user
    ? tickets.filter((t) => t.ownerEmail.toLowerCase() === user.email.toLowerCase())
    : [];

  // Forms
  const [loginEmail, setLoginEmail] = useState('demo@velaryn.aero');
  const [loginPass, setLoginPass] = useState('123456');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');
  const [authError, setAuthError] = useState('');
  const [staffId, setStaffId] = useState('');
  const [staffMsg, setStaffMsg] = useState('');

  // Saved passenger form
  const [spName, setSpName] = useState('');
  const [spDoc, setSpDoc] = useState('');
  const [spPhone, setSpPhone] = useState('');

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, closeModal]);

  useEffect(() => {
    setAuthError('');
    setStaffMsg('');
  }, [tab, modalOpen]);

  if (!modalOpen) return null;

  const onLogin = (e: FormEvent) => {
    e.preventDefault();
    const res = login(loginEmail, loginPass);
    if (!res.ok) {
      setAuthError(
        res.error === 'notFound'
          ? fa ? 'کاربری با این ایمیل یافت نشد.' : 'No account found for this email.'
          : fa ? 'رمز عبور نادرست است.' : 'Incorrect password.',
      );
    }
  };

  const onRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || regPass.length < 4) {
      setAuthError(fa ? 'لطفاً نام، ایمیل و رمز عبور (حداقل ۴ کاراکتر) را وارد کنید.' : 'Enter name, email, and password (min 4 chars).');
      return;
    }
    const res = register(regName, regEmail, regPhone, regPass);
    if (!res.ok) {
      setAuthError(fa ? 'این ایمیل قبلاً ثبت شده است.' : 'An account with this email already exists.');
    }
  };

  const onAddPassenger = (e: FormEvent) => {
    e.preventDefault();
    if (!spName.trim() || !spDoc.trim()) return;
    addSavedPassenger({ fullName: spName.trim(), docNumber: spDoc.trim(), phone: spPhone.trim() || undefined });
    setSpName('');
    setSpDoc('');
    setSpPhone('');
  };

  const tabs: { id: AccountTab; label: string }[] = user
    ? [
        { id: 'tickets', label: fa ? `بلیت‌های من (${userTickets.length})` : `My tickets (${userTickets.length})` },
        { id: 'passengers', label: fa ? 'مسافران ذخیره‌شده' : 'Saved travelers' },
        { id: 'profile', label: fa ? 'باشگاه و پروفایل' : 'Profile & miles' },
      ]
    : [
        { id: 'login', label: fa ? 'ورود مشتری' : 'Sign in' },
        { id: 'register', label: fa ? 'ثبت‌نام' : 'Register' },
        { id: 'staff', label: fa ? 'پورتال آژانس و پرسنل' : 'Staff & Agency' },
      ];

  const tierLabel = (tier: string) => {
    if (tier === 'platinum') return fa ? 'پلاتینیوم' : 'Platinum';
    if (tier === 'gold') return fa ? 'طلایی' : 'Gold';
    return fa ? 'نقره‌ای' : 'Silver';
  };

  return (
    <div
      className="pe fixed inset-0 z-[65] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={fa ? 'حساب کاربری وِلارین' : 'Velaryn Account'}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="hud-scroll flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-[18px] border border-line-strong bg-[#1a1d20] shadow-[0_32px_90px_rgb(0_0_0/0.85)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-full border border-primary/40 bg-primary/15 text-sm font-bold text-primary-glow">
              {user ? user.name.slice(0, 1) : 'VL'}
            </div>
            <div>
              <h2 className="text-base font-bold text-ink">
                {user ? user.name : fa ? 'حساب کاربری وِلارین' : 'Velaryn Account'}
              </h2>
              <p className="text-xs text-dim">
                {user
                  ? `${tierLabel(user.tier)} · ${user.miles.toLocaleString('en-US')} ${fa ? 'مایل' : 'miles'}`
                  : fa ? 'مدیریت بلیت‌ها، استرداد آنی و امتیاز سفر' : 'Manage bookings, instant refunds, and miles'}
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={closeModal} aria-label={fa ? 'بستن' : 'Close'}>
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-line bg-white/[0.02] px-4 py-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setModalTab(item.id)}
              className={cn(
                'whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
                tab === item.id
                  ? 'bg-primary/20 text-primary-glow shadow-[inset_0_0_0_1px_rgb(204_154_89/0.45)]'
                  : 'text-dim hover:bg-white/[0.04] hover:text-ink',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="hud-scroll flex-1 overflow-y-auto p-5">
          {!user && tab === 'login' && (
            <form onSubmit={onLogin} className="space-y-4">
              <div className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-xs leading-relaxed text-ink">
                <span className="font-bold text-primary-glow">{fa ? 'ورود سریع نسخهٔ نمایشی:' : 'Demo credentials:'}</span>{' '}
                <span className="tele">demo@velaryn.aero</span> / <span className="tele">123456</span>
                <button
                  type="button"
                  onClick={loginDemo}
                  className="ms-3 underline decoration-primary/70 underline-offset-4 hover:text-primary-glow"
                >
                  {fa ? 'ورود یک‌کلیکی' : 'One-click login'}
                </button>
              </div>
              <div>
                <label className="label mb-1.5 block" htmlFor="acc-email">{fa ? 'ایمیل' : 'Email'}</label>
                <input id="acc-email" type="email" dir="ltr" className="field" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
              </div>
              <div>
                <label className="label mb-1.5 block" htmlFor="acc-pass">{fa ? 'رمز عبور' : 'Password'}</label>
                <input id="acc-pass" type="password" dir="ltr" className="field" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} required />
              </div>
              {authError && <p className="text-xs text-danger">{authError}</p>}
              <button type="submit" className="btn btn-primary w-full">{fa ? 'ورود به حساب' : 'Sign in'}</button>
            </form>
          )}

          {!user && tab === 'register' && (
            <form onSubmit={onRegister} className="space-y-4">
              <div>
                <label className="label mb-1.5 block" htmlFor="reg-name">{fa ? 'نام و نام خانوادگی' : 'Full name'}</label>
                <input id="reg-name" type="text" className="field" value={regName} onChange={(e) => setRegName(e.target.value)} placeholder={fa ? 'مثلاً مریم رضایی' : 'e.g. Maryam Rezaei'} required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label mb-1.5 block" htmlFor="reg-email">{fa ? 'ایمیل' : 'Email'}</label>
                  <input id="reg-email" type="email" dir="ltr" className="field" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="reg-phone">{fa ? 'شماره موبایل' : 'Phone'}</label>
                  <input id="reg-phone" type="tel" dir="ltr" className="field" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} placeholder="+98 912 ..." />
                </div>
              </div>
              <div>
                <label className="label mb-1.5 block" htmlFor="reg-pass">{fa ? 'رمز عبور' : 'Password'}</label>
                <input id="reg-pass" type="password" dir="ltr" className="field" value={regPass} onChange={(e) => setRegPass(e.target.value)} required />
              </div>
              {authError && <p className="text-xs text-danger">{authError}</p>}
              <button type="submit" className="btn btn-primary w-full">{fa ? 'ایجاد حساب و دریافت ۵۰۰ مایل هدیه' : 'Create account (+500 bonus miles)'}</button>
            </form>
          )}

          {!user && tab === 'staff' && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-dim">
                {fa
                  ? 'درگاه اختصاصی آژانس‌های همکار، مدیریت قراردادها و ورود پرسنل عملیاتی وِلارین (مشابه سامانهٔ پرسنلی ایرلاین‌های واقعی). داده‌ها نمایشی هستند.'
                  : 'Dedicated portal for partner travel agencies, B2B allotment management, and airline operations staff (simulated demo).'}
              </p>
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setStaffMsg(
                    fa
                      ? `درخواست ورود آزمایشی برای شناسهٔ ${staffId || 'AG-1042'} ثبت شد. دسترسی واقعی در نسخهٔ دمو فعال نیست.`
                      : `Simulated staff verification queued for ${staffId || 'AG-1042'}. Live SSO is disabled in this demo.`,
                  );
                }}
              >
                <div>
                  <label className="label mb-1.5 block" htmlFor="staff-id">{fa ? 'کد پرسنلی / شناسه آژانس' : 'Staff / Agency ID'}</label>
                  <input id="staff-id" type="text" dir="ltr" className="field" placeholder="VL-AG-1042" value={staffId} onChange={(e) => setStaffId(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-ghost w-full">{fa ? 'بررسی شناسه سازمانی' : 'Verify portal access'}</button>
              </form>
              {staffMsg && (
                <p className="rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-xs text-ink" role="status">{staffMsg}</p>
              )}
            </div>
          )}

          {user && tab === 'tickets' && (
            <div className="space-y-3">
              {userTickets.length === 0 ? (
                <p className="rounded-xl border border-line bg-white/[0.02] p-6 text-center text-sm text-dim">
                  {fa ? 'هنوز بلیتی با این حساب خریداری نشده است.' : 'No tickets booked with this account yet.'}
                </p>
              ) : (
                userTickets.map((tk) => (
                  <div key={tk.pnr} className="rounded-xl border border-line-strong bg-white/[0.02] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="tele text-sm font-bold text-primary-glow">{tk.pnr}</span>
                        <span className="tele text-xs text-dim">{tk.flightNo} · {tk.from} → {tk.to}</span>
                      </div>
                      <span
                        className={cn(
                          'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                          tk.status === 'confirmed'
                            ? 'border-primary/40 bg-primary/15 text-primary-glow'
                            : 'border-danger/40 bg-danger/10 text-danger',
                        )}
                      >
                        {tk.status === 'confirmed' ? (fa ? 'تأیید شده' : 'Confirmed') : fa ? 'مسترد شده' : 'Refunded'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-dim">
                      <span className="tele">{tk.date}</span> · {tk.dep}–{tk.arr} · {tk.cabinClass === 'business' ? (fa ? 'بیزینس' : 'Business') : fa ? 'اکونومی' : 'Economy'} · {fa ? 'صندلی:' : 'Seats:'}{' '}
                      <span className="tele text-ink">{tk.seats.join(', ')}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                      <span className="text-sm font-semibold text-ink">
                        {formatMoney(fa ? tk.totalToman : tk.totalUsd, lang, persianDigits)}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="btn btn-primary !min-h-8 !px-3 !text-xs"
                          onClick={() => openETicket(tk.pnr)}
                        >
                          {fa ? 'کارت پرواز' : 'e-Ticket'}
                        </button>
                        {tk.status === 'confirmed' && (
                          <button
                            type="button"
                            className="btn btn-ghost !min-h-8 !px-3 !text-xs !border-danger/45 !text-danger"
                            onClick={() => cancelTicket(tk.pnr)}
                          >
                            {fa ? 'استرداد آنی' : 'Instant refund'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {user && tab === 'passengers' && (
            <div className="space-y-4">
              <ul className="space-y-2">
                {savedPassengers.map((p) => (
                  <li key={p.id} className="flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm">
                    <div>
                      <p className="font-semibold text-ink">{p.fullName}</p>
                      <p className="tele text-xs text-dim">{p.docNumber} {p.phone ? `· ${p.phone}` : ''}</p>
                    </div>
                    <button
                      type="button"
                      className="text-xs text-dim hover:text-danger"
                      onClick={() => removeSavedPassenger(p.id)}
                    >
                      {fa ? 'حذف' : 'Remove'}
                    </button>
                  </li>
                ))}
              </ul>
              <form onSubmit={onAddPassenger} className="grid gap-3 rounded-xl border border-line bg-white/[0.02] p-4 sm:grid-cols-3">
                <input className="field !min-h-10 text-sm" placeholder={fa ? 'نام کامل' : 'Full name'} value={spName} onChange={(e) => setSpName(e.target.value)} required />
                <input className="field !min-h-10 text-sm" dir="ltr" placeholder={fa ? 'کد ملی / پاسپورت' : 'ID / Passport'} value={spDoc} onChange={(e) => setSpDoc(e.target.value)} required />
                <button type="submit" className="btn btn-primary !min-h-10 !text-xs">{fa ? 'افزودن مسافر' : 'Save traveler'}</button>
              </form>
            </div>
          )}

          {user && tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                  <p className="label">{fa ? 'سطح عضویت' : 'Tier'}</p>
                  <p className="mt-1 text-lg font-bold text-primary-glow">{tierLabel(user.tier)}</p>
                </div>
                <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                  <p className="label">{fa ? 'امتیاز سفر' : 'Velaryn Miles'}</p>
                  <p className="tele mt-1 text-lg font-bold text-ink">{user.miles.toLocaleString('en-US')}</p>
                </div>
                <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                  <p className="label">{fa ? 'بلیت‌های فعال' : 'Active trips'}</p>
                  <p className="tele mt-1 text-lg font-bold text-ink">
                    {userTickets.filter((t) => t.status === 'confirmed').length}
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-line bg-white/[0.02] p-4 text-sm space-y-2">
                <p><span className="text-dim">{fa ? 'نام:' : 'Name:'}</span> <span className="text-ink font-medium">{user.name}</span></p>
                <p><span className="text-dim">{fa ? 'ایمیل:' : 'Email:'}</span> <span className="tele text-ink">{user.email}</span></p>
                <p><span className="text-dim">{fa ? 'تلفن:' : 'Phone:'}</span> <span className="tele text-ink">{user.phone || '—'}</span></p>
                <p><span className="text-dim">{fa ? 'عضویت از:' : 'Member since:'}</span> <span className="tele text-ink">{user.joinedAt}</span></p>
              </div>
              <button type="button" className="btn btn-ghost !border-danger/45 !text-danger w-full" onClick={logout}>
                {fa ? 'خروج از حساب کاربری' : 'Sign out'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
