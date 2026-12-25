import { useState, type FormEvent } from 'react';
import { BLOG_ARTICLES, FLEET, JOB_OPENINGS, SAFETY_REPORTS, type BlogArticle, type JobOpening } from '../data/airline';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

type HubTab = 'about' | 'agencies' | 'careers' | 'safety' | 'blog';

export function AirlineHub() {
  const lang = useAppStore((s) => s.lang);
  const fa = lang === 'fa';

  const [tab, setTab] = useState<HubTab>('about');
  const [agencySent, setAgencySent] = useState(false);
  const [agencyName, setAgencyName] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const tabs: { id: HubTab; label: string }[] = [
    { id: 'about', label: fa ? 'آشنایی با وِلارین' : 'About & Fleet' },
    { id: 'agencies', label: fa ? 'آژانس‌ها و همکاران' : 'Agencies' },
    { id: 'careers', label: fa ? 'فرصت‌های شغلی' : 'Careers' },
    { id: 'safety', label: fa ? 'گزارش‌های ایمنی' : 'Safety Reports' },
    { id: 'blog', label: fa ? 'بلاگ و اطلاعیه‌ها' : 'Blog & News' },
  ];

  const onAgencySubmit = (e: FormEvent) => {
    e.preventDefault();
    setAgencySent(true);
  };

  return (
    <section
      id="hub"
      aria-labelledby="hub-title"
      className="pe relative border-t border-line bg-[rgb(var(--c-base-rgb)/0.94)] px-4 py-14 backdrop-blur-md lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="tele text-xs font-medium text-data">08</span>
              <span className="h-px w-10 bg-line-strong" />
            </div>
            <h2 id="hub-title" className="display mt-2 text-2xl font-extrabold lg:text-[2rem]">
              {fa ? 'سازمان، ایمنی و اخبار وِلارین' : 'Airline hub, safety & news'}
            </h2>
          </div>
          <p className="text-xs text-dim">
            {fa ? 'بخش‌های تکمیلی الهام‌گرفته از پرتال‌های رسمی ایرلاین‌ها' : 'Essential corporate, partner, and news modules'}
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-1.5 overflow-x-auto rounded-[12px] border border-line bg-[rgb(var(--c-surface-rgb)/0.55)] p-1.5">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                'whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors',
                tab === item.id
                  ? 'bg-primary/20 text-primary-glow shadow-[inset_0_0_0_1px_rgb(204_154_89/0.45)]'
                  : 'text-dim hover:bg-white/[0.04] hover:text-ink',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Tab panels */}
        <div className="mt-5 rounded-[16px] border border-line bg-[rgb(var(--c-surface-rgb)/0.45)] p-5 lg:p-7">
          {tab === 'about' && (
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h3 className="text-xl font-bold text-primary-glow">
                  {fa ? 'داستان برند و مأموریت وِلارین' : 'Our vision & brand story'}
                </h3>
                <p className="mt-3 text-sm leading-8 text-dim">
                  {fa
                    ? 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.'
                    : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Velaryn Airways pairs precision digital flight operations with warm, modern hospitality across domestic and regional skies.'}
                </p>
                <p className="mt-3 text-sm leading-8 text-dim">
                  {fa
                    ? 'تمرکز اصلی ما ترکیب ایمنی بی‌نقص، شفافیت زمان‌بندی پرواز، و خدمات آنلاین ساده از جستجوی بلیت تا تحویل چمدان در خانه است.'
                    : 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. From transparent PNR verification to home concierge check-in, every step is built around calm, predictable travel.'}
                </p>
              </div>
              <div className="space-y-3">
                <p className="label">{fa ? 'ناوگان فعال (نمایشی)' : 'Active fleet (mock)'}</p>
                {FLEET.map((item) => (
                  <div key={item.model} className="rounded-xl border border-line bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="tele font-bold text-ink">{item.model}</span>
                      <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary-glow">
                        {item.count} {fa ? 'فروند' : 'aircraft'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-dim">{fa ? item.roleFa : item.roleEn}</p>
                    <p className="tele mt-2 text-[11px] text-faint">
                      {item.seats} seats · Range {item.rangeKm}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'agencies' && (
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary-glow">
                  {fa ? 'پنل همکاری با آژانس‌های مسافرتی' : 'Travel agency & B2B partnerships'}
                </h3>
                <p className="text-sm leading-7 text-dim">
                  {fa
                    ? 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. آژانس‌های رسمی می‌توانند با دریافت دسترسی API و پنل سازمانی، فروش بلیت‌های سیستمی و چارتری وِلارین را به‌صورت مستقیم مدیریت کنند.'
                    : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Accredited travel agencies gain access to dedicated allotments, API distribution, tiered commission rebates, and 24/7 partner support.'}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-white/[0.02] p-3.5">
                    <p className="text-xs text-dim">{fa ? 'تسویه و اعتبار' : 'Settlement'}</p>
                    <p className="mt-1 text-sm font-bold text-ink">{fa ? 'پنل اعتباری آنلاین' : 'Automated credit line'}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-white/[0.02] p-3.5">
                    <p className="text-xs text-dim">{fa ? 'اتصال فنی' : 'Integration'}</p>
                    <p className="mt-1 text-sm font-bold text-ink">NDC / REST API</p>
                  </div>
                </div>
              </div>
              <form onSubmit={onAgencySubmit} className="space-y-3 rounded-xl border border-line bg-white/[0.02] p-5">
                <h4 className="font-bold text-ink">{fa ? 'درخواست عضویت آژانس' : 'Partner registration request'}</h4>
                <input
                  required
                  className="field !min-h-10 text-sm"
                  placeholder={fa ? 'نام آژانس / شرکت' : 'Agency name'}
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                />
                <input required type="email" dir="ltr" className="field !min-h-10 text-sm" placeholder="partner@agency.com" />
                <input required dir="ltr" className="field !min-h-10 text-sm" placeholder="+98 21 ..." />
                <button type="submit" className="btn btn-primary w-full !min-h-10 !text-sm">
                  {fa ? 'ارسال درخواست همکاری' : 'Submit inquiry'}
                </button>
                {agencySent && (
                  <p className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-xs text-ink" role="status">
                    {fa
                      ? `درخواست نمایشی آژانس «${agencyName}» ثبت شد. تیم بازرگانی در نسخهٔ واقعی با شما تماس می‌گیرد.`
                      : `Demo inquiry recorded for "${agencyName}".`}
                  </p>
                )}
              </form>
            </div>
          )}

          {tab === 'careers' && (
            <div className="space-y-4">
              <p className="text-sm text-dim">
                {fa
                  ? 'فرصت‌های همکاری در تیم عملیات پرواز، خدمات زمینی، مهمانداری و مهندسی نرم‌افزار:'
                  : 'Open roles across flight operations, cabin services, ground handling, and engineering:'}
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {JOB_OPENINGS.map((job) => {
                  const applied = appliedIds.includes(job.id);
                  return (
                    <div key={job.id} className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                      <div>
                        <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-[11px] text-primary-glow">
                          {fa ? job.deptFa : job.deptEn}
                        </span>
                        <h3 className="mt-2 font-bold text-ink">{fa ? job.titleFa : job.titleEn}</h3>
                        <p className="mt-1 text-xs text-dim">
                          {fa ? job.locFa : job.locEn} · {fa ? job.typeFa : job.typeEn}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={applied}
                        onClick={() => setApplyingJob(job)}
                        className={cn('btn !min-h-9 !text-xs w-fit', applied ? 'btn-ghost !border-primary/40 !text-primary-glow' : 'btn-primary')}
                      >
                        {applied ? (fa ? 'رزومه ارسال شد ✓' : 'Applied ✓') : fa ? 'ارسال درخواست' : 'Apply now'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'safety' && (
            <div className="grid gap-4 md:grid-cols-3">
              {SAFETY_REPORTS.map((r) => (
                <article key={r.id} className="flex flex-col rounded-xl border border-line bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between text-[11px] text-dim">
                    <span className="tele font-semibold text-primary-glow">{r.code}</span>
                    <span className="tele">{r.date}</span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-ink">{fa ? r.titleFa : r.titleEn}</h3>
                  <p className="mt-2 flex-1 text-xs leading-6 text-dim">{fa ? r.summaryFa : r.summaryEn}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-glow">
                    {fa ? 'گزارش نمایشی · انطباق کامل' : 'Sample report · Verified'}
                  </span>
                </article>
              ))}
            </div>
          )}

          {tab === 'blog' && (
            <div className="grid gap-4 md:grid-cols-3">
              {BLOG_ARTICLES.map((art) => (
                <article key={art.id} className="flex flex-col rounded-xl border border-line bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between text-[11px] text-dim">
                    <span className="rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 text-primary-glow">
                      {fa ? art.tagFa : art.tagEn}
                    </span>
                    <span className="tele">{art.date}</span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold leading-snug text-ink">{fa ? art.titleFa : art.titleEn}</h3>
                  <p className="mt-2 flex-1 text-xs leading-6 text-dim">{fa ? art.excerptFa : art.excerptEn}</p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(art)}
                    className="mt-4 w-fit text-xs font-semibold text-primary-glow underline-offset-4 hover:underline"
                  >
                    {fa ? 'مطالعه کامل ↗' : 'Read article ↗'}
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Blog modal */}
      {activeArticle && (
        <div
          className="pe fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={(e) => { if (e.target === e.currentTarget) setActiveArticle(null); }}
        >
          <div className="hud-scroll max-h-[85svh] w-full max-w-xl overflow-y-auto rounded-[16px] border border-line-strong bg-[#1b1e21] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="tele text-[11px] text-primary-glow">{activeArticle.date} · {fa ? activeArticle.tagFa : activeArticle.tagEn}</span>
                <h3 className="mt-1 text-lg font-extrabold text-ink">{fa ? activeArticle.titleFa : activeArticle.titleEn}</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setActiveArticle(null)}>✕</button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-8 text-dim">
              {(fa ? activeArticle.bodyFa : activeArticle.bodyEn).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Career apply modal */}
      {applyingJob && (
        <div
          className="pe fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={(e) => { if (e.target === e.currentTarget) setApplyingJob(null); }}
        >
          <form
            className="w-full max-w-md space-y-4 rounded-[16px] border border-line-strong bg-[#1b1e21] p-6"
            onSubmit={(e) => {
              e.preventDefault();
              setAppliedIds((prev) => [...prev, applyingJob.id]);
              setApplyingJob(null);
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-bold text-ink">{fa ? applyingJob.titleFa : applyingJob.titleEn}</h3>
              <button type="button" className="icon-btn" onClick={() => setApplyingJob(null)}>✕</button>
            </div>
            <input required className="field !min-h-10 text-sm" placeholder={fa ? 'نام و نام خانوادگی' : 'Full name'} />
            <input required type="email" dir="ltr" className="field !min-h-10 text-sm" placeholder="email@example.com" />
            <input required dir="ltr" className="field !min-h-10 text-sm" placeholder={fa ? 'لینک رزومه یا پروفایل لینکدین' : 'Resume / LinkedIn URL'} />
            <button type="submit" className="btn btn-primary w-full">{fa ? 'ارسال رزومه (دمو)' : 'Submit application (demo)'}</button>
          </form>
        </div>
      )}
    </section>
  );
}
