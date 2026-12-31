import { motion, useReducedMotion, useScroll } from 'motion/react'

const CHAPTERS = [
  { id: 'home', num: '00' },
  { id: 'research', num: '01' },
  { id: 'experience', num: '02' },
  { id: 'projects', num: '03' },
  { id: 'about', num: '04' },
  { id: 'contact', num: '05' },
]

export default function ScrollRail({ activeSection, t }) {
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()

  const labels = {
    home: t.nav.home,
    research: t.nav.research,
    experience: t.nav.experience,
    projects: t.nav.projects,
    about: t.nav.about,
    contact: t.nav.contact,
  }

  const jump = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <aside className="scroll-rail" aria-label={t.nav.navigate}>
      <div className="scroll-rail-track" aria-hidden="true">
        <motion.div
          className="scroll-rail-fill"
          style={{ scaleY: reduced ? 1 : scrollYProgress }}
        />
      </div>
      <div className="scroll-rail-items">
        {CHAPTERS.map((ch) => {
          const isActive = activeSection === ch.id
          return (
            <button
              key={ch.id}
              type="button"
              className={`scroll-rail-btn${isActive ? ' active' : ''}`}
              onClick={() => jump(ch.id)}
              title={labels[ch.id]}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="rail-num">{ch.num}</span>
              <i className="rail-tick" aria-hidden="true" />
              <span className="rail-label">{labels[ch.id]}</span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
