import type { PatternInfo } from '../types'

interface Props {
  pattern: PatternInfo
  fellForIt: boolean
  onNext: () => void
  isLast: boolean
}

export default function Reveal({ pattern, fellForIt, onNext, isLast }: Props) {
  return (
    <div className="reveal">
      <div className="reveal-verdict">
        <span className="reveal-verdict-icon">{fellForIt ? '😵' : '🎯'}</span>
        {fellForIt ? (
          <div className="reveal-verdict-fell">引っかかりました！</div>
        ) : (
          <div className="reveal-verdict-survived">見破りました！</div>
        )}
        <p className="reveal-verdict-sub">
          {fellForIt
            ? 'これは意図的に設計された罠でした。でも、気づけたことが大切です。'
            : 'さすがです。ダークパターンを見抜くスキルがあります。'}
        </p>
      </div>

      <div className="reveal-pattern-name">
        <h2>{pattern.patternName}</h2>
        <p>{pattern.subtitle}</p>
      </div>

      <div className="reveal-section">
        <h3>このパターンとは</h3>
        <p>{pattern.description}</p>
      </div>

      <div className="reveal-section">
        <h3>どうやって騙すのか</h3>
        <p>{pattern.mechanism}</p>
      </div>

      <div className="reveal-section">
        <h3>実際の事例</h3>
        <div className="reveal-examples">
          {pattern.realExamples.map((ex, i) => (
            <div key={i} className="reveal-example">{ex}</div>
          ))}
        </div>
      </div>

      <div className="reveal-section">
        <h3>法的問題</h3>
        <div className="reveal-legal">{pattern.legalNotes}</div>
      </div>

      <div className="reveal-section">
        <h3>見破るための対策</h3>
        <div className="reveal-tips">
          {pattern.avoidTips.map((tip, i) => (
            <div key={i} className="reveal-tip">{tip}</div>
          ))}
        </div>
      </div>

      <button className="btn-next" onClick={onNext}>
        {isLast ? '診断結果を見る →' : '次の展示室へ →'}
      </button>
    </div>
  )
}
