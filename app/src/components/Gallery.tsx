import { PATTERNS } from '../data'

interface Props {
  visitedIds: number[]
  onStartAll: () => void
  onViewResults?: () => void
}

export default function Gallery({ visitedIds, onStartAll, onViewResults }: Props) {
  return (
    <div className="gallery">
      <div className="gallery-header">
        <h1>展示室ガイド</h1>
        <p>10種類のダークパターンを順番に体験できます</p>
      </div>

      <div className="gallery-actions">
        <button className="btn-start-all" onClick={onStartAll}>
          {visitedIds.length > 0 ? '最初から体験し直す' : '体験スタート（第1展示室から）'}
        </button>
        {onViewResults && (
          <button className="btn-view-results" onClick={onViewResults}>
            診断結果を見る
          </button>
        )}
      </div>

      <div className="gallery-grid">
        {PATTERNS.map(pattern => (
          <div
            key={pattern.id}
            className={`exhibit-card ${visitedIds.includes(pattern.id) ? 'visited' : ''}`}
          >
            {visitedIds.includes(pattern.id) && (
              <span className="visited-badge">体験済み</span>
            )}
            <div className="exhibit-card-header">
              <span className="exhibit-room-label">{pattern.roomTitle}</span>
              <div className="difficulty-badge">
                {[1, 2, 3].map(n => (
                  <span key={n} className={`skull ${n <= pattern.difficulty ? 'active' : ''}`}>
                    💀
                  </span>
                ))}
              </div>
            </div>
            <div className="exhibit-card-title">{pattern.patternName}</div>
            <div className="exhibit-card-subtitle">{pattern.subtitle}</div>
            <div className="exhibit-card-desc">{pattern.description.slice(0, 80)}…</div>
          </div>
        ))}
      </div>
    </div>
  )
}
