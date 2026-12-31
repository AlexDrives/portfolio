import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function Experience({ t, onOpenExperience }) {
  return (
    <section id="experience" className="section experience-section">
      <motion.div className="section-intro compact" initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .7 }}>
        <p className="section-kicker">{t.experience.kicker}</p>
        <h2>{t.experience.heading}</h2>
      </motion.div>
      <div className="experience-list">
        {t.experience.items.map((item, i) => (
          <motion.a
            href={`#experience/${item.slug}`}
            onClick={onOpenExperience}
            onMouseMove={trackSpotlight}
            className={`experience-card spotlight-card${i === 0 ? ' experience-card-featured' : ''}`}
            key={item.slug}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: .65, delay: i * .08 }}
          >
            <div className="card-index">0{i + 1}</div>
            <div className="experience-main">
              <div className="experience-meta-row">
                <p className="card-meta">
                  {item.organization}
                  {item.location ? <> <span>·</span> {item.location} </> : ' '}
                  <span>·</span> {item.date}
                </p>
                {item.statusBadge && <span className="exp-status-badge">{item.statusBadge}</span>}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.highlights && (
                <div className="exp-highlights">
                  {item.highlights.map((hl) => (
                    <span key={hl}><i aria-hidden="true" />{hl}</span>
                  ))}
                </div>
              )}
              <div className="experience-bottom-row">
                <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <span className="card-detail-hint">{t.experience.read} <ArrowUpRight size={13} /></span>
              </div>
            </div>
            <span className="card-arrow"><ArrowUpRight size={22} /></span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

