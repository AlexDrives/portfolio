import { motion } from 'motion/react'
import ExperienceDiagram from './ExperienceDiagram'
import { RevealHeading, ScrollReadingText } from './RevealText'

const ease = [0.16, 1, 0.3, 1]

function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function ExperienceDetail({ slug, onHome, t, language }) {
  const normalizedSlug = slug === 'cocreate' ? 'sharetronic' : slug
  const detail = t.detail[normalizedSlug] || t.detail[slug]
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

  const nextHref = `#experience/${detail.otherSlug || (normalizedSlug === 'abb' ? 'sharetronic' : 'abb')}`

  return (
    <main className="detail-page">
      {/* Band 1: Crisp White Editorial Case-Study Header */}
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
            <div className="detail-switcher" role="navigation" aria-label={t.detail.switchCase}>
              <a
                href="#experience/abb"
                className={normalizedSlug === 'abb' ? 'active' : ''}
              >
                01 · ABB Robotics
              </a>
              <a
                href="#experience/sharetronic"
                className={normalizedSlug === 'sharetronic' ? 'active' : ''}
              >
                02 · ShareTronic
              </a>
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
            <motion.p className="detail-exec-summary" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .55, delay: .2, ease }}>
              {detail.summary}
            </motion.p>
          </header>

          {detail.confidentialityNotice && (
            <motion.aside
              className="confidentiality-callout"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: .5, delay: .22, ease }}
            >
              <div className="confidentiality-head">
                <span className="section-kicker">{detail.confidentialityNotice.kicker}</span>
                <span className="confidentiality-badge">{detail.confidentialityNotice.badge}</span>
              </div>
              <p>{detail.confidentialityNotice.body}</p>
            </motion.aside>
          )}

          {detail.facts && (
            <motion.div
              className="detail-facts-grid"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: .55, delay: .26, ease }}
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

      {/* Band 2: Interactive Architecture Schematic & Analytical Matrix */}
      <div className="detail-band detail-band-gray">
        <div className="detail-inner">
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: .15 }}
            transition={{ duration: .55, ease }}
          >
            <ExperienceDiagram slug={normalizedSlug} language={language} />
          </motion.div>

          {(detail.formulaBlock || detail.specTable) && (
            <section className="detail-spec-block">
              <div className="detail-subhead">
                <span className="section-kicker">{detail.specKicker}</span>
                <RevealHeading text={detail.specTitle} />
              </div>

              {detail.formulaBlock && (
                <motion.div
                  className="formula-callout"
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: .2 }}
                  transition={{ duration: .5, ease }}
                >
                  <div className="formula-eq-box">
                    <span>{detail.formulaBlock.label}</span>
                    <code>{detail.formulaBlock.equation}</code>
                    <small>{detail.formulaBlock.subEquation}</small>
                  </div>
                  <p>{detail.formulaBlock.explanation}</p>
                </motion.div>
              )}

              {detail.specTable && (
                <motion.div
                  className="spec-table-wrap"
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: .15 }}
                  transition={{ duration: .5, ease }}
                >
                  <table className="spec-table">
                    <thead>
                      <tr>
                        {detail.specTable.headers.map((h) => <th key={h}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {detail.specTable.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, idx) => (
                            <td key={idx} className={idx === 0 ? 'spec-col-primary' : ''}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Band 3: 2x2 Architectural Deep-Dive Modules */}
      <div className="detail-band detail-band-white">
        <div className="detail-inner">
          <div className="detail-subhead">
            <span className="section-kicker">{t.detail.modulesKicker}</span>
            <RevealHeading text={detail.modulesTitle} />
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
                {section.takeaway && <div className="module-takeaway">{section.takeaway}</div>}
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Band 4: Trajectory Connection & Open Research Questions */}
      <div className="detail-band detail-band-gray detail-bottom-band">
        <div className="detail-inner">
          {detail.trajectoryNote && (
            <div className="trajectory-bridge">
              <span className="section-kicker">{detail.trajectoryNote.kicker}</span>
              <ScrollReadingText text={detail.trajectoryNote.body} />
            </div>
          )}

          <section className="detail-boundaries">
            <p className="section-kicker">{t.detail.boundariesKicker}</p>
            <RevealHeading text={t.detail.boundariesTitle} />
            <div>
              {detail.boundaries.map((item, i) => (
                <motion.div
                  className="boundary-card"
                  key={item.title || item}
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: .2 }}
                  transition={{ duration: .48, delay: i * .06, ease }}
                >
                  <span>0{i + 1} {item.title ? `· ${item.title}` : ''}</span>
                  <p>{item.body || item}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <div className="detail-footer">
            <button className="back-link" onClick={() => onHome({ restorePosition: true })}>← {t.detail.return}</button>
            <a className="detail-next" href={nextHref}>{t.detail.viewOther} {detail.other} <span>→</span></a>
          </div>
        </div>
      </div>
    </main>
  )
}

