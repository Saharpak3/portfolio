import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole, X } from 'lucide-react'
import type { Portfolio, Project } from './portfolio'

interface DialogProps {
  content: Portfolio
  index: number
  setIndex: (index: number | null) => void
}

function ProjectDetails({ content, index, setIndex }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { projects, t, language } = content
  const project = projects[index]
  const step = (by: number) => setIndex((index + by + projects.length) % projects.length)
  const close = () => setIndex(null)

  useLayoutEffect(() => {
    const element = dialog.current!
    const opener = document.activeElement
    const previous = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previous
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-name"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(language === 'en' ? 1 : -1)
        if (event.key === 'ArrowLeft') step(language === 'en' ? -1 : 1)
      }}
    >
      <div className="dialog-bar flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="round-button flip"
            onClick={() => step(-1)}
            aria-label={t('Previous project', 'پروژه قبلی')}
          >
            <ArrowLeft size={19} />
          </button>
          <span className="tabular-nums" dir="ltr" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="round-button flip"
            onClick={() => step(1)}
            aria-label={t('Next project', 'پروژه بعدی')}
          >
            <ArrowRight size={19} />
          </button>
        </div>
        <button
          type="button"
          className="round-button close-dialog"
          onClick={close}
          aria-label={t('Close project', 'بستن پروژه')}
        >
          <X size={20} />
        </button>
      </div>
      <div className="dialog-scroll" key={project.slug}>
        <motion.div
          className={`project-overview${project.screenshot ? "" : " text-project-overview"}`}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          {project.screenshot && <div className="project-visual real-project-visual">
            <img src={project.screenshot} alt={t(`${project.title} homepage`, `${project.title}`)} />
          </div>}
          <div className="project-copy" aria-live="polite">
            <span className="project-type">{project.category}</span>
            <h3 id="project-name">{project.title}</h3>
            <p>{project.summary}</p>
            <p>{project.details}</p>
            <p className="project-stack" dir="ltr">
              {project.stack.join('  /  ')}
            </p>
            {project.url ? (
              <a className="pill action-red" href={project.url} target="_blank" rel="noreferrer">
                {t('Visit website', 'مشاهده وب‌سایت')} <ArrowUpRight size={19} />
              </a>
            ) : (
              <span className="private-project inline-flex items-center gap-2">
                <LockKeyhole size={16} /> {t('Private company project', 'پروژه داخلی شرکت')}
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </dialog>
  )
}

function ProjectButton({ project, open }: { project: Project; open: () => void }) {
  return (
    <button type="button" className={`project-button${project.screenshot ? "" : " text-project"}`} aria-haspopup="dialog" onClick={open}>
      {project.screenshot && <span className="project-image real-project-image">
        <img src={project.screenshot} alt="" width="1440" height="900" loading="lazy" />
      </span>}
      <span className="project-label">
        <span className="project-name">{project.title}</span>
        <span className="project-category">{project.category}</span>
      </span>
      <span className="project-arrow" aria-hidden="true">
        <ArrowUpRight size={22} strokeWidth={1.9} />
      </span>
    </button>
  )
}

export default function Projects({ content }: { content: Portfolio }) {
  const [all, setAll] = useState(false)
  const [current, setCurrent] = useState<number | null>(null)
  const section = useRef<HTMLElement>(null)
  const { t, projects } = content

  function toggleList() {
    setAll(!all)
    section.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <section id="projects" className="projects-section" ref={section} aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-bar flex items-center justify-between gap-4">
          <h2 className="section-title" id="projects-title">
            {all ? t('All projects', 'همه پروژه‌ها') : t('Selected projects', 'پروژه‌های منتخب')}
            <span className="dot" />
          </h2>
          <button
            className="all-projects link-action"
            type="button"
            onClick={toggleList}
            aria-controls="project-collection"
            aria-expanded={all}
          >
            {all ? (
              <>
                <ArrowLeft className="flip" size={18} />
                {t('Show featured', 'پروژه‌های منتخب')}
              </>
            ) : (
              <>
                <span>
                  {t('View all', 'همه پروژه‌ها')}
                  {content.language === 'en' && <span className="max-[400px]:sr-only"> projects</span>}
                </span>
                <ArrowUpRight size={19} />
              </>
            )}
          </button>
        </div>
        <motion.div
          id="project-collection"
          className={all ? 'project-list' : 'project-grid'}
          key={all ? 'list' : 'grid'}
          initial={{ opacity: 0.65, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
          {(all ? projects : projects.slice(0, 3)).map((project, index) => (
            <ProjectButton project={project} key={project.slug} open={() => setCurrent(index)} />
          ))}
        </motion.div>
      </div>
      {current !== null && <ProjectDetails content={content} index={current} setIndex={setCurrent} />}
    </section>
  )
}
