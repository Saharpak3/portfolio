import React, { useState, useEffect } from 'react';
import { EvidenceNode, ProjectEvidence, Language } from '../types';
import { PushPin } from './PushPin';
import { PROJECTS_DATA, EXPERIENCES_DATA, SKILL_ITEMS, EDUCATION_DATA, CONTACT_DETAILS } from '../data/portfolioData';
import {
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Copy,
  Send,
  FileCheck,
  Award,
  Sparkles,
  ArrowRight,
  Eye,
  ShieldCheck,
} from 'lucide-react';

const base = process.env.NEXT_PUBLIC_PORTFOLIO_BASE || '';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
import { playPinClick, playStampSound } from '../utils/audio';

interface EvidenceNodeCardProps {
  node: EvidenceNode;
  isActive: boolean;
  lang: Language;
  onInspectProject: (project: ProjectEvidence) => void;
  onNavigateNext?: () => void;
}

export const EvidenceNodeCard: React.FC<EvidenceNodeCardProps> = ({
  node,
  isActive,
  lang,
  onInspectProject,
  onNavigateNext,
}) => {
  const isRTL = lang === 'fa';
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [tehranTime, setTehranTime] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>('all');

  // Tehran live clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Tehran',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTehranTime(timeStr);
      } catch {
        setTehranTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(CONTACT_DETAILS.phone);
    setCopiedPhone(true);
    playPinClick();
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_DETAILS.email);
    setCopiedEmail(true);
    playPinClick();
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.message) return;
    playStampSound();
    setFormSubmitted(true);
    const subject = encodeURIComponent(contactForm.name);
    const body = encodeURIComponent([contactForm.message, contactForm.email].filter(Boolean).join('\n\n'));
    window.location.href = `mailto:${CONTACT_DETAILS.email}?subject=${subject}&body=${body}`;
  };

  // Stamp class based on node stamp color
  const stampClasses =
    node.stampColor === 'red'
      ? 'stamp stamp-red'
      : node.stampColor === 'green'
      ? 'stamp stamp-green'
      : 'stamp stamp-amber';

  // Card specific rendering
  const renderCardContent = () => {
    switch (node.index) {
      // ----------------------------------------------------
      // NODE 0: MAIN CASE FILE & SUSPECT INTRO
      // ----------------------------------------------------
      case 0:
        return (
          <div className="space-y-4">
            <div className="bg-[#1f1914] text-[#fef3c7] p-4 rounded border-2 border-[#78350f] flex items-center justify-between">
              <div>
                <span className="font-typewriter text-xs text-amber-400 tracking-wider block">
                  {lang === 'fa' ? 'پروندهٔ تحقیقاتی #۲۰۲۶-SP' : 'CASE FILE #2026-SP'}
                </span>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-0.5">
                  {CONTACT_DETAILS.name[lang]}
                </h1>
                <p className="text-sm font-semibold text-amber-200/90 mt-1">
                  {node.subtitle[lang]}
                </p>
              </div>
              <div className="text-right hidden sm:block">
                <span className="font-typewriter text-xs text-stone-400 block">
                  {lang === 'fa' ? 'موقعیت فعلی:' : 'CURRENT LOCATION:'}
                </span>
                <span className="font-typewriter text-sm text-emerald-400 font-bold flex items-center gap-1 justify-end">
                  <MapPin className="w-3.5 h-3.5" />
                  {CONTACT_DETAILS.location[lang]}
                </span>
              </div>
            </div>

            {/* Mission Statement & Brief */}
            <div className="bg-amber-100/70 border-l-4 border-amber-800 p-4 rounded text-stone-900 leading-relaxed font-medium text-sm sm:text-base">
              <p className="font-bold text-base mb-1 text-stone-900">
                {lang === 'fa'
                  ? '«طراحی و پیاده‌سازی وب‌سایت‌های اختصاصی، وب‌اپلیکیشن‌ها و تجربه‌های سه‌بعدی تعاملی»'
                  : '"Design and engineering of bespoke web platforms, applications, and interactive 3D experiences."'}
              </p>
              <p className="text-xs sm:text-sm text-stone-700 mt-2">
                {lang === 'fa'
                  ? 'این وب‌سایت یک پروندهٔ تعاملی سه‌بعدی به سبک تختهٔ کارآگاهی است. با اسکرول کردن ماوس یا لمس صفحه، خط قرمز تحقیقات را به سمت بالا، پایین، چپ و راست دنبال کنید تا شواهد و نمونه‌کارها را کشف نمایید.'
                  : 'Explore the interactive evidence board. Scroll on desktop or use the next and previous controls on mobile to see each case file.'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  playPinClick();
                  if (onNavigateNext) onNavigateNext();
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-md bg-red-800 hover:bg-red-700 text-amber-100 font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{lang === 'fa' ? 'شروع بررسی شواهد (دنبال کردن مسیر)' : 'Follow Evidence Path'}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </button>

              <a
                href={`${base}/Sahar-Pak-${lang.toUpperCase()}.pdf`}
                download
                onClick={() => playStampSound()}
                className="flex items-center gap-2 px-4 py-3 rounded-md bg-stone-300 hover:bg-stone-400 text-stone-900 font-bold text-sm transition-colors border border-stone-400"
              >
                <FileCheck className="w-4 h-4 text-stone-700" />
                <span>{lang === 'fa' ? 'دانلود رزومهٔ رسمی (PDF)' : 'Download Official CV'}</span>
              </a>
            </div>

            {/* Quick Contact Barcode snippet */}
            <div className="pt-2 border-t border-dashed border-stone-400 flex items-center justify-between text-xs text-stone-600 font-typewriter">
              <span>TEL: +98 910 818 2616</span>
              <span>EMAIL: saharpak3@gmail.com</span>
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 1: SUSPECT PROFILE & ENGINEERING MINDSET
      // ----------------------------------------------------
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Polaroid Photo */}
              <div className="md:col-span-5 bg-white p-3 pb-5 rounded shadow-polaroid border border-stone-300 transform -rotate-2 hover:rotate-0 transition-transform">
                <div className="board-portrait aspect-square rounded overflow-hidden relative border border-stone-300">
                  <img
                    src={base+"/detective/images/sahar-portrait-sunglasses.jpg"}
                    alt={lang === 'fa' ? 'سحر پاک' : 'Sahar Pak'}
                    className="w-full h-full object-cover"
                  />
                  <div className="portrait-caption absolute bottom-2 left-2 bg-black/80 text-amber-300 text-[10px] font-typewriter px-2 py-0.5 rounded">
                    EVIDENCE #01-A
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <span className="font-typewriter text-xs font-bold text-stone-800 uppercase tracking-widest block">
                    {lang === 'fa' ? 'مظنون: سحر پاک' : 'SUSPECT: SAHAR PAK'}
                  </span>
                  <span className="text-[11px] text-stone-500 font-typewriter">
                    {lang === 'fa' ? 'مهندس فرانت‌اند و وب سه‌بعدی' : 'Frontend & 3D Web Engineer'}
                  </span>
                </div>
              </div>

              {/* Bio & Philosophy */}
              <div className="md:col-span-7 space-y-3 text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
                <p>
                  {lang === 'fa'
                    ? 'توسعه‌دهندهٔ فرانت‌اند و رابط‌های تعاملی با تمرکز بر React، معماری کامپوننت و پیاده‌سازی دقیق تجربه‌های کاربری؛ همراه با تجربهٔ کار در پروژه‌های فول‌استک با Next.js و TypeScript در فرانت‌اند و Python در سمت سرور.'
                    : 'Frontend developer and interactive interface specialist focused on React, scalable component architecture, and high-precision UX; backed by full-stack engineering with Next.js & TypeScript in the client and Python server-side.'}
                </p>

                <div className="p-3 bg-[#fdf2d0] border border-amber-300 rounded text-amber-950 text-xs">
                  <span className="font-bold block mb-1 font-typewriter">
                    {lang === 'fa' ? 'الهام از بازی‌های سه‌بعدی:' : '3D GAME ENGINE INSPIRATION:'}
                  </span>
                  {lang === 'fa'
                    ? 'این پورتفولیو با الهام از حرکت دوربین در بازی‌های سه‌بعدی و حرکت بر روی تخته کارآگاهی ساخته شده.'
                    : 'Engineered with inspiration from 3D camera controllers and crime investigation corkboards; smooth scroll transitions translate across spatial axes while maintaining micro-parallax.'}
                </div>
              </div>
            </div>

            {/* 3 Investigation Sticky Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-yellow-100 rounded shadow border-t-4 border-yellow-500 transform rotate-1 hover:rotate-0 transition-transform">
                <h4 className="font-typewriter text-xs font-bold text-stone-900 mb-1">
                  {lang === 'fa' ? 'توسعه با هوش مصنوعی' : 'AI-AUGMENTED FLOW'}
                </h4>
                <p className="text-[11px] text-stone-700">
                  {lang === 'fa'
                    ? 'بهره‌گیری از ابزارهای AI برای ارزیابی طرح‌های رابط، مقایسهٔ رویکردها و عیب‌یابی سریع.'
                    : 'Leveraging AI tools for architectural evaluation, interface stress testing, and rapid root-cause diagnosis.'}
                </p>
              </div>

              <div className="p-3 bg-emerald-100 rounded shadow border-t-4 border-emerald-600 transform -rotate-1 hover:rotate-0 transition-transform">
                <h4 className="font-typewriter text-xs font-bold text-stone-900 mb-1">
                  {lang === 'fa' ? 'کنترل کیفیت و پایش' : 'PRE-FLIGHT AUDIT'}
                </h4>
                <p className="text-[11px] text-stone-700">
                  {lang === 'fa'
                    ? 'راستی‌آزمایی دقیق کد نسبت به قرارداد API، پایش اعتبارسنجی فرم‌ها و پایداری ورودی در قطعی شبکه.'
                    : 'Strict contract verification against APIs, field-level error guards, and network disruption resilience.'}
                </p>
              </div>

              <div className="p-3 bg-cyan-100 rounded shadow border-t-4 border-cyan-600 transform rotate-1 hover:rotate-0 transition-transform">
                <h4 className="font-typewriter text-xs font-bold text-stone-900 mb-1">
                  {lang === 'fa' ? 'افق‌های آینده' : 'FUTURE FRONTIER'}
                </h4>
                <p className="text-[11px] text-stone-700">
                  {lang === 'fa'
                    ? 'طراحی رابط‌های تعاملی، کاربرد هوش مصنوعی در مهندسی نرم‌افزار و طراحی تعامل انسان و ربات.'
                    : 'Interactive 3D UI, generative AI software engineering, and long-term Human-Robot Interaction.'}
                </p>
              </div>
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 2: WEAPONS OF CHOICE & SKILLS ARSENAL
      // ----------------------------------------------------
      case 2:
        const filteredSkills =
          activeSkillCategory === 'all'
            ? SKILL_ITEMS
            : SKILL_ITEMS.filter((s) => s.category === activeSkillCategory);

        return (
          <div className="space-y-4">
            <div className="skill-inventory items-center justify-between border-b border-stone-300 pb-2">
              <span className="text-xs font-typewriter text-stone-600 font-bold uppercase">
                {lang === 'fa' ? 'فهرست سلاح‌های برنامه‌نویسی و کالیبر فنی:' : 'BALLISTICS & TECH INVENTORY:'}
              </span>

              {/* Category Filter Tabs */}
              <div className="skill-tabs text-xs font-typewriter">
                {['all', 'core', 'styling', 'data', 'tools'].map((cat) => (
                  <button
                    key={cat}
                    aria-pressed={activeSkillCategory === cat}
                    onClick={() => {
                      playPinClick();
                      setActiveSkillCategory(cat);
                    }}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase transition-colors cursor-pointer ${
                      activeSkillCategory === cat
                        ? 'bg-stone-900 text-amber-200'
                        : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of skill weapons */}
            <div className="board-scroll grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 h-[290px] content-start overflow-y-auto pe-1">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-2.5 bg-stone-100/90 rounded border border-stone-300 shadow-sm flex flex-col justify-between hover:border-amber-700 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-xs sm:text-sm text-stone-900 flex items-center gap-1.5">
                      {skill.isCore && <Sparkles className="w-3.5 h-3.5 text-amber-600" />}
                      {skill.name}
                    </span>
                    <span className="font-typewriter text-xs font-bold text-red-800">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Level gauge */}
                  <div className="w-full bg-stone-300 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-700 to-red-700 h-full rounded-full transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Detective Seal of Approval */}
            <div className="p-2.5 bg-emerald-50 border border-emerald-300 rounded text-xs text-emerald-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                {lang === 'fa'
                  ? 'تمامی مهارت‌ها در پروژه‌های سطح بالا سازمانی و عملیاتی راستی‌آزمایی شده‌اند.'
                  : 'All skills battle-tested in high-concurrency enterprise and production environments.'}
              </span>
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 3: CRIME SCENE 1 - VELARYN 3D FLIGHT CONTROL
      // ----------------------------------------------------
      case 3:
        const velaryn = PROJECTS_DATA[0];
        return (
          <div className="space-y-4">
            <div className="relative rounded overflow-hidden border-2 border-stone-800 aspect-video shadow-md bg-stone-900 group">
              <img
                src={velaryn.image}
                alt="Velaryn Flight Center"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-red-900/90 text-amber-200 text-xs px-2.5 py-1 rounded font-typewriter font-bold shadow">
                EXHIBIT-A // THREE.JS + NEXT.JS
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
              {velaryn.description[lang]}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {velaryn.tags.map((t) => (
                <span key={t} className="text-[11px] font-typewriter bg-[#e5d8c3] text-stone-900 px-2.5 py-0.5 rounded border border-stone-400">
                  #{t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={velaryn.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded bg-red-800 hover:bg-red-700 text-amber-100 text-xs sm:text-sm font-bold shadow transition-all cursor-pointer"
              >
                <span>{lang === 'fa' ? 'اجرای شبیه‌سازی زنده' : 'Launch 3D Flight Sim'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => {
                  playStampSound();
                  onInspectProject(velaryn);
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded bg-stone-300 hover:bg-stone-400 text-stone-900 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-stone-700" />
                <span>{lang === 'fa' ? 'بررسی شواهد و جزئیات' : 'Inspect Evidence'}</span>
              </button>
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 4: CRIME SCENE 2 - FACTNEGAR & NIKARA (ENTERPRISE)
      // ----------------------------------------------------
      case 4:
        const factnegar = PROJECTS_DATA[1];
        const nikara = PROJECTS_DATA[2];

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* FactNegar Card */}
              <button
                type="button"
                className="p-3.5 bg-stone-100 rounded border-2 border-stone-400 shadow hover:border-red-700 transition-colors cursor-pointer text-start flex flex-col justify-between"
                onClick={() => {
                  playStampSound();
                  onInspectProject(factnegar);
                }}
              >
                <span className="block">
                  <span className="flex items-center justify-between mb-2">
                    <span className="font-typewriter text-[11px] bg-red-800 text-white px-2 py-0.5 rounded font-bold">
                      EXHIBIT-B
                    </span>
                    <span className="text-[11px] font-typewriter text-red-700 font-bold">
                      {lang === 'fa' ? 'سامانه راستی‌آزمایی' : 'FACT-CHECKING'}
                    </span>
                  </span>
                  <span className="block font-extrabold text-base text-stone-900 mb-1">
                    {factnegar.title[lang]}
                  </span>
                  <span className="text-xs text-stone-700 line-clamp-3 leading-relaxed">
                    {factnegar.description[lang]}
                  </span>
                </span>
                <span className="mt-3 pt-2 border-t border-stone-300 flex items-center justify-between text-xs text-red-800 font-bold">
                  <span>{lang === 'fa' ? 'باز کردن پوشه پرونده' : 'Open Evidence Folder'}</span>
                  <Eye className="w-4 h-4" />
                </span>
              </button>

              {/* NikAra Card */}
              <button
                type="button"
                className="p-3.5 bg-stone-100 rounded border-2 border-stone-400 shadow hover:border-red-700 transition-colors cursor-pointer text-start flex flex-col justify-between"
                onClick={() => {
                  playStampSound();
                  onInspectProject(nikara);
                }}
              >
                <span className="block">
                  <span className="flex items-center justify-between mb-2">
                    <span className="font-typewriter text-[11px] bg-red-800 text-white px-2 py-0.5 rounded font-bold">
                      EXHIBIT-C
                    </span>
                    <span className="text-[11px] font-typewriter text-red-700 font-bold">
                      {lang === 'fa' ? 'سامانه انتخابات' : 'ELECTORAL SUITE'}
                    </span>
                  </span>
                  <span className="block font-extrabold text-base text-stone-900 mb-1">
                    {nikara.title[lang]}
                  </span>
                  <span className="text-xs text-stone-700 line-clamp-3 leading-relaxed">
                    {nikara.description[lang]}
                  </span>
                </span>
                <span className="mt-3 pt-2 border-t border-stone-300 flex items-center justify-between text-xs text-red-800 font-bold">
                  <span>{lang === 'fa' ? 'باز کردن پوشه پرونده' : 'Open Evidence Folder'}</span>
                  <Eye className="w-4 h-4" />
                </span>
              </button>
            </div>

            <div className="p-2.5 bg-amber-50 border border-amber-300 rounded text-xs text-amber-900">
              {lang === 'fa'
                ? 'هر دو سامانه از محصولات سازمانی با سطح دسترسی چندلایه و کدهای بهینه‌سازی‌شده برای پایداری ۱۰۰٪ هستند.'
                : 'Both enterprise-tier platforms feature strict role-based access control and high-resilience architecture.'}
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 5: CRIME SCENE 3 - CLIENT PROJECTS (MIAD, PIGCHEM, SORAYA)
      // ----------------------------------------------------
      case 5:
        const clientProjects = PROJECTS_DATA.slice(3); // miadmolaie, soraya, pigchem

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {clientProjects.map((p) => (
                <div
                  key={p.id}
                  className="p-3 bg-white rounded border-2 border-stone-300 shadow hover:border-amber-700 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="font-typewriter text-[10px] text-stone-500 font-bold block mb-1">
                      {p.caseBadge}
                    </span>
                    <h3 className="font-bold text-sm text-stone-900 mb-1 leading-snug">
                      {p.title[lang]}
                    </h3>
                    <p className="text-[11px] text-stone-600 line-clamp-2 leading-relaxed">
                      {p.description[lang]}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-stone-200 flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        playStampSound();
                        onInspectProject(p);
                      }}
                      className="text-amber-900 hover:text-red-700 font-bold cursor-pointer"
                    >
                      {lang === 'fa' ? 'جزئیات' : 'Details'}
                    </button>

                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-700 hover:text-red-800 flex items-center gap-1 font-bold"
                      >
                        <span>{lang === 'fa' ? 'لینک' : 'Live'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center font-typewriter text-xs text-stone-600 pt-1">
              {lang === 'fa'
                ? 'طراحی از فیگما تا پیاده‌سازی کامل، استقرار در Vercel و سرورهای ابری'
                : 'Figma Prototyping to Full Production Deployments on Vercel & Cloud VPS'}
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 6: EXPERIENCE & CAREER INVESTIGATION
      // ----------------------------------------------------
      case 6:
        return (
          <div className="space-y-4">
            {EXPERIENCES_DATA.map((exp, i) => (
              <div
                key={i}
                className="p-3.5 bg-stone-100 rounded border border-stone-300 shadow-sm space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-stone-300 pb-2">
                  <div>
                    <h3 className="font-extrabold text-stone-900 text-sm sm:text-base">
                      {exp.role[lang]} — <span className="text-red-800">{exp.company[lang]}</span>
                    </h3>
                    <p className="text-xs text-stone-600 font-medium">{exp.summary[lang]}</p>
                  </div>
                  <span className="font-typewriter text-xs bg-stone-200 text-stone-800 px-2.5 py-1 rounded font-bold shrink-0 self-start sm:self-auto">
                    {exp.period[lang]}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-stone-700 leading-relaxed ps-4 list-disc">
                  {exp.details[lang].map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      // ----------------------------------------------------
      // NODE 7: ACADEMIC CREDENTIALS & CERTIFICATES
      // ----------------------------------------------------
      case 7:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EDUCATION_DATA.map((edu, i) => (
                <div
                  key={i}
                  className="p-4 bg-amber-50/80 rounded border-2 border-amber-800/40 shadow space-y-2 relative overflow-hidden"
                >
                  <div className="flex items-center gap-2 text-amber-800 font-bold text-xs font-typewriter">
                    <Award className="w-4 h-4 text-amber-700" />
                    <span>{edu.badge}</span>
                  </div>

                  <h3 className="font-extrabold text-stone-900 text-base">
                    {edu.title[lang]}
                  </h3>
                  <p className="text-xs font-bold text-stone-700">{edu.institution[lang]}</p>
                  <p className="text-xs text-stone-600">{edu.period[lang]}</p>

                  <div className="p-2 bg-emerald-100/70 border border-emerald-400 rounded text-xs font-bold text-emerald-900 mt-2 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{edu.achievement[lang]}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Languages Dossier */}
            <div className="p-3 bg-stone-100 rounded border border-stone-300 flex items-center justify-between text-xs sm:text-sm">
              <span className="font-typewriter font-bold text-stone-700">
                {lang === 'fa' ? 'صلاحیت‌های زبانی:' : 'LANGUAGE PROFICIENCY:'}
              </span>
              <div className="flex items-center gap-4 font-bold text-stone-900">
                <span>{lang === 'fa' ? 'فارسی (زبان مادری)' : 'Persian (Native)'}</span>
                <span>•</span>
                <span>{lang === 'fa' ? 'انگلیسی (تسلط حرفه‌ای)' : 'English (Professional)'}</span>
              </div>
            </div>
          </div>
        );

      // ----------------------------------------------------
      // NODE 8: DISPATCH TERMINAL & CONTACT DESK (CASE CLOSED)
      // ----------------------------------------------------
      case 8:
        return (
          <div className="space-y-4">
            {/* Live Clock & Direct Channels */}
            <div className="contact-grid">
              {/* Phone */}
              <button
                onClick={handleCopyPhone}
                className="p-3 bg-stone-100 hover:bg-stone-200 rounded border border-stone-300 text-left cursor-pointer transition-colors"
                title="Click to copy phone number"
              >
                <div className="flex items-center justify-between text-stone-600 text-xs mb-1">
                  <span className="flex items-center gap-1 font-typewriter">
                    <Phone className="w-3.5 h-3.5 text-red-700" />
                    {lang === 'fa' ? 'تلفن تماس' : 'TELEGRAPH LINE'}
                  </span>
                  <Copy className="w-3 h-3" />
                </div>
                <div className="font-typewriter font-bold text-xs sm:text-sm text-stone-900" dir="ltr">
                  {CONTACT_DETAILS.phone}
                </div>
                {copiedPhone && (
                  <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                    {lang === 'fa' ? '✓ کپی شد' : '✓ Copied'}
                  </span>
                )}
              </button>

              {/* Email */}
              <button
                onClick={handleCopyEmail}
                className="p-3 bg-stone-100 hover:bg-stone-200 rounded border border-stone-300 text-left cursor-pointer transition-colors"
                title="Click to copy email"
              >
                <div className="flex items-center justify-between text-stone-600 text-xs mb-1">
                  <span className="flex items-center gap-1 font-typewriter">
                    <Mail className="w-3.5 h-3.5 text-red-700" />
                    {lang === 'fa' ? 'ایمیل مستقیم' : 'SECURE EMAIL'}
                  </span>
                  <Copy className="w-3 h-3" />
                </div>
                <div className="font-typewriter font-bold text-xs text-stone-900" dir="ltr">
                  {CONTACT_DETAILS.email}
                </div>
                {copiedEmail && (
                  <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                    {lang === 'fa' ? '✓ کپی شد' : '✓ Copied'}
                  </span>
                )}
              </button>

              {/* GitHub & Tehran Clock */}
              <div className="p-3 bg-stone-100 rounded border border-stone-300 flex flex-col justify-between">
                <a
                  href={CONTACT_DETAILS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 min-h-10 text-stone-900 hover:text-red-700 font-typewriter font-bold text-xs"
                >
                  <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                  <span className="min-w-0" dir="ltr">github.com/<wbr />Saharpak3</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>

                <div className="mt-2 pt-1 border-t border-stone-200 flex items-center justify-between text-[11px] font-typewriter text-stone-600">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-800" />
                    TEHRAN (IRST):
                  </span>
                  <span className="font-bold text-stone-900">{tehranTime}</span>
                </div>
              </div>
            </div>

            {/* Quick Dispatch / Message Form */}
            <form onSubmit={handleContactSubmit} className="p-3.5 bg-amber-100/60 rounded border border-amber-300 space-y-2.5">
              <span className="font-typewriter text-xs font-bold text-stone-800 uppercase block">
                {lang === 'fa' ? 'ارسال پیام رمزگذاری‌شده به کارآگاه:' : 'DISPATCH CLASSIFIED TELEGRAM:'}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder={lang === 'fa' ? 'نام یا سازمان شما' : 'Your Name or Agency'}
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs bg-white rounded border border-stone-300 focus:outline-none focus:border-red-700 font-medium"
                  required
                />
                <input
                  type="email"
                  placeholder={lang === 'fa' ? 'آدرس ایمیل شما' : 'Your Return Email'}
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs bg-white rounded border border-stone-300 focus:outline-none focus:border-red-700 font-medium"
                  required
                />
              </div>

              <textarea
                placeholder={lang === 'fa' ? 'شرح پرونده، پروژه یا پیشنهاد همکاری...' : 'Describe your project, case details, or proposal...'}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                rows={2}
                className="w-full px-3 py-1.5 text-xs bg-white rounded border border-stone-300 focus:outline-none focus:border-red-700 font-medium resize-none"
                required
              />

              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-200 text-xs font-bold font-typewriter rounded shadow cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'fa' ? 'مخابره پیام' : 'TRANSMIT DISPATCH'}</span>
                </button>

                {formSubmitted && (
                  <span role="status" className="text-xs font-bold text-emerald-800 font-typewriter">
                    {lang === 'fa' ? 'پیش‌نویس را از برنامهٔ ایمیل خود ارسال کنید.' : '✓ Dispatch received! Reviewing coordinates.'}
                  </span>
                )}
              </div>
            </form>
            <div className="text-xs text-stone-700">
              <a className="underline" href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500058">Spy Glass / Kevin MacLeod</a>
              {' / '}
              <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      id={`evidence-node-${node.id}`}
      className={`evidence-sheet relative w-[360px] sm:w-[500px] md:w-[580px] bg-aged-paper rounded-lg p-5 sm:p-7 shadow-paper border-2 border-[#5c4028] transition-all duration-500 ${
        isActive ? 'ring-4 ring-red-600/70' : 'opacity-95 hover:opacity-100'
      }`}
      style={{
        transform: `rotate(${node.rotation || 0}deg)`,
      }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* 3D Pushpin on top */}
      <PushPin type={node.pinnedBy} />

      {/* Header bar with Clue code & Classified Stamp */}
      <div className="evidence-heading items-center justify-between border-b-2 border-stone-400/40 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="font-typewriter text-xs font-bold bg-[#3e2c1e] text-amber-200 px-2.5 py-0.5 rounded shadow-sm">
            {node.clueCode}
          </span>
          <span className="font-typewriter text-xs text-stone-600 font-bold uppercase tracking-wider">
            {node.title[lang]}
          </span>
        </div>

        {/* Ink Stamp */}
        <div className={`px-2.5 py-0.5 text-[11px] font-bold transform -rotate-3 ${stampClasses}`}>
          {node.stampText[lang]}
        </div>
      </div>

      {/* Card Content */}
      {renderCardContent()}
    </div>
  );
};
