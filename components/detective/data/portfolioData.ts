const base = process.env.NEXT_PUBLIC_PORTFOLIO_BASE || "";
import { EvidenceNode, ProjectEvidence, ExperienceEvidence, SkillItem } from '../types';

export const EVIDENCE_NODES: EvidenceNode[] = [
  {
    id: 'case-file',
    index: 0,
    title: {
      fa: 'پروندهٔ کارآگاهی: سحر پاک',
      en: 'CASE #2026-SP: SAHAR PAK',
    },
    subtitle: {
      fa: 'توسعه‌دهندهٔ فرانت‌اند و وب سه‌بعدی',
      en: 'Frontend & 3D Web Architect',
    },
    category: 'case_file',
    clueCode: 'CLUE-00',
    stampText: {
      fa: 'محرمانه — برای بازبینی',
      en: 'CLASSIFIED DOSSIER',
    },
    stampColor: 'red',
    x: 480,
    y: 460,
    rotation: -1.5,
    pinnedBy: 'red-pin',
    arrowToNext: {
      label: {
        fa: 'بررسی هویت و مشخصات مظنون ➔',
        en: 'INVESTIGATE SUSPECT PROFILE ➔',
      },
      direction: 'right',
    },
  },
  {
    id: 'profile',
    index: 1,
    title: {
      fa: 'هویت و طرز فکر مهندسی',
      en: 'IDENTITY & ENGINEERING MINDSET',
    },
    subtitle: {
      fa: 'تحلیل معماری، Three.js و تعامل کاربر',
      en: 'Component Architecture & 3D Interactions',
    },
    category: 'profile',
    clueCode: 'CLUE-01',
    stampText: {
      fa: 'تأیید هویت کارآگاهی',
      en: 'IDENTITY VERIFIED',
    },
    stampColor: 'amber',
    x: 1480,
    y: 420,
    rotation: 1.2,
    pinnedBy: 'clip',
    arrowToNext: {
      label: {
        fa: 'سلاح‌ها و ابزارهای فنی ➔',
        en: 'FORENSIC TOOLS & TECH ARSENAL ➔',
      },
      direction: 'right',
    },
  },
  {
    id: 'weapons',
    index: 2,
    title: {
      fa: 'سلاح‌های توسعه و ابزارها',
      en: 'WEAPONS OF CHOICE & SKILLS',
    },
    subtitle: {
      fa: 'جعبه‌ابزار تخصصی برای حل معماهای وب',
      en: 'Core Stack, Modern UI & Data Pipeline',
    },
    category: 'weapons',
    clueCode: 'CLUE-02',
    stampText: {
      fa: 'تأیید مهارت‌های فنی',
      en: 'BALLISTICS VERIFIED',
    },
    stampColor: 'green',
    x: 2580,
    y: 460,
    rotation: -1.8,
    pinnedBy: 'brass-pin',
    arrowToNext: {
      label: {
        fa: 'صحنه جرم ۱: مرکز کنترل پرواز سه‌بعدی ➔',
        en: 'EVIDENCE 1: 3D FLIGHT CENTER ➔',
      },
      direction: 'down',
    },
  },
  {
    id: 'velaryn',
    index: 3,
    title: {
      fa: 'صحنهٔ جرم ۱: وِلارین (Velaryn)',
      en: 'CRIME SCENE #1: VELARYN 3D',
    },
    subtitle: {
      fa: 'مرکز کنترل پرواز سه‌بعدی با Three.js و Next.js',
      en: 'Aerospace Flight Operations Center with Three.js',
    },
    category: 'velaryn',
    clueCode: 'CLUE-03',
    stampText: {
      fa: 'حل‌شده: شاهکار سه‌بعدی',
      en: 'CASE SOLVED: 3D HERO',
    },
    stampColor: 'green',
    x: 2620,
    y: 1420,
    rotation: 1.5,
    pinnedBy: 'red-pin',
    arrowToNext: {
      label: {
        fa: 'صحنه جرم ۲: سامانه‌های سازمان‌های بزرگ ➔',
        en: 'EVIDENCE 2: ENTERPRISE SYSTEMS ➔',
      },
      direction: 'left',
    },
  },
  {
    id: 'enterprise',
    index: 4,
    title: {
      fa: 'صحنهٔ جرم ۲: فکت‌نگار و نیک‌آرا',
      en: 'CRIME SCENE #2: FACTNEGAR & NIKARA',
    },
    subtitle: {
      fa: 'سامانه‌های حساس خبری و انتخاباتی سازمانی',
      en: 'Fact-checking & 4-Tier Electoral Platforms',
    },
    category: 'enterprise',
    clueCode: 'CLUE-04',
    stampText: {
      fa: 'فوق محرمانه سازمانی',
      en: 'TOP SECRET ENTERPRISE',
    },
    stampColor: 'red',
    x: 1480,
    y: 1420,
    rotation: -0.8,
    pinnedBy: 'tape',
    arrowToNext: {
      label: {
        fa: 'صحنه جرم ۳: سفارش‌های اختصاصی و برندها ➔',
        en: 'EVIDENCE 3: CLIENT COMMISSIONS ➔',
      },
      direction: 'left',
    },
  },
  {
    id: 'clients',
    index: 5,
    title: {
      fa: 'صحنهٔ جرم ۳: میعاد مولایی، پیگچم، ثریا بهادری',
      en: 'CRIME SCENE #3: CLIENT COMMISSIONS',
    },
    subtitle: {
      fa: 'آموزش ریاضی، پتروشیمی صنعتی و خانهٔ مد لوکس',
      en: 'EdTech, Petrochemical & Luxury Fashion Sites',
    },
    category: 'clients',
    clueCode: 'CLUE-05',
    stampText: {
      fa: 'موفقیت در انتشار زنده',
      en: 'DEPLOYED & LIVE',
    },
    stampColor: 'green',
    x: 460,
    y: 1420,
    rotation: 2.1,
    pinnedBy: 'brass-pin',
    arrowToNext: {
      label: {
        fa: 'بررسی پروندهٔ سوابق کاری ➔',
        en: 'TRACKING SERVICE RECORD ➔',
      },
      direction: 'down',
    },
  },
  {
    id: 'experience',
    index: 6,
    title: {
      fa: 'دفترچهٔ سوابق کاری و مأموریت‌ها',
      en: 'FIELD SERVICE RECORD & CAREER',
    },
    subtitle: {
      fa: 'توسعه‌دهندهٔ فرانت‌اند در نیک‌اندیش و پروژه‌های مستقل',
      en: 'Frontend Developer at Nikandish & Freelance',
    },
    category: 'experience',
    clueCode: 'CLUE-06',
    stampText: {
      fa: 'سوابق کاری مستند و تأییدشده',
      en: 'VERIFIED CREDENTIALS',
    },
    stampColor: 'amber',
    x: 500,
    y: 2420,
    rotation: -1.2,
    pinnedBy: 'red-pin',
    arrowToNext: {
      label: {
        fa: 'مدارک آکادمیک و زبان ➔',
        en: 'DIPLOMAS & LANGUAGES ➔',
      },
      direction: 'right',
    },
  },
  {
    id: 'education',
    index: 7,
    title: {
      fa: 'مدارک تحصیلی و صلاحیت‌های بین‌المللی',
      en: 'ACADEMIC DIPLOMAS & CERTIFICATES',
    },
    subtitle: {
      fa: 'مهندسی کامپیوتر با معدل ۱۷٫۸۲ و مجتمع فنی تهران',
      en: 'BSc Computer Engineering (17.82/20) & Languages',
    },
    category: 'education',
    clueCode: 'CLUE-07',
    stampText: {
      fa: 'مدرک رسمی معتبر',
      en: 'ACADEMIC DECREE',
    },
    stampColor: 'green',
    x: 1500,
    y: 2420,
    rotation: 1.1,
    pinnedBy: 'tape',
    arrowToNext: {
      label: {
        fa: 'اتمام پرونده: ترمینال تماس و استخدام ➔',
        en: 'FINAL LEAD: DISPATCH & CONTACT ➔',
      },
      direction: 'right',
    },
  },
  {
    id: 'contact',
    index: 8,
    title: {
      fa: 'ترمینال تلگراف و ارتباط با کارآگاه',
      en: 'DISPATCH TERMINAL & CASE CLOSED',
    },
    subtitle: {
      fa: 'پروژه‌ای دارید یا قصد استخدام؟ تماس بگیرید',
      en: 'Got a case to solve? Contact Sahar Pak',
    },
    category: 'contact',
    clueCode: 'CLUE-08',
    stampText: {
      fa: 'پرونده حل شد — آماده همکاری',
      en: 'CASE SOLVED — READY FOR HIRE',
    },
    stampColor: 'red',
    x: 2600,
    y: 2400,
    rotation: -1.4,
    pinnedBy: 'red-pin',
  },
];

