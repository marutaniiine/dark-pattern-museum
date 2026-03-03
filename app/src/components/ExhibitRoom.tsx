import { useState } from 'react'
import { PATTERNS } from '../data'
import Reveal from './Reveal'
import Ex01 from './exhibits/Ex01CookieBanner'
import Ex02 from './exhibits/Ex02Confirmshaming'
import Ex03 from './exhibits/Ex03TrickCheckbox'
import Ex04 from './exhibits/Ex04RoachMotel'
import Ex05 from './exhibits/Ex05HiddenCosts'
import Ex06 from './exhibits/Ex06FakeUrgency'
import Ex07 from './exhibits/Ex07DisguisedAds'
import Ex08 from './exhibits/Ex08Misdirection'
import Ex09 from './exhibits/Ex09ForcedContinuity'
import Ex10 from './exhibits/Ex10PrivacyZuckering'

const EXHIBITS = [Ex01, Ex02, Ex03, Ex04, Ex05, Ex06, Ex07, Ex08, Ex09, Ex10]

type Phase = 'intro' | 'demo' | 'reveal'

interface Props {
  exhibitIndex: number
  totalExhibits: number
  onComplete: (fellForIt: boolean) => void
  onExit: () => void
}

export default function ExhibitRoom({ exhibitIndex, totalExhibits, onComplete, onExit }: Props) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [fellForIt, setFellForIt] = useState(false)

  const pattern = PATTERNS[exhibitIndex]
  const ExhibitComponent = EXHIBITS[exhibitIndex]

  const handleDemoComplete = (fell: boolean) => {
    setFellForIt(fell)
    setPhase('reveal')
  }

  const handleNext = () => {
    onComplete(fellForIt)
    setPhase('intro')
  }

  const progressPct = ((exhibitIndex + (phase === 'reveal' ? 1 : 0)) / totalExhibits) * 100

  return (
    <div className="exhibit-room">
      <div className="exhibit-nav">
        <button className="btn-back" onClick={onExit}>← ギャラリー</button>
        <span className="exhibit-nav-title">{pattern.roomTitle}：{pattern.patternName}</span>
        <span className="exhibit-progress">{exhibitIndex + 1} / {totalExhibits}</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {phase === 'intro' && (
        <div className="exhibit-intro">
          <div className="exhibit-intro-room">{pattern.roomTitle}</div>
          <h1 className="exhibit-intro-title">{pattern.patternName}</h1>
          <p className="exhibit-intro-subtitle">{pattern.subtitle}</p>
          <div className="exhibit-intro-difficulty">
            <span className="difficulty-label">見破り難度：</span>
            {[1, 2, 3].map(n => (
              <span key={n} className={`skull ${n <= pattern.difficulty ? 'active' : ''}`}>💀</span>
            ))}
          </div>
          <div className="exhibit-intro-note">
            ⚠️ 教育目的のデモです。実際の個人情報・決済情報は一切取得しません。
            <br />普段通りに操作してみてください。
          </div>
          <button className="btn-start-exhibit" onClick={() => setPhase('demo')}>
            体験を開始する
          </button>
        </div>
      )}

      {phase === 'demo' && (
        <div className="exhibit-demo">
          <div className="demo-banner">
            ⚠️ 教育目的デモ — 実際の情報は取得されません
          </div>
          <div className="demo-content">
            <ExhibitComponent onComplete={handleDemoComplete} />
          </div>
        </div>
      )}

      {phase === 'reveal' && (
        <Reveal
          pattern={pattern}
          fellForIt={fellForIt}
          onNext={handleNext}
          isLast={exhibitIndex === totalExhibits - 1}
        />
      )}
    </div>
  )
}
