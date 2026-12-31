import { motion } from 'motion/react'
import { CurtainPlate, RevealHeading } from './RevealText'
import { ResearchVisual } from './VisualModels'

const view = { once: true, amount: .15 }
const EASE = [0.16, 1, 0.3, 1]

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function Research({ t }) {
  return (
    <section id="research" className="section research-section">
      <div className="section-intro">
        <motion.p className="section-kicker" initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={view} transition={{ duration: .45, ease: EASE }}>
          {t.research.kicker}
        </motion.p>
        <RevealHeading text={t.research.heading} />
      </div>
      <div className="research-grid">
        {t.research.items.map((item, i) => (
          <motion.article
            className="research-card spotlight-card"
            key={item.number}
            onMouseMove={trackSpotlight}
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={view}
            transition={{ duration: .5, delay: i * .07, ease: EASE }}
          >
            <CurtainPlate className="research-visual-frame" delay={i * 70}>
              <ResearchVisual index={i} />
            </CurtainPlate>
            <div className="research-card-body">
              <div className="research-card-top">
                <span>{item.number}</span>
                <div className="research-flow">
                  {item.flow.split(' → ').map((step, idx, arr) => (
                    <span key={step} className="flow-step">
                      {step}
                      {idx < arr.length - 1 && <i aria-hidden="true">→</i>}
                    </span>
                  ))}
                </div>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