export const PROJECTS_DATA: ProjectEvidence[] = [
  {
    id: 'velaryn',
    caseBadge: 'EXHIBIT-A',
    title: {
      fa: 'وِلارین (Velaryn)',
      en: 'Velaryn Flight Operations',
    },
    category: {
      fa: 'وب سه‌بعدی و مرکز کنترل پرواز',
      en: '3D Aerospace Flight Control Center',
    },
    description: {
      fa: 'مرکز کنترل پرواز سه‌بعدی ساخته‌شده با Next.js و Three.js، شامل کرهٔ زمین تعاملی با بافت ماهواره‌ای باکیفیت، مسیرهای متحرک پرواز، کابین شبیه‌سازی‌شده قابل‌چرخش و سیستم رزرو پرواز آزمایشی.',
      en: 'Next.js & Three.js aerospace mission dashboard featuring an interactive satellite-textured 3D Earth, animated orbital flight arcs, a 360° rotatable aircraft cabin view, and flight reservation simulation.',
    },
    longDescription: {
      fa: 'این پروژه مرزهای Three.js در وب فرانت‌اند را به چالش می‌کشد. با استفاده از سایه‌زن‌های سفارشی (Custom Shaders)، محاسبات ماتریس دوربین سه‌بعدی، لایه‌بندی ذرات اتمسفر زمین و سیستم ناوبری سیال، کاربر می‌تواند پروازها را در زمان واقعی رصد کند و درون کابین هواپیما قدم بگذارد.',
      en: 'Pushes the boundaries of real-time 3D web graphics using Three.js and Next.js. Integrates custom atmosphere shaders, orbital geometry curves, matrix camera dampening, and interactive cockpit inspection for a cinematic aerospace experience.',
    },
    image: `${base}/detective/images/velaryn-home.jpg`,
    tags: ['Three.js', 'Next.js', 'React', 'WebGL', 'TypeScript', 'Tailwind CSS', 'Shaders'],
    link: 'https://saharpak3.github.io/portfolio/velaryn/',
    linkLabel: {
      fa: 'باز کردن پروژهٔ زنده',
      en: 'Open Live 3D Simulation',
    },
    metrics: [
      { fa: 'فریم‌ریت پایدار ۶۰FPS در مرورگر', en: 'Rock-solid 60 FPS WebGL' },
      { fa: 'شبیه‌سازی کامل کابین ۳۶۰ درجه', en: 'Full 360° Cockpit View' },
      { fa: 'نقشهٔ کروی زمین با داده‌های ماهواره‌ای', en: 'Photorealistic Satellite Earth' },
    ],
  },
  {
    id: 'factnegar',
    caseBadge: 'EXHIBIT-B',
    title: {
      fa: 'فکت‌نگار (FactNegar)',
      en: 'FactNegar News Verification',
    },
    category: {
      fa: 'سامانه راستی‌آزمایی و انتشار خبر',
      en: 'Enterprise News Verification System',
    },
    description: {
      fa: 'پیاده‌سازی فرانت‌اند سامانهٔ خبری حساس با سطوح دسترسی چندلایه شامل کاربر مهمان، کاربر احراز هویت‌شده، ناشر و سردبیر برای بررسی شایعات، راستی‌آزمایی صحت اخبار و مدیریت انتشار.',
      en: 'Frontend architecture for an enterprise journalism and fact-checking portal with strict multi-tier permissions (Guest, Verified User, Publisher, Editor-in-Chief) to debunk rumors and manage publication lifecycles.',
    },
    longDescription: {
      fa: 'توسعهٔ کامل رابط کاربری با React، مدیریت امن توکن‌های دسترسی، اعتبارسنجی پیشرفتهٔ فرم‌ها، نمودارهای ارزیابی درصد صحت اخبار، پنل اختصاصی دبیران برای بازبینی منابع، و بهینه‌سازی بارگذاری برای حجم بالای ترافیک خبری.',
      en: 'Complete React frontend with secure role-based routing, token refresh workflows, truth-meter credibility scores, live moderation queues, and responsive editorial layout designed for zero-failure under breaking news load.',
    },
    image: `${base}/detective/images/factnegar.jpg`,
    tags: ['React', 'TypeScript', 'Axios', 'Tailwind CSS', 'RBAC Security', 'State Management'],
    isConfidential: true,
    confidentialNote: {
      fa: 'محصول سازمانی — دسترسی عمومی محدود به پرسنل احراز هویت‌شده',
      en: 'Enterprise Product — Internal deployment with access-controlled credentials',
    },
    linkLabel: {
      fa: 'مشاهدهٔ پورتال سازمانی',
      en: 'View Portal Overview',
    },
    metrics: [
      { fa: '۴ سطح دسترسی تفکیک‌شده (کاربر تا سردبیر)', en: '4 Tiered Role Permissions' },
      { fa: 'مدیریت بیش از ۱۰۰۰ شایعه و خبر', en: 'Handled 1,000+ Fact Checks' },
    ],
  },
  {
    id: 'nikara',
    caseBadge: 'EXHIBIT-C',
    title: {
      fa: 'نیک‌آرا (NikAra)',
      en: 'NikAra Electoral Platform',
    },
    category: {
      fa: 'سامانهٔ جامع انتخابات الکترونیک',
      en: 'National Electoral & Quota Platform',
    },
    description: {
      fa: 'طراحی و پیاده‌سازی کامل فرانت‌اند پلتفرم انتخاباتی با ۴ نقش (رأی‌دهنده، کاندید، مدیریت، ناظر). دارای سهمیه‌بندی مجمع، چت لحظه‌ای WebSocket برای اصلاح رزومه و نتایج برخط.',
      en: 'Full frontend design and implementation of a mission-critical election platform with 4 roles (Voter, Candidate, Admin, Observer), demographic quota algorithms, real-time WebSocket candidate resume revision chat, and live audit tallies.',
    },
    longDescription: {
      fa: 'پیاده‌سازی جریان‌های پیچیده سهمیه‌بندی مجامع بر اساس شهر، جنسیت یا هیئت‌علمی، انتخابات استانی چندمرحله‌ای، محدودیت‌های حداقل و حداکثر رأی کلی و گروهی، بازه‌های زمانی دقیق رأی‌گیری با تایمرهای همگام، و نمایش گرافیکی آمار زنده برای ناظران رسمی.',
      en: 'Engineered complex assembly quota logic based on location, gender, and academic hierarchy; multi-district runoff voting, group voting caps, synchronized countdown timers, and live visual analytics for election observers.',
    },
    image: `${base}/detective/images/nikara.jpg`,
    tags: ['React', 'WebSocket', 'TypeScript', 'Chart.js', 'Tailwind CSS', 'Security Protocols'],
    isConfidential: true,
    confidentialNote: {
      fa: 'سامانهٔ حاکمیتی و سازمانی — دسترسی بر اساس احراز هویت دو مرحله‌ای',
      en: 'Institutional Enterprise System — Deployed for certified organizational assemblies',
    },
    linkLabel: {
      fa: 'پایگاه اطلاعاتی نیک‌آرا',
      en: 'NikAra Platform Info',
    },
    metrics: [
      { fa: 'سیستم سهمیه‌بندی چندبعدی پیچیده', en: 'Multi-variable Quota Engine' },
      { fa: 'چت تعاملی زنده مبتنی بر WebSocket', en: 'Real-time WebSocket Resume Chat' },
    ],
  },
  {
    id: 'miadmolaie',
    caseBadge: 'EXHIBIT-D',
    title: {
      fa: 'میعاد مولایی (Miad Molaie)',
      en: 'Miad Molaie Math Academy',
    },
    category: {
      fa: 'پلتفرم آموزش آنلاین ریاضیات',
      en: 'Mathematics E-Learning Platform',
    },
    description: {
      fa: 'طراحی و پیاده‌سازی وب‌سایت آموزش تخصصی ریاضیات برای دسترسی هزاران دانش‌آموز به دوره‌های ویدیویی، کلاس‌های آنلاین، جزوات و آزمون‌های تحلیلی.',
      en: 'Designed and developed a specialized mathematics educational website providing high-performance video streaming access, course catalog, interactive curriculum, and student enrollment portal.',
    },
    longDescription: {
      fa: 'تجربه کاربری نرم و سریع با معماری کامپوننت‌محور، لودینگ هوشمند ویدیوها، سئو فنی دقیق برای جذب دانش‌آموزان کنکور و دانشگاه، و طراحی رابط کاربری چشم‌نواز که یادگیری ریاضی را لذت‌بخش می‌کند.',
      en: 'Fast, fluid UX optimized for video course browsing, mobile-first responsive layout, technical SEO for high organic search traffic, and high-contrast readable mathematical typography.',
    },
    image: `${base}/detective/images/miad.jpg`,
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Video Streaming', 'SEO', 'Responsive'],
    link: 'https://miadmolaie.com',
    linkLabel: {
      fa: 'مشاهدهٔ سایت miadmolaie.com',
      en: 'Visit miadmolaie.com',
    },
    metrics: [
      { fa: 'سایت زنده با هزاران بازدیدکننده', en: 'Live with thousands of students' },
      { fa: 'امتیاز لایت‌هاوس ۹۸/۱۰۰ در سرعت', en: '98/100 Lighthouse Performance' },
    ],
  },
  {
    id: 'soraya',
    caseBadge: 'EXHIBIT-E',
    title: {
      fa: 'خانهٔ مد ثریا بهادری',
      en: 'Soraya Bahadori Haute Couture',
    },
    category: {
      fa: 'وب‌سایت اختصاصی برند فشن',
      en: 'Luxury Fashion House Editorial',
    },
    description: {
      fa: 'طراحی و پیاده‌سازی مینیمال و لوکس وب‌سایت خانهٔ مد ثریا بهادری، نمایش مجموعه‌های فصلی، کاتالوگ لباس‌های سفارشی و فرم درخواست مشاوره طراحی اختصاصی.',
      en: 'Minimalist luxury website for haute couture fashion house Soraya Bahadori, featuring seasonal editorial lookbooks, bespoke couture showcases, and private stylist appointment booking.',
    },
    longDescription: {
      fa: 'تمرکز بر تایپوگرافی اشرافی، تصاویر باکیفیت بهینه‌شده، ترنزیشن‌های نرم و بی‌صدا، و رابط کاربری ادیتوریال منطبق بر استانداردهای خانه‌های مد مطرح دنیا مانند پاریس و میلان.',
      en: 'Editorial-grade aesthetics with silky smooth page transitions, high-fidelity responsive imagery, micro-interactions, and gold-standard typography worthy of European luxury ateliers.',
    },
    image: `${base}/detective/images/soraya.jpg`,
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Figma to Code', 'Micro-interactions'],
    link: 'https://sorayabahadori.vercel.app',
    linkLabel: {
      fa: 'مشاهدهٔ پیش‌نمایش sorayabahadori.vercel.app',
      en: 'View sorayabahadori.vercel.app',
    },
    metrics: [
      { fa: 'طراحی ادیتوریال و مینیمال لوکس', en: 'Bespoke Luxury Editorial Layout' },
    ],
  },
  {
    id: 'pigchem',
    caseBadge: 'EXHIBIT-F',
    title: {
      fa: 'پیگچم (Pigchem)',
      en: 'Pigchem Industrial Chemical',
    },
    category: {
      fa: 'پورتال صنعتی و صنایع شیمیایی',
      en: 'Petrochemical & Industrial Portal',
    },
    description: {
      fa: 'طراحی و اجرای پورتال شرکتی و معرفی کاتالوگ محصولات تخصصی شرکت پیگچم، دارای معرفی خطوط تولید، استانداردهای بین‌المللی و فرم استعلام قیمت صادراتی.',
      en: 'Corporate portal and technical product catalog for Pigchem industrial chemical manufacturer, highlighting product specifications, export standards, and international quote inquiry pipeline.',
    },
    longDescription: {
      fa: 'معماری اطلاعاتی منظم برای صدها محصول پلیمری و شیمیایی، جستجوی سریع مشخصات فنی، و طراحی واکنش‌گرا برای کارخانجات و بازرگانان حوزه صنایع پتروشیمی.',
      en: 'Structured data architecture for industrial chemical grades, technical data sheets (TDS), multi-lingual product filtering, and fast responsive customer inquiry flows.',
    },
    tags: ['Web Architecture', 'Tailwind CSS', 'JavaScript', 'Responsive Design'],
    link: 'https://pigchem.com',
    linkLabel: {
      fa: 'مشاهدهٔ سایت pigchem.com',
      en: 'Visit pigchem.com',
    },
    metrics: [
      { fa: 'کاتالوگ جامع محصولات و استعلام آنلاین', en: 'Full Chemical Catalog & Inquiries' },
    ],
  },
];

