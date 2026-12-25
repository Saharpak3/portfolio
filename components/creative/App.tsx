import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Check, Copy, Download, MapPin, Plus } from 'lucide-react'
import Header from './Header'
import Projects from './Projects'
// import MonogramScene from './MonogramScene'
import { asset, contact, portfolio, type Language, type Portfolio } from './portfolio'

type SectionProps = { content: Portfolio }

function Hero({ content }: SectionProps) {
  const { t, name, role, cv } = content
  const { scrollY } = useScroll()
  const copyY = useTransform(scrollY, [0, 560], [0, -34])
  const copyScale = useTransform(scrollY, [0, 560], [1, 0.96])
  const copyOpacity = useTransform(scrollY, [0, 480], [1, 0.55])
  const bgY = useTransform(scrollY, [0, 600], [0, 38])
  const bgScale = useTransform(scrollY, [0, 600], [1, 1.05])
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.24])

  return (
    <section className="hero" aria-labelledby="name">
      <motion.div className="landscape-wrap" style={{ y: bgY, scale: bgScale }} aria-hidden="true">
        <img
          className="landscape"
          src={asset("alpine.webp")}
          fetchPriority="high"
          alt=""
          width="2130"
          height="926"
        />
      </motion.div>
      <motion.div
        className="wrap hero-inner relative flex items-center"
        style={{ y: copyY, scale: copyScale, opacity: copyOpacity }}
      >
        <motion.div
          className="hero-copy"
          initial={{ y: 12, opacity: 0.75 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.2, 0.75, 0.25, 1] }}
        >
          <div className="availability flex items-center">
            <span aria-hidden="true" />
            {t('Available for work', 'آماده همکاری')}
          </div>
          <h1 id="name">
            {name}
            <span className="dot" />
          </h1>
          <p className="hero-role">{role}</p>
          <p className="hero-intro">
            {t(
              'Custom websites, web applications, and interactive 3D experiences.',
              'طراحی و پیاده‌سازی وب‌سایت‌های اختصاصی، نرم‌افزارهای تحت وب و تجربه‌های تعاملی سه‌بعدی.',
            )}
          </p>
          <div className="hero-actions flex items-center">
            <a className="pill action-red" href="#projects">
              {t('View projects', 'مشاهده پروژه‌ها')} <ArrowDownRight className="flip" size={20} />
            </a>
            <a className="pill action-outline" href={cv} download>
              {t('Download CV', 'دانلود رزومه')} <Download size={18} strokeWidth={1.9} />
            </a>
          </div>
        </motion.div>
        {/* <MonogramScene t={t} /> */}
        <div className="monogram-stage is-spacer" aria-hidden="true" />
      </motion.div>
      <motion.div className="hero-scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
    </section>
  )
}

