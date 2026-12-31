import { motion } from 'motion/react'
import ProjectCard from './ProjectCard'
import { RevealHeading } from './RevealText'

const EASE = [0.16, 1, 0.3, 1]

export default function Projects({ t, onOpenProject }) {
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
      <div className="projects-grid">
        {t.projects.items.map((project, i) => (
          <ProjectCard project={project} index={i} key={project.title} t={t} onOpenProject={onOpenProject} />
        ))}
      </div>
    </section>
  )
}