export const EXPERIENCES_DATA: ExperienceEvidence[] = [
  {
    role: {
      fa: 'توسعه‌دهندهٔ فرانت‌اند',
      en: 'Frontend Software Engineer',
    },
    company: {
      fa: 'شرکت نیک‌اندیش (Nikandish)',
      en: 'Nikandish Technology Corp',
    },
    period: {
      fa: 'ژانویه ۲۰۲۵ — فوریه ۲۰۲۶ (۱ سال و ۲ ماه)',
      en: 'January 2025 — February 2026 (14 Mos)',
    },
    badge: 'LEAD-EXP-01',
    summary: {
      fa: 'مسئولیت معماری، پیاده‌سازی و نگهداری فرانت‌اند سه محصول کلیدی سازمانی شرکت را بر عهده داشتم.',
      en: 'Architected, implemented, and maintained production frontends for three mission-critical enterprise systems.',
    },
    details: {
      fa: [
        'فکت‌نگار: توسعهٔ فرانت‌اند سامانهٔ خبری با تفکیک تجربه و دسترسی میان کاربر عادی، کاربر لاگین‌شده، ناشر و سردبیر در چرخهٔ بررسی صحت و انتشار اخبار.',
        'نیک‌آرا: طراحی و پیاده‌سازی کامل فرانت‌اند سامانهٔ انتخاباتی چهارنقشه (رأی‌دهنده، کاندید، مدیریت، ناظر) با پشتیبانی از سهمیه‌بندی مجامع، قواعد حداقل/حداکثر رأی، زمان‌بندی انتخابات و چت درون‌برنامه‌ای مبتنی بر WebSocket برای بازبینی رزومه.',
        'سامانهٔ سازمانی: طراحی فرم‌ساز داینامیک مبتنی بر JSON (فیلدهای وابسته مثل استان/شهر، آپلود فایل و اعتبارسنجی) به‌طوری که افزودن فرم جدید بدون تغییر منطق پایه انجام شود.',
      ],
      en: [
        'FactNegar: Engineered multi-tiered role segregation (Guest, Auth User, Publisher, Chief Editor) for rumor debunking and publishing workflows.',
        'NikAra: Complete architecture of a 4-role election system with assembly quotas, min/max voting constraints, synchronized voting windows, and real-time WebSocket chat for resume auditing.',
        'Dynamic Form Engine: Designed a JSON-driven form builder handling cascading dependent dropdowns (e.g. Province/City), file attachments, and schema validations with zero code refactors.',
      ],
    },
  },
  {
    role: {
      fa: 'طراح و معمار مستقل وب',
      en: 'Independent Web Architect & Consultant',
    },
    company: {
      fa: 'پروژه‌های سفارشی و مشتریان تجاری',
      en: 'Freelance & Client Commissions',
    },
    period: {
      fa: '۲۰۲۳ — تاکنون',
      en: '2023 — Present',
    },
    badge: 'LEAD-EXP-02',
    summary: {
      fa: 'طراحی رابط، پیاده‌سازی فرانت‌اند و استقرار وب‌اپلیکیشن‌ها برای مشتریان تجاری و استارتاپ‌ها.',
      en: 'End-to-end design, implementation, and deployment of high-performance web applications.',
    },
    details: {
      fa: [
        'طراحی رابط در فیگما و پیاده‌سازی با Next.js، TypeScript و Tailwind CSS.',
        'یکپارچه‌سازی با Supabase و PostgreSQL در سمت داده و مدیریت پایگاه‌داده.',
        'انتشار و تنظیمات بهینه روی Vercel، سرورهای مجازی (VPS) یا هاست‌های ابری متناسب با نیاز پروژه.',
        'پایش عملکرد و تست استرس برای اطمینان از زمان پاسخ کمتر از ۱۰۰ میلی‌ثانیه.',
      ],
      en: [
        'Figma UI/UX prototyping to pixel-perfect React, Next.js, and TypeScript code.',
        'Backend and database integration with Supabase, PostgreSQL, and REST APIs.',
        'Deployment and CI/CD pipeline automation across Vercel, cloud VPS, and specialized hosting.',
        'Performance profiling targeting sub-100ms response latencies and 95+ Lighthouse scores.',
      ],
    },
  },
];

