import { useRef } from 'react'
import PointKnot from './PointKnot'
import { RevealHeading } from './RevealText'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, FileText, Github, Mail } from 'lucide-react'

export default function Hero({ t }) {
  const h = t.hero
  const heroRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Gentle architectural depth parallax on scroll-out (never fades text illegible)
  const knotY = useTransform(scrollYProgress, [0, 1], [0, -56])
  const knotScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -24])

  const rise = (delay) => reduced ? {} : {
    initial: { y: 12, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: .55, delay, ease: [0.16, 1, 0.3, 1] },
  }

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="hero-stage">
        <motion.div
          className="hero-knot-parallax"
          style={reduced ? undefined : { y: knotY, scale: knotScale }}
        >
          <PointKnot />
        </motion.div>
        <motion.div
          className="hero-copy"
          style={reduced ? undefined : { y: copyY }}
        >
          <motion.p className="eyebrow" {...rise(.02)}>{h.eyebrow}</motion.p>
          <motion.h1 {...rise(.07)}>{h.name} <span>({h.alias})</span></motion.h1>
          <RevealHeading as="p" className="hero-headline" text={h.headline} delay={0.14} immediate />
          <motion.p className="focus" {...rise(.26)}>{h.focus}</motion.p>
          <motion.div className="hero-actions" {...rise(.32)}>
            <a className="work-link" href="#projects">{h.work}<ArrowDown size={15} /></a>
            <a href="https://github.com/AlexDrives" target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>
            <a href="mailto:whichAlex@sjtu.edu.cn"><Mail size={16} />{h.email}</a>
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="hero-features" {...rise(.38)}>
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
