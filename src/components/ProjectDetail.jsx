import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getProjectDetail } from '../data/projectDetails'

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
        <div className="detail-band detail-band-dark detail-hero-band">
          <div className="detail-inner">
            <button className="back-link back-link-dark" onClick={() => onHome({ restorePosition: true })}>
              <ArrowLeft size={14} /> {t.detail.backHome}
            </button>
            <h1 style={{ marginTop: 32, color: '#fff' }}>{t.detail.notFound}</h1>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="detail-page">
      {/* Band 1: Obsidian Project Dossier Hero */}
      <div className="detail-band detail-band-dark detail-hero-band">
        <div className="detail-hero-grid" aria-hidden="true" />
        <div className="detail-hero-glow" aria-hidden="true" />
        <div className="detail-inner">
          <div className="detail-topbar">
            <motion.button
              className="back-link back-link-dark"
              onClick={() => onHome({ restorePosition: true })}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .45, ease }}
            >
              <ArrowLeft size={14} /> {t.detail.back}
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
                  {item.label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <motion.header
            className="detail-header"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: .65, delay: .04, ease }}
          >
            <p className="section-kicker">{detail.eyebrow}</p>
            <div className="detail-title-row">
              <div>
                <p className="detail-org">{detail.organization} <span>·</span> {detail.date}</p>
                <h1>{detail.title}</h1>
              </div>
              <div className="detail-tags tags tags-dark">
                {detail.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
            <p className="detail-lead">{detail.lead}</p>
            <p className="detail-exec-summary">{detail.summary}</p>
          </motion.header>

          {detail.facts && (
            <motion.div
              className="detail-facts-grid detail-facts-dark"
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: .6, delay: .12, ease }}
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

      {/* Band 2: Pipeline Ribbon & 2x2 Engineering Breakdown */}
      <div className="detail-band detail-band-white">
        <div className="detail-inner">
          {detail.pipeline && (
            <div className="pipeline-ribbon">
              <span className="section-kicker">{zh ? '端到端技术链路' : 'End-to-End System Pipeline'}</span>
              <div className="pipeline-steps">
                {detail.pipeline.map((step, i) => (
                  <div className="pipeline-step" key={step}>
                    <em>0{i + 1}</em>
                    <strong>{step}</strong>
                    {i < detail.pipeline.length - 1 && <span className="pipeline-arrow" aria-hidden="true">→</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="detail-subhead">
            <span className="section-kicker">{t.detail.modulesKicker}</span>
            <h2>{zh ? '核心实现、实验发现与复盘拆解' : 'Key engineering modules, findings, and post-mortems.'}</h2>
          </div>

          <div className="detail-modules-grid">
            {detail.sections.map((section, i) => (
              <motion.article
                className="detail-module-card spotlight-card"
                key={section.label}
                onMouseMove={trackSpotlight}
                initial={{ y: 18, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: .15 }}
                transition={{ duration: .6, delay: i * .05 }}
              >
                <span className="module-step-pill">{section.label}</span>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
                {section.takeaway && <div className="module-takeaway">{section.takeaway}</div>}
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Band 3: Takeaway + External Links + Next Project */}
      <div className="detail-band detail-band-gray detail-bottom-band">
        <div className="detail-inner">
          <div className="trajectory-bridge">
            <span className="section-kicker">{zh ? '核心沉淀' : 'Key Takeaway'}</span>
            <p>{detail.takeaway}</p>
          </div>

          <div className="detail-footer">
            <button className="back-link" onClick={() => onHome({ restorePosition: true })}>
              <ArrowLeft size={14} /> {t.detail.return}
            </button>
            <a className="detail-next" href={`#project/${detail.nextSlug}`}>
              {zh ? '下一项工作：' : 'Next Project:'} {detail.nextLabel} <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
