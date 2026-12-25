import { PROJECTS_DATA, EXPERIENCES_DATA } from '../detective/data/portfolioData'

export const base = process.env.NEXT_PUBLIC_PORTFOLIO_BASE || ''
export const asset = (file: string) => `${base}/creative-assets/${file}`

export type Language = 'en' | 'fa'

export const contact = {
  email: 'saharpak3@gmail.com',
  // phone: '+98 910 818 2616',
  telegram:'@sahar_crd',
  github: 'https://github.com/Saharpak3',
}

export type Project = {
  slug: string
  title: string
  category: string
  summary: string
  details: string
  stack: string[]
  url?: string
  screenshot?: string
}

export function portfolio(language: Language) {
  const t = (english: string, persian: string) => (language === 'en' ? english : persian)
  const screenshots: Record<string, string> = {
    velaryn: `${base}/detective/images/velaryn-home.jpg`,
    soraya: asset('soraya-home.jpg'),
    pigchem: asset('pigchem-home.jpg'),
    miadmolaie: asset('miad-home.jpg'),
    nikara: asset('nickara-home.jpg'),
  }
  const projects: Project[] = ['velaryn', 'soraya', 'pigchem', 'miadmolaie', 'nikara', 'factnegar']
    .map(slug => {
      const project = PROJECTS_DATA.find(item => item.id === slug)!
      return {
        slug,
        title: project.title[language],
        category: project.category[language],
        summary: project.description[language],
        details: project.longDescription[language],
        stack: project.tags,
        url: project.link,
        screenshot: screenshots[slug],
      }
    })
  projects.splice(3, 0, {
    slug: 'interactive-portfolio',
    title: t('Interactive Portfolio', 'پورتفولیوی تعاملی'),
    category: t('Interactive web experience', 'تجربهٔ تعاملی وب'),
    summary: t(
      'A bilingual portfolio that presents projects and professional experience on an interactive board.',
      'پورتفولیویی دوزبانه که پروژه‌ها و سوابق کاری را روی یک تابلوی تعاملی نمایش می‌دهد.',
    ),
    details: t(
      'Browse with a guided camera or explore the board directly. On mobile, swipe between sections or use the touch map to pan and pinch to zoom.',
      'با دوربین هدایت‌شده بین بخش‌ها حرکت کنید یا آزادانه روی تابلو بگردید. در موبایل، جابه‌جایی بین بخش‌ها با سوایپ و پیمایش و بزرگ‌نمایی نقشه با لمس انجام می‌شود.',
    ),
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    url: `${base}/detective/${language === 'en' ? 'en/' : ''}`,
    screenshot: asset('detective-home.jpg'),
  })

  const navigation = [
    { id: 'home', label: t('Home', 'خانه') },
    { id: 'projects', label: t('Projects', 'پروژه‌ها') },
    { id: 'experience', label: t('Experience', 'سوابق کاری') },
    { id: 'about', label: t('About', 'درباره من') },
  ]

  const work = EXPERIENCES_DATA.map(job => ({
    employer: job.company[language],
    role: job.role[language],
    dates: job.period[language],
    summary: job.summary[language],
    details: job.details[language].slice(0, 3).join(' '),
  }))

  return {
    t,
    projects,
    navigation,
    work,
    language,
    name: t('Sahar Pak', 'سحر پاک'),
    role: t('Frontend Developer', 'توسعه‌دهنده فرانت‌اند'),
    location: t('Tehran, Iran', 'تهران، ایران'),
    cv: `${base}/Sahar-Pak-${language.toUpperCase()}.pdf`,
  }
}

export type Portfolio = ReturnType<typeof portfolio>
