import { PATTERNS } from '../data'
import type { ExhibitResult } from '../types'

interface Props {
  results: ExhibitResult[]
  onRetry: () => void
  onGallery: () => void
}

const DIAGNOSES = [
  {
    maxFell: 2,
    label: 'ダークパターン探偵',
    color: '#52c07f',
    desc: '素晴らしい！ほとんどのダークパターンを見破りました。デジタルリテラシーが非常に高いです。',
  },
  {
    maxFell: 4,
    label: 'セキュリティ意識高め',
    color: '#7eb8e0',
    desc: 'かなり注意深いユーザーです。一部引っかかりましたが、多くのパターンを見破っています。',
  },
  {
    maxFell: 6,
    label: '平均的なユーザー',
    color: '#c9a227',
    desc: '半数程度に引っかかりました。これは世界平均です。この経験を活かして身を守りましょう。',
  },
  {
    maxFell: 8,
    label: 'ダークパターンの標的',
    color: '#e07a52',
    desc: '多くのパターンに引っかかりました。でも、体験したことで今後は気づきやすくなります。',
  },
  {
    maxFell: 10,
    label: 'デジタル詐欺師の恰好の餌食',
    color: '#e05252',
    desc: 'ほとんどに引っかかりました。でもご安心を——これは教育目的のデモです。今日から意識を変えましょう！',
  },
]

export default function Results({ results, onRetry, onGallery }: Props) {
  const fellCount = results.filter(r => r.fellForIt).length
  const survivedCount = results.length - fellCount

  const diagnosis = DIAGNOSES.find(d => fellCount <= d.maxFell) ?? DIAGNOSES[4]

  return (
    <div className="results">
      <div className="results-header">
        <h1 className="results-title">ダークパターン耐性診断</h1>
        <span className="results-score-display" style={{ color: diagnosis.color }}>
          {survivedCount}<span style={{ fontSize: '0.4em', color: '#7a7a9a' }}>/{results.length}</span>
        </span>
        <div className="results-diagnosis">{diagnosis.label}</div>
        <p className="results-diagnosis-desc">{diagnosis.desc}</p>
      </div>

      <div className="results-list">
        {results.map(r => {
          const pattern = PATTERNS.find(p => p.id === r.patternId)!
          return (
            <div key={r.patternId} className={`result-item ${r.fellForIt ? 'fell' : 'survived'}`}>
              <span className="result-indicator">{r.fellForIt ? '😵' : '🎯'}</span>
              <span className="result-item-name">{pattern.patternName}</span>
              <span className="result-item-verdict">
                {r.fellForIt ? '引っかかった' : '見破った'}
              </span>
            </div>
          )
        })}
      </div>

      <div className="results-actions">
        <button className="btn-retry" onClick={onRetry}>もう一度挑戦</button>
        <button className="btn-gallery" onClick={onGallery}>展示室一覧へ</button>
      </div>
    </div>
  )
}
