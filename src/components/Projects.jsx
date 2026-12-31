import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import ProjectCard from './ProjectCard'
import { RevealHeading } from './RevealText'

const EASE = [0.16, 1, 0.3, 1]

export default function Projects({ t, onOpenProject }) {
  const gridRef = useRef(null)
  const reduced = useReducedMotion()
  const [enableParallax, setEnableParallax] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  )

  useEffect(() => {
    const onResize = () => setEnableParallax(window.innerWidth >= 1024)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  })

  // Subtle opposing dual-column parallax drift (total relative travel ~36px)
  const leftColY = useTransform(scrollYProgress, [0, 1], [14, -14])
  const rightColY = useTransform(scrollYProgress, [0, 1], [-14, 18])

  return (
    <section id="projects" className="section projects-section">
      <div className="section-intro split">
        <div>
          <motion.p className="section-kicker" initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .45, ease: EASE }}>
            {t.projects.kicker}
          </motion.p>
          <RevealHeading text={t.projects.heading} />
        </div>
        <motion.div
          className="projects-head-links"
          initial={{ y: 12, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: .3 }}
          transition={{ duration: .5, delay: .1, ease: EASE }}
        >
          <a
            className="github-link"
            href="https://alexdrives.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.projects.pagesHub} <span>↗</span>
          </a>
          <a
            className="github-link"
            href="https://github.com/AlexDrives"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.projects.github} <span>↗</span>
          </a>
        </motion.div>
      </div>
      <div className="projects-grid" ref={gridRef}>
        {t.projects.items.map((project, i) => (
          <ProjectCard
            project={project}
            index={i}
            key={project.title}
            t={t}
            onOpenProject={onOpenProject}
            parallaxY={!reduced && enableParallax ? (i % 2 === 1 ? rightColY : leftColY) : undefined}
          />
        ))}
      </div>
    </section>
  )
}
