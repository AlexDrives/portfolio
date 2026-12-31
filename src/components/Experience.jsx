import { motion } from 'motion/react'
import { HairlineRule, RevealHeading } from './RevealText'
import { ExperienceThumb } from './VisualModels'

const EASE = [0.16, 1, 0.3, 1]

export default function Experience({ t, onOpenExperience }) {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-intro compact">
        <motion.p className="section-kicker" initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .45, ease: EASE }}>
          {t.experience.kicker}
        </motion.p>
        <RevealHeading text={t.experience.heading} />
      </div>
      <HairlineRule />
      <div className="experience-list">
        {t.experience.items.map((item, i) => (
          <motion.a
            href={`#experience/${item.slug}`}
            onClick={onOpenExperience}
            className="experience-card"
            key={item.slug}
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: .2 }}
            transition={{ duration: .5, delay: i * .08, ease: EASE }}
          >
            <div className="exp-thumb-wrap">
              <ExperienceThumb slug={item.slug} />
            </div>
            <div className="experience-main">
              <p className="card-meta">
                {item.organization}
                {item.location ? <> <span>·</span> {item.location} </> : ' '}
                <span>·</span> {item.date}
              </p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="experience-bottom-row">
                <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <span className="card-detail-hint">{t.experience.read} →</span>
              </div>
            </div>
            <span className="card-arrow">↗</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

