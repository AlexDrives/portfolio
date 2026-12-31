import { motion } from 'motion/react'
import { getProjectDetail } from '../data/projectDetails'
import { ProjectVisual } from './VisualModels'
import { RevealHeading, ScrollReadingText } from './RevealText'

const ease = [0.16, 1, 0.3, 1]

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function ProjectDetail({ slug, onHome, t, language }) {
  const zh = language === 'zh'
  const detail = getProjectDetail(language, slug)

  if (!detail) {
    return (
      <main className="detail-page">
        <div className="detail-band detail-band-white detail-hero-band">
          <div className="detail-inner">
            <button className="back-link" onClick={() => onHome({ restorePosition: true })}>← {t.detail.backHome}</button>
            <h1 style={{ marginTop: 32 }}>{t.detail.notFound}</h1>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="detail-page">
      {/* Band 1: Clean Editorial Project Header + Planar Vector Graphic */}
      <div className="detail-band detail-band-white detail-hero-band">
        <div className="detail-inner">
          <div className="detail-topbar">
            <motion.button
              className="back-link"
              onClick={() => onHome({ restorePosition: true })}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .45, ease }}
            >
              ← {t.detail.back}
            </motion.button>
            <div className="detail-ext-bar">
              {detail.links.map((item, idx) => (
                <a
                  key={item.url + item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={idx === 0 ? 'detail-ext-primary' : 'detail-ext-secondary'}
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <header className="detail-header">
            <motion.p className="section-kicker" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .45, ease }}>
              {detail.eyebrow}
            </motion.p>
            <div className="detail-title-row">
              <div>
                <p className="detail-org">{detail.organization} <span>·</span> {detail.date}</p>
                <RevealHeading as="h1" text={detail.title} delay={0.06} immediate />
              </div>
              <div className="detail-tags tags">
                {detail.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
            <motion.p className="detail-lead" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .55, delay: .14, ease }}>
              {detail.lead}
            </motion.p>
          </header>

          <motion.div
            className="project-detail-hero-visual"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: .55, delay: .18, ease }}
          >
            <ProjectVisual slug={slug} />
          </motion.div>

          {detail.facts && (
            <motion.div
              className="detail-facts-grid"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: .55, delay: .24, ease }}
            >
              {detail.facts.map(([label, value]) => (
                <div className="detail-fact-cell" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Band 2: Pipeline Ribbon & Concise 2x2 Breakdown */}
      <div className="detail-band detail-band-gray">
        <div className="detail-inner">
          {detail.pipeline && (
            <motion.div
              className="pipeline-ribbon"
              initial={{ y: 12, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: .5, ease }}
            >
              <span className="section-kicker">{zh ? '系统流程' : 'System Pipeline'}</span>
              <div className="pipeline-steps">
                {detail.pipeline.map((step, i) => (
                  <div className="pipeline-step" key={step}>
                    <em>0{i + 1}</em>
                    <strong>{step}</strong>
                    {i < detail.pipeline.length - 1 && <span className="pipeline-arrow" aria-hidden="true">→</span>}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          <div className="detail-subhead">
            <span className="section-kicker">{t.detail.modulesKicker}</span>
            <RevealHeading text={zh ? '关键实现与复盘。' : 'Key engineering & takeaways.'} />
          </div>

          <div className="detail-modules-grid">
            {detail.sections.map((section, i) => (
              <motion.article
                className="detail-module-card spotlight-card"
                key={section.label}
                onMouseMove={trackSpotlight}
                initial={{ y: 14, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: .15 }}
                transition={{ duration: .5, delay: i * .05, ease }}
              >
                <span className="section-kicker">{section.label}</span>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Band 3: Takeaway + Next Project */}
      <div className="detail-band detail-band-white detail-bottom-band">
        <div className="detail-inner">
          <div className="trajectory-bridge">
            <span className="section-kicker">{zh ? '核心沉淀' : 'Key Takeaway'}</span>
            <ScrollReadingText text={detail.takeaway} />
          </div>

          <div className="detail-footer">
            <button className="back-link" onClick={() => onHome({ restorePosition: true })}>← {t.detail.return}</button>
            <a className="detail-next" href={`#project/${detail.nextSlug}`}>
              {zh ? '下一项工作：' : 'Next Project:'} {detail.nextLabel} <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
