import { useEffect, useState } from 'react'
import { AbbStageVisual, ShareTronicStageVisual } from './VisualModels'

export default function ExperienceDiagram({ slug, stages = [], kicker, title }) {
  const normalized = slug === 'cocreate' ? 'sharetronic' : slug
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
  }, [normalized])

  const current = stages[active] || stages[0]
  if (!current) return null

  return (
    <div className="visual-studio">
      <div className="visual-studio-head">
        <div>
          {kicker && <span className="section-kicker">{kicker}</span>}
          {title && <h2>{title}</h2>}
        </div>
        <div className="studio-tabs" role="tablist">
          {stages.map((st, idx) => (
            <button
              key={st.tab}
              type="button"
              role="tab"
              aria-selected={active === idx}
              className={active === idx ? 'active' : ''}
              onClick={() => setActive(idx)}
            >
              {st.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="visual-studio-grid">
        <div className="studio-canvas">
          <div key={`${normalized}-${active}`} className="studio-stage-enter">
            {normalized === 'abb'
              ? <AbbStageVisual stage={active} />
              : <ShareTronicStageVisual stage={active} />}
          </div>
        </div>

        <div key={`${normalized}-copy-${active}`} className="studio-copy studio-stage-enter">
          <span className="studio-stage-num">0{active + 1} / 0{stages.length}</span>
          <h3>{current.title}</h3>
          <ul className="studio-points">
            {current.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

