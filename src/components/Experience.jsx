import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { CurtainPlate, RevealHeading } from './RevealText'
import { ExperienceThumb } from './VisualModels'

const EASE = [0.16, 1, 0.3, 1]

export default function Experience({ t, onOpenExperience }) {
  const sectionRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.78', 'end 0.55'],
  })

  return (
    <section id="experience" ref={sectionRef} className="section experience-section">
      <div className="experience-split">
        {/* Sticky Editorial Chapter Column (pins cleanly on desktop >= 1024px) */}
        <div className="experience-sticky">
          <motion.p
            className="section-kicker"
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: .3 }}
            transition={{ duration: .45, ease: EASE }}
          >
            {t.experience.kicker}
          </motion.p>
          <RevealHeading text={t.experience.heading} />
          <div className="experience-progress-block" aria-hidden="true">
            <div className="exp-progress-bar">
              <motion.div
                className="exp-progress-fill"
                style={{ scaleX: reduced ? 1 : scrollYProgress }}
              />
            </div>
            <div className="exp-chapter-index">
              {t.experience.items.map((item, idx) => (
                <span key={item.slug}>
                  <em>0{idx + 1}</em> {item.organization}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Flowing Archival Case-Study Plates */}
        <div className="experience-list">
          {t.experience.items.map((item, i) => (
            <motion.a
              href={`#experience/${item.slug}`}
              onClick={onOpenExperience}
              className="experience-card"
              key={item.slug}
              initial={{ y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: .15 }}
              transition={{ duration: .55, delay: i * .06, ease: EASE }}
            >
              <CurtainPlate className="exp-thumb-wrap" delay={i * 70}>
                <ExperienceThumb slug={item.slug} />
              </CurtainPlate>
              <div className="experience-main">
                <div className="exp-card-head">
                  <p className="card-meta">
                    {item.organization}
                    {item.location ? <> <span>·</span> {item.location} </> : ' '}
                    <span>·</span> {item.date}
                  </p>
                  <span className="card-arrow">↗</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="experience-bottom-row">
                  <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <span className="card-detail-hint">{t.experience.read} →</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

