import { CITY, type CityId } from './cities';
import type { CabinClass } from './cabin';
import { findRoute, routeDistanceKm } from './routes';

export interface ExtraService {
  id: 'homeCheckin' | 'fastTrack' | 'transfer' | 'baggage' | 'insurance';
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  priceToman: number;
  priceUsd: number;
  perPassenger?: boolean;
}

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: 'homeCheckin',
    titleFa: 'هوم چک‌این (پذیرش در محل)',
    titleEn: 'Home Check-In',
    descFa: 'اعزام کارشناس وِلارین به نشانی شما پیش از پرواز برای بررسی مدارک و تحویل بار و صدور کارت پرواز.',
    descEn: 'A Velaryn agent visits your address prior to departure to verify documents, collect bags, and issue boarding passes.',
    priceToman: 1850000,
    priceUsd: 29,
  },
  {
    id: 'fastTrack',
    titleFa: 'گذر سریع فرودگاهی (Fast Track)',
    titleEn: 'Fast Track & SkyPriority',
    descFa: 'عبور اختصاصی از گیت بازرسی و کنترل گذرنامه بدون انتظار در صف‌های عمومی ترمینال.',
    descEn: 'Dedicated priority lane through security screening and passport control without waiting in standard queues.',
    priceToman: 1200000,
    priceUsd: 19,
    perPassenger: true,
  },
  {
    id: 'transfer',
    titleFa: 'ترانسفر اختصاصی فرودگاه',
    titleEn: 'Airport Transfer',
    descFa: 'سرویس رفت یا برگشت خودروی تشریفاتی با رانندهٔ حرفه‌ای از مبدأ شهر تا ترمینال پرواز.',
    descEn: 'Executive chauffeur-driven pickup or drop-off seamlessly coordinated with your flight arrival or departure.',
    priceToman: 2400000,
    priceUsd: 38,
  },
  {
    id: 'baggage',
    titleFa: 'اضافه‌بار (+۲۰ کیلوگرم)',
    titleEn: 'Extra Baggage (+20 kg)',
    descFa: 'افزایش سهمیهٔ بار مجاز تحویلی با تخفیف ویژهٔ رزرو آنلاین پیش از مراجعه به فرودگاه.',
    descEn: 'Add 20 kg of checked luggage allowance at discounted online rates before arriving at the airport.',
    priceToman: 980000,
    priceUsd: 16,
    perPassenger: true,
  },
  {
    id: 'insurance',
    titleFa: 'بیمه کامل سفر',
    titleEn: 'Travel Insurance',
    descFa: 'پوشش جامع لغو پرواز، تأخیر، مفقودی چمدان و خدمات درمانی اضطراری در طول سفر.',
    descEn: 'Comprehensive coverage for cancellations, delays, lost luggage, and emergency medical assistance.',
    priceToman: 650000,
    priceUsd: 11,
    perPassenger: true,
  },
];

export const EXTRA_SERVICE_MAP = Object.fromEntries(EXTRA_SERVICES.map((e) => [e.id, e])) as Record<
  ExtraService['id'],
  ExtraService
>;

export interface SignatureServiceItem {
  id: string;
  icon: 'home' | 'bolt' | 'car' | 'seat' | 'bag' | 'shield';
  titleFa: string;
  titleEn: string;
  shortFa: string;
  shortEn: string;
  detailFa: string;
  detailEn: string;
  tagFa: string;
  tagEn: string;
}

