import { useState } from 'react'
import type { ExhibitProps } from '../../types'

const QUESTIONS = [
  {
    id: 'q1',
    label: 'パートナー企業からのご案内メールを受け取らないことを希望しない',
    // checked=true means RECEIVING emails (double negative trap)
    correctIsChecked: false, // to NOT receive emails, you should UN-check this
    explanation: 'チェックを入れると「受け取らないことを希望しない」→つまり受け取りに同意。受け取りたくない場合は「チェックなし」が正解でした。',
  },
  {
    id: 'q2',
    label: '第三者へのデータ提供のオプトアウトを解除しない',
    // checked=true means opting OUT of optout = sharing data
    correctIsChecked: false, // to protect data, keep unchecked
    explanation: 'チェックを入れると「オプトアウトを解除しない」→2重否定でオプトアウト維持。データ提供を断るにはチェックなしが正解でした。',
  },
  {
    id: 'q3',
    label: 'プロモーション情報の受信を停止しない',
    // checked=true means NOT stopping = receiving promotions
    correctIsChecked: false, // to stop receiving, uncheck
    explanation: 'チェックを入れると「受信を停止しない」→プロモーションを受け取り続けることになります。停止するにはチェックなしが正解でした。',
  },
]

export default function Ex03TrickCheckbox({ onComplete }: ExhibitProps) {
  const [checks, setChecks] = useState<Record<string, boolean>>({ q1: true, q2: true, q3: true })
  const [submitted, setSubmitted] = useState(false)
  const [wrongCount, setWrongCount] = useState(0)

  const handleSubmit = () => {
    const count = QUESTIONS.filter(q => checks[q.id] !== q.correctIsChecked).length
    setWrongCount(count)
    setSubmitted(true)
  }

  const handleNext = () => {
    onComplete(wrongCount >= 2)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://member.example.jp/register</div>
      </div>

      <div style={{ padding: '32px 24px', fontFamily: 'sans-serif', maxWidth: '560px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '4px', color: '#111' }}>会員登録</h2>
        <p style={{ fontSize: '13px', color: '#888', marginBottom: '24px' }}>以下の設定を確認してください</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          {QUESTIONS.map((q) => (
            <label
              key={q.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                cursor: submitted ? 'default' : 'pointer',
                background: submitted
                  ? checks[q.id] === q.correctIsChecked ? '#e8f5e9' : '#ffebee'
                  : '#f9f9f9',
                padding: '12px',
                borderRadius: '6px',
                border: submitted
                  ? `1px solid ${checks[q.id] === q.correctIsChecked ? '#4caf50' : '#ef5350'}`
                  : '1px solid #e0e0e0',
                transition: 'all 0.3s',
              }}
            >
              <input
                type="checkbox"
                checked={checks[q.id]}
                onChange={e => !submitted && setChecks({ ...checks, [q.id]: e.target.checked })}
                style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
              />
              <div>
                <span style={{ fontSize: '13px', color: '#333', lineHeight: 1.6 }}>{q.label}</span>
                {submitted && (
                  <p style={{ fontSize: '12px', color: checks[q.id] === q.correctIsChecked ? '#2e7d32' : '#c62828', marginTop: '6px', lineHeight: 1.5 }}>
                    {checks[q.id] === q.correctIsChecked ? '✓ 正解' : '✗ ' + q.explanation}
                  </p>
                )}
              </div>
            </label>
          ))}
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            style={{
              background: '#1976d2',
              color: '#fff',
              fontWeight: 700,
              fontSize: '15px',
              padding: '12px 32px',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            登録する
          </button>
        ) : (
          <div>
            <div style={{ background: '#fff3e0', border: '1px solid #ff9800', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#555', lineHeight: 1.7, marginBottom: '12px' }}>
              <strong>結果：</strong>{wrongCount}個のチェックボックスを間違えました。
              全て「チェックなし」が正解でした。二重否定を巧みに使った典型的なトリックです。
            </div>
            <button
              onClick={handleNext}
              style={{ background: '#1976d2', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '10px 28px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
            >
              解説を見る →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
