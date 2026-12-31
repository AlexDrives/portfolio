import { motion } from 'motion/react'

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function ProjectCard({ project, index, t, onOpenProject }) {
  const links = project.links && project.links.length > 0
    ? project.links
    : [{ label: 'GitHub', url: project.url }]
  const dossierHref = project.slug ? `#project/${project.slug}` : null
  const primaryUrl = dossierHref || project.url || links[0]?.url

  return (
    <motion.article
      id={project.id}
      className={`project-card spotlight-card${project.featured ? ' project-card-featured' : ''}`}
      onMouseMove={trackSpotlight}
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: .15 }}
      transition={{ duration: .65, delay: index * .07 }}
      whileHover={{ y: -3 }}
    >
      <div className="project-top">
        <span className="project-index">
          {project.icon
            ? <img src={project.icon} alt="" width="30" height="30" className="project-icon-img" />
            : project.featured && <i className="featured-dot" aria-hidden="true" />}
          0{index + 1} {project.role ? `· ${project.role}` : ''}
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
        {project.tags && <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
        <div className="project-actions">
          {dossierHref && (
            <a
              className="project-action-btn project-dossier-btn"
              href={dossierHref}
              onClick={onOpenProject}
            >
              {t?.projects?.caseNotes || 'Dossier'} <span aria-hidden="true">→</span>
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
    </motion.article>
  )
}