export const SIGNATURE_SERVICES: SignatureServiceItem[] = [
  {
    id: 'srv-home',
    icon: 'home',
    titleFa: 'هوم چک‌این',
    titleEn: 'Home Check-In',
    shortFa: 'انجام تشریفات پرواز و تحویل بار در منزل یا محل کار شما.',
    shortEn: 'Complete check-in formalities and luggage drop from home or office.',
    detailFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. تیم پذیرش سیار وِلارین ۲۴ ساعت پیش از پرواز با شما هماهنگ می‌کند، مدارک را بررسی کرده و کارت پرواز و رسید بار را همان‌جا صادر می‌کند تا با آرامش مستقیم وارد سالن پرواز شوید.',
    detailEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our mobile concierge team coordinates pickup up to 24 hours before departure, verifies travel documents, seals your checked bags, and issues boarding passes on the spot.',
    tagFa: 'اختصاصی VIP',
    tagEn: 'Concierge',
  },
  {
    id: 'srv-fast',
    icon: 'bolt',
    titleFa: 'گذر سریع (Fast Track)',
    titleEn: 'Fast Track / SkyPriority',
    shortFa: 'مسیر ویژهٔ بازرسی، گذرنامه و تحویل اولویت‌دار بار.',
    shortEn: 'Expedited lanes for security, immigration, and priority baggage.',
    detailFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. با فعال‌سازی سرویس گذر سریع، در فرودگاه‌های منتخب از گیت اختصاصی عبور می‌کنید و بار شما با برچسب Priority جزء اولین محموله‌های روی نوار نقاله خواهد بود.',
    detailEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Skip peak-hour queues at selected domestic and regional airports with priority security access and first-off baggage handling.',
    tagFa: 'صرفه‌جویی در زمان',
    tagEn: 'Priority',
  },
  {
    id: 'srv-transfer',
    icon: 'car',
    titleFa: 'ترانسفر فرودگاهی',
    titleEn: 'Airport Transfer',
    shortFa: 'خودروهای مدرن با رانندهٔ تشریفاتی هماهنگ با ساعت پرواز.',
    shortEn: 'Modern chauffeur-driven vehicles synchronized with flight status.',
    detailFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. حتی در صورت تغییر ساعت پرواز، سیستم ترانسفر وِلارین زمان حرکت خودرو را به‌طور خودکار به‌روزرسانی می‌کند تا بدون معطلی به مقصد برسید.',
    detailEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Should your flight schedule shift, dispatch automatically adjusts pickup times so your ride is waiting exactly when you land.',
    tagFa: 'درب تا درب',
    tagEn: 'Door-to-door',
  },
  {
    id: 'srv-seat',
    icon: 'seat',
    titleFa: 'انتخاب صندلی دلخواه',
    titleEn: 'Advance Seat Selection',
    shortFa: 'انتخاب صندلی کنار پنجره، راهرو یا ردیف با فضای پای بیشتر.',
    shortEn: 'Choose window, aisle, or extra-legroom rows before boarding.',
    detailFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. هنگام خرید بلیت یا در بخش حساب کاربری، روی نقشهٔ واقعی کابین صندلی خود را به‌دلخواه رزرو کنید و کنار همراهانتان بنشینید.',
    detailEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Preview the interactive cabin layout during booking or from your account dashboard to pick window, aisle, or front-row seating.',
    tagFa: 'آنلاین و آنی',
    tagEn: 'Interactive map',
  },
  {
    id: 'srv-bag',
    icon: 'bag',
    titleFa: 'خرید اضافه‌بار آنلاین',
    titleEn: 'Prepaid Extra Baggage',
    shortFa: 'افزایش سهمیهٔ بار با تعرفهٔ کمتر از نرخ فرودگاهی.',
    shortEn: 'Add extra luggage weight online for less than airport rates.',
    detailFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. بسته‌های ۱۰، ۲۰ و ۳۰ کیلوگرمی اضافه‌بار را پیش از پرواز به بلیت خود اضافه کنید و بدون پرداخت هزینهٔ مازاد در کانتر پذیرش سفر کنید.',
    detailEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bundle prepaid baggage packs ahead of departure and avoid last-minute excess weight fees at the check-in counter.',
    tagFa: 'تا ۳۰٪ به‌صرفه‌تر',
    tagEn: 'Save up to 30%',
  },
  {
    id: 'srv-ins',
    icon: 'shield',
    titleFa: 'بیمه مسافرتی',
    titleEn: 'Travel Insurance',
    shortFa: 'پوشش پزشکی، تأخیر پرواز و جبران خسارت بار.',
    shortEn: 'Medical, flight delay, and luggage protection worldwide.',
    detailFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. با همکاری شرکت‌های معتبر بیمه، پوشش کامل حوادث سفر، لغو غیرمنتظره و پیگیری ۲۴ ساعته در تمام مسیرهای داخلی و بین‌المللی ارائه می‌شود.',
    detailEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Travel with confidence backed by 24/7 assistance, emergency medical coverage, and baggage loss protection on every route.',
    tagFa: 'پشتیبانی ۲۴/۷',
    tagEn: '24/7 cover',
  },
];

export function estimateFare(
  from: CityId,
  to: CityId,
  cabinClass: CabinClass,
  tripType: 'oneWay' | 'roundTrip',
): { toman: number; usd: number } {
  const isIntl = !!(CITY[from]?.intl || CITY[to]?.intl);
  const direct = findRoute(from, to);
  const distKm = direct ? routeDistanceKm(direct) : 1100;
  let baseToman = isIntl ? 11500000 + distKm * 1800 : 2800000 + distKm * 1650;
  let baseUsd = isIntl ? 180 + distKm * 0.035 : 42 + distKm * 0.025;

  if (cabinClass === 'business') {
    baseToman *= 1.85;
    baseUsd *= 1.85;
  }
  if (tripType === 'roundTrip') {
    baseToman *= 1.88; // slight round-trip savings
    baseUsd *= 1.88;
  }
  return {
    toman: Math.round(baseToman / 50000) * 50000,
    usd: Math.round(baseUsd),
  };
}

