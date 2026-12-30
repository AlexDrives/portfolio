import PointKnot from './PointKnot'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight, FileText, Github, Mail } from 'lucide-react'

export default function Hero({ t }) {
  const h = t.hero
  const reduced = useReducedMotion()
  const rise = (delay) => reduced ? {} : {
    initial: { y: 12, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: .55, delay, ease: [0.16, 1, 0.3, 1] },
  }

  return (
    <section id="home" className="hero">
      <div className="hero-stage">
        <PointKnot />
        <motion.div className="hero-copy" {...rise(.05)}>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1>{h.name} <span>({h.alias})</span></h1>
          <p className="hero-headline">{h.headline}</p>
          <p className="focus">{h.focus}</p>
          <div className="hero-actions">
            <a className="work-link" href="#projects">{h.work}<ArrowDown size={15} /></a>
            <a href="https://github.com/AlexDrives" target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>
            <a href="mailto:whichAlex@sjtu.edu.cn"><Mail size={16} />{h.email}</a>
          </div>
        </motion.div>
      </div>
      <motion.div className="hero-features" {...rise(.17)}>
        <a className="hero-feature paper-feature" href="https://alexdrives.github.io/robotwin-clean2clutter/" target="_blank" rel="noopener noreferrer">
          <span className="feature-icon"><FileText size={23} /></span>
          <div>
            <small>{h.paperLabel}</small>
            <h2>{h.paperTitle}</h2>
            <p>{h.paperText}</p>
          </div>
          <ArrowUpRight className="feature-arrow" size={19} />
        </a>
        <a className="hero-feature scout-feature" href={h.scout.url} target="_blank" rel="noopener noreferrer">
          <img className="feature-icon" src={h.scout.icon} alt="" width="42" height="42" />
          <div>
            <small>{h.scoutLabel}</small>
            <h2>{h.scout.title}</h2>
            <p>{h.scoutText}</p>
          </div>
          <ArrowUpRight className="feature-arrow" size={19} />
        </a>
      </motion.div>
    </section>
  )
}