export const SKILL_ITEMS: SkillItem[] = [
  // Core
  { name: 'React', level: 98, category: 'core', isCore: true },
  { name: 'Next.js', level: 94, category: 'core', isCore: true },
  { name: 'TypeScript', level: 92, category: 'core', isCore: true },
  { name: 'Three.js / WebGL', level: 88, category: '3d', isCore: true },
  { name: 'JavaScript (ES6+)', level: 96, category: 'core', isCore: true },
  // Styling
  { name: 'Tailwind CSS', level: 96, category: 'styling', isCore: true },
  { name: 'CSS3 / Sass', level: 92, category: 'styling' },
  { name: 'HTML5 Semantic', level: 98, category: 'styling' },
  { name: 'Bootstrap / MUI', level: 88, category: 'styling' },
  // Backend & Cloud
  { name: 'Supabase', level: 85, category: 'data' },
  { name: 'PostgreSQL', level: 82, category: 'data' },
  { name: 'Python', level: 78, category: 'data' },
  { name: 'Vercel Deployment', level: 92, category: 'data' },
  { name: 'Axios / REST APIs', level: 95, category: 'data' },
  { name: 'WebSocket (Real-time)', level: 88, category: 'data' },
  // Tools
  { name: 'Git & GitHub', level: 92, category: 'tools' },
  { name: 'Figma', level: 90, category: 'tools' },
  { name: 'Postman', level: 88, category: 'tools' },
];