export function formatMoney(amount: number, lang: 'fa' | 'en', usePersianDigits: boolean): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'fa') {
    const out = usePersianDigits
      ? formatted.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
      : formatted;
    return `${out} تومان`;
  }
  return `$${formatted}`;
}

export interface FleetItem {
  model: string;
  count: number;
  rangeKm: string;
  seats: string;
  roleFa: string;
  roleEn: string;
}

export const FLEET: FleetItem[] = [
  {
    model: 'Airbus A321neo',
    count: 5,
    rangeKm: '7,400 km',
    seats: '188',
    roleFa: 'مسیرهای بین‌المللی و پرتقاضا (دبی، استانبول، مشهد)',
    roleEn: 'International & high-demand routes (DXB, IST, MHD)',
  },
  {
    model: 'Airbus A320neo',
    count: 7,
    rangeKm: '6,300 km',
    seats: '156',
    roleFa: 'ستون فقرات پروازهای داخلی و منطقه‌ای',
    roleEn: 'Core domestic & regional network workhorse',
  },
  {
    model: 'ATR 72-600',
    count: 4,
    rangeKm: '1,528 km',
    seats: '70',
    roleFa: 'پروازهای کوتاه‌برد و اتصال شهرهای منطقه‌ای',
    roleEn: 'Short-haul & regional airport connectivity',
  },
];

export interface JobOpening {
  id: string;
  titleFa: string;
  titleEn: string;
  deptFa: string;
  deptEn: string;
  locFa: string;
  locEn: string;
  typeFa: string;
  typeEn: string;
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    titleFa: 'کمک‌خلبان (First Officer - A320 Family)',
    titleEn: 'First Officer — A320 Family',
    deptFa: 'عملیات پرواز',
    deptEn: 'Flight Operations',
    locFa: 'تهران (فرودگاه مهرآباد)',
    locEn: 'Tehran (THR)',
    typeFa: 'تمام‌وقت',
    typeEn: 'Full-time',
  },
  {
    id: 'job-2',
    titleFa: 'مهماندار پرواز (Cabin Crew)',
    titleEn: 'Cabin Crew Member',
    deptFa: 'خدمات مسافران',
    deptEn: 'Inflight Services',
    locFa: 'تهران / شیراز / مشهد',
    locEn: 'Tehran / Shiraz / Mashhad',
    typeFa: 'شیفتی',
    typeEn: 'Shift-based',
  },
  {
    id: 'job-3',
    titleFa: 'کارشناس خدمات زمینی و هوم چک‌این',
    titleEn: 'Ground Operations & Concierge Specialist',
    deptFa: 'خدمات فرودگاهی',
    deptEn: 'Ground Handling',
    locFa: 'تهران (فرودگاه امام خمینی)',
    locEn: 'Tehran (IKA)',
    typeFa: 'تمام‌وقت',
    typeEn: 'Full-time',
  },
  {
    id: 'job-4',
    titleFa: 'توسعه‌دهنده ارشد فرانت‌اند (React / Next.js)',
    titleEn: 'Senior Frontend Engineer (React / Next.js)',
    deptFa: 'فناوری و دیجیتال',
    deptEn: 'Digital & Product',
    locFa: 'تهران / هیبرید',
    locEn: 'Tehran / Hybrid',
    typeFa: 'تمام‌وقت',
    typeEn: 'Full-time',
  },
];

export interface SafetyReport {
  id: string;
  code: string;
  date: string;
  titleFa: string;
  titleEn: string;
  summaryFa: string;
  summaryEn: string;
}

export const SAFETY_REPORTS: SafetyReport[] = [
  {
    id: 'sf-1',
    code: 'SMS-2026-Q4',
    date: '2026-12-01',
    titleFa: 'گزارش فصلی انطباق ایمنی و بازرسی ناوگان',
    titleEn: 'Quarterly Safety Compliance & Fleet Audit',
    summaryFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. شاخص عملکرد ایمنی ناوگان در سه‌ماهه چهارم مطابق استانداردهای بین‌المللی IOSA و دستورالعمل‌های سازمان هواپیمایی بررسی و تأیید شده است.',
    summaryEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fourth-quarter operational audits confirm full compliance across scheduled maintenance cycles, crew fatigue protocols, and ramp safety benchmarks.',
  },
  {
    id: 'sf-2',
    code: 'SMS-2026-Q3',
    date: '2026-09-18',
    titleFa: 'دستورالعمل عملیات پرواز در شرایط جوی ویژه (زمستان)',
    titleEn: 'Winter Weather & Crosswind Operations Bulletin',
    summaryFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. به‌روزرسانی رویه‌های یخ‌زدایی، پایش باد جانبی در فرودگاه‌های کوهستانی و زمان‌بندی جایگزین جهت حفظ ایمنی کامل پروازها.',
    summaryEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Updated de-icing turnaround guidance and crosswind diversion thresholds for northern and highland destinations.',
  },
  {
    id: 'sf-3',
    code: 'SMS-2026-07',
    date: '2026-07-04',
    titleFa: 'گزارش شفافیت تأخیرها و مدیریت حقوق مسافران',
    titleEn: 'On-Time Performance & Passenger Rights Report',
    summaryFa:
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم. بررسی آماری نرخ پروازهای به‌موقع و سازوکار استرداد آنی بلیت در زمان تغییر برنامه پروازی.',
    summaryEn:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Statistical review of departure punctuality, disruption communication SLA, and automated refund processing times.',
  },
];

