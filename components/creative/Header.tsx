import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Download, Globe, Menu, X } from 'lucide-react'
import { asset } from './portfolio'
import type { Language, Portfolio } from './portfolio'

type Panel = 'language' | 'menu' | null
type HeaderProps = {
  content: Portfolio
  changeLanguage: (language: Language) => void
}

export default function Header({ content, changeLanguage }: HeaderProps) {
  const { name, navigation, t, language } = content
  const [current, setCurrent] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [panel, setPanel] = useState<Panel>(null)
  const header = useRef<HTMLElement>(null)
  const languageButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = [
      ...navigation.map(({ id }) => document.getElementById(id)!),
      document.getElementById('contact')!,
    ]
    function updateSection() {
      setScrolled(window.scrollY > 32)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const active = sections.filter(
        (section) => section.getBoundingClientRect().top < Math.min(180, window.innerHeight * 0.27),
      )
      setCurrent(atEnd ? 'contact' : active[active.length - 1]?.id || 'home')
    }
    const resize = new ResizeObserver(updateSection)
    resize.observe(document.body)
    window.addEventListener('scroll', updateSection, { passive: true })
    updateSection()
    return () => {
      window.removeEventListener('scroll', updateSection)
      resize.disconnect()
    }
  }, [navigation])

  useEffect(() => {
    if (!panel) return
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setPanel(null)
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      const trigger = panel === 'menu' ? menuButton : languageButton
      setPanel(null)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [panel])

  const close = () => setPanel(null)
  const toggle = (value: Panel) => setPanel(value === panel ? null : value)

  return (
    <header
      ref={header}
      data-section={current}
      className={`site-header ${scrolled || panel === 'menu' ? 'is-scrolled' : ''}`}
    >
      <AnimatePresence>
        {panel === 'menu' && (
          <motion.div
            className="menu-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
            onClick={close}
          />
        )}
      </AnimatePresence>
      <div className="wrap header-inner relative flex items-center justify-between">
        <a className="brand" href="#home" onClick={close} aria-label={`${name} / ${navigation[0].label}`}>
          <img src={asset("sp.svg")} width="76" height="44" alt="SP" />
        </a>
        <nav className="desktop-nav" aria-label={t('Main navigation', 'ناوبری اصلی')}>
          {navigation.map(({ id, label }) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={id === current ? 'location' : undefined}
              onClick={close}
            >
              {id === current && (
                <motion.span
                  layoutId="active-page"
                  className="nav-active"
                  transition={{ type: 'spring', stiffness: 410, damping: 36 }}
                />
              )}
              <span className="relative">{label}</span>
            </a>
          ))}
        </nav>
        <div className="header-tools flex items-center">
          <div className="language-picker relative">
            <button
              className="language-trigger inline-flex items-center"
              type="button"
              ref={languageButton}
              aria-label={t('EN: Choose language', 'FA: انتخاب زبان')}
              aria-expanded={panel === 'language'}
              aria-controls="languages"
              onClick={() => toggle('language')}
              dir="ltr"
            >
              <Globe size={18} strokeWidth={1.75} />
              <span>{language.toUpperCase()}</span>
              <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {panel === 'language' && (
                <motion.div
                  className="language-options"
                  id="languages"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.14 }}
                >
                  {(['en', 'fa'] as const).map((locale) => (
                    <button
                      key={locale}
                      type="button"
                      lang={locale}
                      aria-pressed={language === locale}
                      onClick={() => {
                        changeLanguage(locale)
                        close()
                        languageButton.current?.focus()
                      }}
                    >
                      {locale === 'en' ? 'English' : 'فارسی'}
                      {locale === language && <Check size={15} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a className="pill action-dark header-contact" href="#contact" onClick={close}>
            {t("Let's talk", 'تماس با من')}
            <ArrowUpRight size={19} strokeWidth={2} />
          </a>
          <button
            type="button"
            ref={menuButton}
            className="mobile-menu-trigger"
            onClick={() => toggle('menu')}
            aria-expanded={panel === 'menu'}
            aria-controls="mobile-nav"
            aria-label={t('Menu', 'فهرست')}
          >
            {panel === 'menu' ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {panel === 'menu' && (
            <motion.nav
              id="mobile-nav"
              className="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              aria-label={t('Main navigation', 'ناوبری اصلی')}
            >
              {navigation.map(({ id, label }) => (
                <a
                  href={`#${id}`}
                  key={id}
                  aria-current={id === current ? 'location' : undefined}
                  onClick={close}
                >
                  {label}
                  <ArrowUpRight size={20} />
                </a>
              ))}
              <a href={content.cv} download onClick={close}>
                {t('Download CV', 'دانلود رزومه')}
                <Download size={19} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