export const EDUCATION_DATA = [
  {
    title: {
      fa: 'کارشناسی مهندسی کامپیوتر',
      en: 'BSc in Computer Engineering',
    },
    institution: {
      fa: 'دانشگاه آزاد اسلامی واحد تهران غرب',
      en: 'Islamic Azad University, West Tehran Branch',
    },
    period: {
      fa: 'اکتبر ۲۰۲۱ — فوریه ۲۰۲۵',
      en: 'October 2021 — February 2025',
    },
    achievement: {
      fa: 'فارغ‌التحصیلی در ۷ ترم با معدل عالی ۱۷٫۸۲ از ۲۰',
      en: 'Accelerated completion in 7 semesters with Honors GPA 17.82 / 20',
    },
    badge: 'DEGREE-01',
  },
  {
    title: {
      fa: 'دوره‌های تخصصی طراحی وب و فرانت‌اند',
      en: 'Advanced Web Architecture & Design Certifications',
    },
    institution: {
      fa: 'مجتمع فنی تهران (شعبهٔ نارمک)',
      en: 'Tehran Technical Complex (Narmak Branch)',
    },
    period: {
      fa: '۲۰۲۱ و ۲۰۲۲',
      en: '2021 & 2022',
    },
    achievement: {
      fa: 'دریافت گواهینامه معتبر طراحی رابط کاربری و توسعه وب',
      en: 'Certified Professional Web Frontend & UI Development',
    },
    badge: 'CERT-02',
  },
];

export const CONTACT_DETAILS = {
  name: {
    fa: 'سحر پاک',
    en: 'Sahar Pak',
  },
  phone: '+989108182616',
  email: 'saharpak3@gmail.com',
  github: 'https://github.com/Saharpak3',
  githubHandle: 'github.com/Saharpak3',
  location: {
    fa: 'تهران، ایران',
    en: 'Tehran, Iran',
  },
  cvFileName: 'Sahar-Pak-FA.pdf',
};
