import PointKnot from './PointKnot'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight, FileText, Github, Mail, Sparkles } from 'lucide-react'

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function Hero({ t, onOpenExperience }) {
  const h = t.hero
  const reduced = useReducedMotion()
  const rise = (delay) => reduced ? {} : {
    initial: { y: 18, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  }

  return (
    <section id="home" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow hero-glow-primary" aria-hidden="true" />
      <div className="hero-glow hero-glow-secondary" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-stage">
          <motion.div className="hero-copy" {...rise(0.04)}>
            <div className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              {h.eyebrow}
            </div>
            <h1>
              <span className="hero-name-primary">{h.name}</span>{' '}
              <span className="hero-name-alias">({h.alias})</span>
            </h1>
            <p className="hero-headline">{h.headline}</p>
            <p className="focus">{h.focus}</p>
            <div className="hero-actions">
              <a className="work-link" href="#projects">
                {h.work}
                <ArrowDown size={15} />
              </a>
              <a
                className="hero-secondary-pill"
                href="#experience/abb"
                onClick={onOpenExperience}
              >
                {h.experienceCta}
                <ArrowUpRight size={14} />
              </a>
              <div className="hero-inline-links">
                <a href="https://github.com/AlexDrives" target="_blank" rel="noopener noreferrer">
                  <Github size={15} />
                  GitHub
                </a>
                <a href="mailto:whichAlex@sjtu.edu.cn">
                  <Mail size={15} />
                  {h.email}
                </a>
                <a href="https://alexdrives.github.io/literally-me/" target="_blank" rel="noopener noreferrer" className="hero-egg-link">
                  <Sparkles size={14} />
                  {h.easterEgg}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div className="hero-visual" {...rise(0.1)}>
            <div className="hero-visual-halo" aria-hidden="true" />
            <PointKnot />
            <div className="hero-visual-caption" aria-hidden="true">
              <span className="caption-tick" />
              <span>{h.stageCaption}</span>
            </div>
          </motion.div>
        </div>

        {h.telemetry && (
          <motion.div className="hero-telemetry" {...rise(0.16)}>
            {h.telemetry.map(([label, value]) => (
              <div className="hero-telemetry-cell" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </motion.div>
        )}

        <motion.div className="hero-features" {...rise(0.22)}>
          <a
            className="hero-feature paper-feature spotlight-card"
            onMouseMove={trackSpotlight}
            href="https://alexdrives.github.io/robotwin-clean2clutter/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="feature-icon"><FileText size={21} /></span>
            <div className="feature-content">
              <small>{h.paperLabel}</small>
              <h2>{h.paperTitle}</h2>
              <p>{h.paperText}</p>
              {h.paperMeta && <span className="feature-meta">{h.paperMeta}</span>}
            </div>
            <ArrowUpRight className="feature-arrow" size={18} />
          </a>

          <a
            className="hero-feature scout-feature spotlight-card"
            onMouseMove={trackSpotlight}
            href={h.scout.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="feature-icon" src={h.scout.icon} alt="" width="44" height="44" />
            <div className="feature-content">
              <small>{h.scoutLabel}</small>
              <h2>{h.scout.title}</h2>
              <p>{h.scoutText}</p>
              {h.scoutMeta && <span className="feature-meta">{h.scoutMeta}</span>}
            </div>
            <ArrowUpRight className="feature-arrow" size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