function Experience({ content }: SectionProps) {
  const { t, work, cv } = content
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="wrap experience-inner">
        <div className="experience-heading">
          <h2 className="section-title" id="experience-title">
            {t('Experience', 'سوابق کاری')}
            <span className="dot" />
          </h2>
          <a href={cv} download className="link-action">
            {t('Download CV', 'دانلود رزومه')}
            <Download size={17} />
          </a>
        </div>
        <div>
          {work.map((job) => (
            <details className="job" key={job.employer}>
              <summary>
                <span className="job-heading">
                  <span className="job-employer">{job.employer}</span>
                  <span className="job-dates">{job.dates}</span>
                  <span className="job-toggle">
                    <Plus size={19} />
                  </span>
                </span>
                <span className="job-role">{job.role}</span>
                <span className="job-summary">{job.summary}</span>
              </summary>
              <p>{job.details}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function About({ content }: SectionProps) {
  const { t, name } = content
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="wrap about-inner">
        <div className="portrait">
          <img src={(process.env.NEXT_PUBLIC_PORTFOLIO_BASE || "") + "/detective/images/sahar-portrait-sunglasses.jpg"} width="640" height="640" loading="lazy" alt={name} />
        </div>
        <div className="about-copy">
          <h2 className="section-title" id="about-title">
            {t('About me', 'درباره من')}
            <span className="dot" />
          </h2>
          <p className="about-intro">
            {t(
              "Frontend developer specializing in React, component architecture, and interactive interfaces. My full-stack project experience includes Next.js and TypeScript on the frontend and Python on the server.",
              'توسعه‌دهندهٔ فرانت‌اند و رابط‌های تعاملی با تمرکز بر React، معماری کامپوننت و پیاده‌سازی دقیق تجربه‌های کاربری، همراه با تجربهٔ کار در پروژه‌های فول‌استک با Next.js و TypeScript در فرانت‌اند و Python در سمت سرور.',
            )}
          </p>
          <dl>
            <div>
              <dt>{t('Skills & tools', 'مهارت‌ها و ابزارها')}</dt>
              <dd dir="ltr">
                React, Next.js, TypeScript, Three.js, JavaScript, HTML, CSS, Tailwind CSS, Python, Supabase,
                PostgreSQL, Bootstrap, Sass, MUI, Axios, Git, Figma, Postman, Vercel
              </dd>
            </div>
            <div>
              <dt>{t('Engineering practice', 'نحوهٔ کار و کیفیت مهندسی')}</dt>
              <dd>{t(
                'I use AI tools to evaluate interface designs, compare approaches, and debug. Before release, I verify API contracts, form validation, field-level errors, and input retention after network failures.',
                'بهره‌گیری از ابزارهای هوش مصنوعی برای ارزیابی طرح‌های رابط، مقایسهٔ رویکردهای پیاده‌سازی و عیب‌یابی. راستی‌آزمایی کد نسبت به قرارداد API و پایش اعتبارسنجی فرم، خطای سطح فیلد و پایداری ورودی پیش از انتشار.',
              )}</dd>
            </div>
            <div>
              <dt>{t('Education', 'تحصیلات')}</dt>
              <dd>
                {t(
                  'BSc in Computer Engineering, Islamic Azad University, West Tehran. Graduated in 2025 with a GPA of 17.82/20.',
                  'کارشناسی مهندسی کامپیوتر، دانشگاه آزاد اسلامی واحد تهران غرب. فارغ‌التحصیل سال ۱۴۰۳ با معدل ۱۷٫۸۲ از ۲۰.',
                )}
              </dd>
            </div>
            <div>
              <dt>{t('Languages', 'زبان‌ها')}</dt>
              <dd>
                {t(
                  'Persian (native), English (professional proficiency)',
                  'فارسی (زبان مادری)، انگلیسی (مسلط در محیط کار)',
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

function Contact({ content }: SectionProps) {
  const { t, location, name } = content
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'select'>('idle')
  const address = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (copyState !== 'idle') {
      const timer = setTimeout(() => setCopyState('idle'), 2200)
      return () => clearTimeout(timer)
    }
  }, [copyState])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopyState('copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address.current!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
      setCopyState(document.execCommand('copy') ? 'copied' : 'select')
    }
  }

  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2 className="section-title" id="contact-title">
              {t("Let's talk", 'در تماس باشیم')}
              <span className="dot" />
            </h2>
            <div className="contact-email flex items-center gap-4">
              <a ref={address} href={`mailto:${contact.email}`} dir="ltr">
                {contact.email}
              </a>
              <button
                type="button"
                className="round-button copy-button"
                aria-label={t('Copy email address', 'کپی آدرس ایمیل')}
                onClick={copyEmail}
              >
                {copyState === 'copied' ? <Check size={18} /> : <Copy size={17} />}
                <span role="status">
                  {copyState === 'copied' && t('Copied', 'کپی شد')}
                  {copyState === 'select' && t('Email selected', 'ایمیل انتخاب شد')}
                </span>
              </button>
            </div>
          </div>
          <div className="contact-links flex flex-col items-start gap-4">
            <span className="flex items-center gap-2">
              <MapPin size={18} />
              {location}
            </span>
            <a className="link-action" href={`https://t.me/${contact.telegram.replace(/[@ ]/g, '')}`}>
              <span dir="ltr">{contact.telegram}</span>
              <ArrowUpRight size={18} />
            </a>
            <a className="link-action" href={contact.github} target="_blank" rel="noreferrer">
              GitHub
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="contact-bottom flex items-center justify-between">
          <span>
            &copy; {new Date().getFullYear()} {name}
          </span>
          <a href="#home" className="link-action">
            {t('Back to top', 'بازگشت به بالا')}
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en')
  useLayoutEffect(() => {
    if (new URLSearchParams(location.search).get('lang') === 'fa') setLanguage('fa')
  }, [])
  const content = useMemo(() => portfolio(language), [language])

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    document.title = content.t(
      'Sahar Pak | Frontend Developer & 3D Web',
      'سحر پاک | توسعه‌دهنده فرانت‌اند و وب سه‌بعدی',
    )
  }, [content, language])

  // A direct section link can arrive before React has inserted its target.
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  function changeLanguage(locale: Language) {
    const url = new URL(window.location.href)
    if (locale === 'fa') url.searchParams.set('lang', 'fa')
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
    setLanguage(locale)
  }

  return (
    <div className="creative-site" lang={language} dir={language === 'fa' ? 'rtl' : 'ltr'}>
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#projects">
        {content.t('Skip to projects', 'رفتن به پروژه‌ها')}
      </a>
      <Header content={content} changeLanguage={changeLanguage} />
      <main>
        <div id="home" className="home-anchor" aria-hidden="true" />
        <Hero content={content} />
        <Projects content={content} />
        <Experience content={content} />
        <About content={content} />
      </main>
      <Contact content={content} />
    </MotionConfig>
    </div>
  )
}