export interface BlogArticle {
  id: string;
  date: string;
  tagFa: string;
  tagEn: string;
  titleFa: string;
  titleEn: string;
  excerptFa: string;
  excerptEn: string;
  bodyFa: string[];
  bodyEn: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'bl-1',
    date: '2026-12-18',
    tagFa: 'اخبار ناوگان',
    tagEn: 'Fleet News',
    titleFa: 'افزایش پروازهای مستقیم تهران–دبی در فصل زمستان',
    titleEn: 'Expanded Daily Tehran–Dubai Frequencies for Winter',
    excerptFa: 'راه‌اندازی نوبت جدید پروازی با هواپیمای A321neo و کابین بیزینس بازطراحی‌شده.',
    excerptEn: 'Introducing a new afternoon rotation operated by our refreshed A321neo cabin.',
    bodyFa: [
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.',
      'کتاب‌های زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می‌طلبد تا با نرم‌افزارها شناخت بیشتری را برای طراحان رایانه‌ای علی‌الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد.',
    ],
    bodyEn: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Passengers booked on the afternoon rotation enjoy upgraded Fast Track eligibility and complimentary digital boarding passes.',
    ],
  },
  {
    id: 'bl-2',
    date: '2026-11-30',
    tagFa: 'خدمات جدید',
    tagEn: 'New Service',
    titleFa: 'سرویس هوم چک‌این در تهران و شیراز فعال شد',
    titleEn: 'Home Check-In Now Available in Tehran & Shiraz',
    excerptFa: 'مدارک و چمدان خود را پیش از رسیدن به فرودگاه به کارشناس وِلارین بسپارید.',
    excerptEn: 'Complete bag drop and document checks right from your doorstep before flying.',
    bodyFa: [
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. مسافران پروازهای داخلی و بین‌المللی از این پس می‌توانند حین خرید بلیت آنلاین یا از داخل حساب کاربری، زمان حضور تیم پذیرش سیار را انتخاب کنند.',
      'تمامی مراحل بسته‌بندی امنیتی بار، ثبت پلمپ و صدور کارت پرواز به‌صورت دیجیتال انجام می‌شود و وضعیت چمدان تا رسیدن به مقصد در پورتال مشتری قابل پیگیری است.',
    ],
    bodyEn: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Travelers flying from Tehran or Shiraz can schedule a doorstep check-in window directly during online checkout or later inside their Velaryn account.',
      'Security tagging, luggage weighing, and mobile boarding pass issuance are completed within minutes so you can head straight to the departure gate.',
    ],
  },
  {
    id: 'bl-3',
    date: '2026-11-12',
    tagFa: 'راهنمای سفر',
    tagEn: 'Travel Guide',
    titleFa: 'نکات کاربردی برای سفر سریع و بدون استرس در پروازهای داخلی',
    titleEn: 'How to Breeze Through Domestic Departures',
    excerptFa: 'از انتخاب آنلاین صندلی تا استفاده از اعتبارسنجی دیجیتال بلیت و گذر سریع.',
    excerptEn: 'From advance seat picks to digital ticket verification and priority lanes.',
    bodyFa: [
      'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. برای تجربه‌ای آرام‌تر در روز پرواز، پیشنهاد می‌شود ۲۴ ساعت پیش از حرکت صندلی خود را ثبت کرده و کد پیگیری بلیت را در بخش اعتبارسنجی سایت بررسی نمایید.',
      'استفاده از کیف دستی استاندارد، بررسی وضعیت زندهٔ پرواز در تابلو برنامه پروازی و فعال‌سازی بیمه سفر از دیگر اقداماتی است که زمان انتظار شما را به حداقل می‌رساند.',
    ],
    bodyEn: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Confirming your seat online, verifying your PNR code, and checking the live departure board significantly shorten your airport journey.',
      'Consider pairing Economy or Business bookings with Fast Track and prepaid baggage to avoid surprise counter queues during holiday peaks.',
    ],
  },
];
