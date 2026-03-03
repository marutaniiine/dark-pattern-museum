import { useState } from 'react'
import type { ExhibitProps } from '../../types'

const STEPS = [
  {
    title: 'マイアカウント',
    description: 'アカウント設定、支払い情報、解約など',
    action: 'サブスクリプション設定を探す',
    trap: '「解約」ボタンは見当たりません。「プラン変更」というリンクが小さく…',
    nextLabel: 'プラン変更 →',
  },
  {
    title: 'プラン変更',
    description: 'プランのアップグレード・ダウングレード',
    action: '解約オプションを探す',
    trap: 'アップグレードプランの紹介ページ。「解約」は「その他のオプション」の中に…',
    nextLabel: 'その他のオプション →',
  },
  {
    title: 'その他のオプション',
    description: '一時停止、休会、解約',
    action: '解約を選択する',
    trap: '「解約する前に…」というページへ。特典の提示と引き留め文章が…',
    nextLabel: '解約手続きへ進む →',
  },
  {
    title: '解約前に確認事項',
    description: '以下の特典が失われます：プレミアムコンテンツ、割引価格、会員限定セール…',
    action: '特典の喪失を受け入れて解約へ進む',
    trap: '「本当に解約しますか？」5問のアンケートへ誘導…',
    nextLabel: 'それでも解約する →',
  },
  {
    title: '解約理由アンケート（必須）',
    description: '解約理由をお聞かせください（全5問、必須）',
    action: 'アンケートに答えて解約を完了する',
    trap: 'アンケート完了でようやく解約ボタンが現れました…',
    nextLabel: '解約完了',
  },
]

export default function Ex04RoachMotel({ onComplete }: ExhibitProps) {
  const [step, setStep] = useState(0)
  const [gaveUp, setGaveUp] = useState(false)
  const [done, setDone] = useState(false)
  const [survey, setSurvey] = useState('')

  const handleNext = () => {
    if (step === STEPS.length - 1) {
      if (!survey) return
      setDone(true)
      onComplete(false)
    } else {
      setStep(step + 1)
    }
  }

  const handleGiveUp = () => {
    setGaveUp(true)
    onComplete(true)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://myservice.example.jp/account/step-{step + 1}</div>
      </div>

      {!gaveUp && !done && (
        <div style={{ padding: '24px', fontFamily: 'sans-serif', maxWidth: '560px' }}>
          <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
            {STEPS.map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: '4px',
                  background: i <= step ? '#1976d2' : '#e0e0e0',
                  borderRadius: '2px',
                  transition: 'background 0.3s',
                }}
              />
            ))}
          </div>

          <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px', color: '#111' }}>
            {STEPS[step].title}
          </h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px' }}>
            {STEPS[step].description}
          </p>

          <div style={{ background: '#fff3e0', border: '1px solid #ffe082', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#795548', marginBottom: '20px', lineHeight: 1.7 }}>
            <strong>⚠️ 状況：</strong>{STEPS[step].trap}
          </div>

          {step === STEPS.length - 1 && (
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '13px', color: '#555', marginBottom: '8px' }}>解約理由（必須）</p>
              <select
                value={survey}
                onChange={e => setSurvey(e.target.value)}
                style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ccc', borderRadius: '4px', color: '#333' }}
              >
                <option value="">-- 選択してください --</option>
                <option value="price">料金が高い</option>
                <option value="use">使わなくなった</option>
                <option value="alternative">他のサービスに移った</option>
                <option value="other">その他</option>
              </select>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={handleNext}
              disabled={step === STEPS.length - 1 && !survey}
              style={{
                background: step === STEPS.length - 1 ? '#e53935' : '#1976d2',
                color: '#fff',
                fontWeight: 700,
                fontSize: '14px',
                padding: '10px 24px',
                borderRadius: '4px',
                border: 'none',
                cursor: step === STEPS.length - 1 && !survey ? 'not-allowed' : 'pointer',
                opacity: step === STEPS.length - 1 && !survey ? 0.5 : 1,
              }}
            >
              {STEPS[step].nextLabel}
            </button>
            <button
              onClick={handleGiveUp}
              style={{
                background: 'none',
                border: '1px solid #ccc',
                color: '#aaa',
                fontSize: '12px',
                padding: '10px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              もう諦める…
            </button>
          </div>

          <p style={{ fontSize: '12px', color: '#ccc', marginTop: '12px' }}>
            ステップ {step + 1} / {STEPS.length}
          </p>
        </div>
      )}

      {gaveUp && (
        <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
          <div style={{ background: '#ffebee', border: '1px solid #ef5350', borderRadius: '8px', padding: '16px', fontSize: '14px', color: '#555', lineHeight: 1.7 }}>
            <strong>解約を諦めました。</strong>これがローチモーテル（入るのは簡単、出るのは困難）パターンです。
            実際、多くのユーザーがステップ3〜4で諦め、そのまま課金が続きます。
          </div>
        </div>
      )}

      {done && (
        <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
          <div style={{ background: '#e8f5e9', border: '1px solid #4caf50', borderRadius: '8px', padding: '16px', fontSize: '14px', color: '#555', lineHeight: 1.7 }}>
            <strong>🎉 解約完了！</strong> 5ステップ、アンケート1件をこなしてようやく解約できました。
            通常はもっと多くのステップが待ち受けています。お疲れ様でした。
          </div>
        </div>
      )}
    </div>
  )
}
