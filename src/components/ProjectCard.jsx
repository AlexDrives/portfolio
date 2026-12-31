import { motion } from 'motion/react'
import { CurtainPlate } from './RevealText'
import { ProjectVisual } from './VisualModels'

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function ProjectCard({ project, index, t, onOpenProject, parallaxY }) {
  const links = project.links && project.links.length > 0
    ? project.links
    : [{ label: 'GitHub', url: project.url }]
  const dossierHref = project.slug ? `#project/${project.slug}` : null
  const primaryUrl = dossierHref || project.url || links[0]?.url

  return (
    <motion.div
      className="project-card-parallax"
      style={parallaxY ? { y: parallaxY } : undefined}
    >
      <motion.article
        id={project.id}
        className={`project-card spotlight-card${project.featured ? ' project-card-featured' : ''}`}
        onMouseMove={trackSpotlight}
        initial={{ y: 16, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: .15 }}
        transition={{ duration: .55, delay: (index % 2) * .06, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3 }}
      >
        {project.slug && (
          <a
            className="project-visual-banner"
            href={primaryUrl}
            onClick={dossierHref ? onOpenProject : undefined}
            target={dossierHref ? undefined : '_blank'}
            rel={dossierHref ? undefined : 'noopener noreferrer'}
            aria-hidden="true"
            tabIndex={-1}
          >
            <CurtainPlate delay={(index % 2) * 70}>
              <ProjectVisual slug={project.slug} dark={Boolean(project.featured)} />
            </CurtainPlate>
          </a>
        )}
        <div className="project-card-inner">
          <div className="project-top">
            <span className="project-index">
              {project.icon
                ? <img src={project.icon} alt="" width="28" height="28" className="project-icon-img" />
                : project.featured && <i className="featured-dot" aria-hidden="true" />}
              {project.role || `0${index + 1}`}
            </span>
            <span className="project-date">{project.date}</span>
          </div>
          <div className="project-body">
            <h3>
              {dossierHref ? (
                <a
                  className="project-title-link"
                  href={dossierHref}
                  onClick={onOpenProject}
                >
                  {project.title}
                </a>
              ) : (
                <a
                  className="project-title-link"
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.title}
                </a>
              )}
            </h3>
            <p>{project.description}</p>
            {project.example && <blockquote className="project-example">“{project.example}”</blockquote>}
          </div>
          {project.metrics && (
            <div className="metrics">
              {project.metrics.map((metric) => <span key={metric}>{metric}</span>)}
            </div>
          )}
          <div className="project-bottom">
            <div className="project-actions">
              {dossierHref && (
                <a
                  className="project-action-btn project-dossier-btn"
                  href={dossierHref}
                  onClick={onOpenProject}
                >
                  {t?.projects?.caseNotes || 'Details'} <span aria-hidden="true">→</span>
                </a>
              )}
              {links.map((item) => (
                <a
                  key={item.url + item.label}
                  className="project-action-btn"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

