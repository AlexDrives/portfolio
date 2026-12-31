import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { CurtainPlate, RevealHeading, ScrollReadingText } from './RevealText'

const EASE = [0.16, 1, 0.3, 1]

export default function About({ t }) {
  const portraitRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], [-14, 14])

  return (
    <section id="about" className="section about-section">
      <div className="about-copy">
        <motion.p className="section-kicker" initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .45, ease: EASE }}>
          {t.about.kicker}
        </motion.p>
        <RevealHeading text={t.about.heading} />
        {t.about.paragraphs.map((paragraph, idx) => (
          idx === 0
            ? <ScrollReadingText key={paragraph} text={paragraph} />
            : (
              <motion.p
                key={paragraph}
                initial={{ y: 12, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: .3 }}
                transition={{ duration: .5, ease: EASE }}
              >
                {paragraph}
              </motion.p>
            )
        ))}
      </div>
      <figure className="portrait-plate" ref={portraitRef}>
        <CurtainPlate className="portrait">
          <motion.img
            src="/portrait.jpg"
            alt={t.about.portraitAlt}
            loading="lazy"
            style={reduced ? undefined : { y: imgY, scale: 1.07 }}
          />
          <span className="portrait-corner portrait-tl" aria-hidden="true" />
          <span className="portrait-corner portrait-br" aria-hidden="true" />
        </CurtainPlate>
        <figcaption className="portrait-caption">FIG · PORTRAIT — SHANGHAI</figcaption>
      </figure>
      <motion.div className="about-meta" initial={{ y: 16, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: .12, ease: EASE }}>
        <div className="education">
          <p className="section-kicker">{t.about.education}</p>
          <h3>{t.about.school}</h3>
          <p className="education-major">{t.about.major}</p>
          <p className="education-dept">{t.about.department}</p>
          <div className="education-meta">
            <span>{t.about.expected}</span>
            {t.about.scores ? <span>{t.about.scores}</span> : null}
          </div>
        </div>
        <div className="beyond-block">
          <p className="section-kicker">{t.about.beyondLabel}</p>
          <p className="beyond-copy">{t.about.beyondText}</p>
          <a
            className="easter-egg-link"
            href="https://alexdrives.github.io/literally-me/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i aria-hidden="true" />
            {t.about.easterEggLabel} <span>↗</span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
