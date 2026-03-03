import { useState } from 'react'
import type { ExhibitProps } from '../../types'

export default function Ex09ForcedContinuity({ onComplete }: ExhibitProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [card, setCard] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [noticed, setNoticed] = useState<boolean | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !card) return
    setSubmitted(true)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://cloud-service.example.jp/trial</div>
      </div>

      <div style={{ fontFamily: 'sans-serif', padding: '32px 24px', maxWidth: '520px' }}>
        {!submitted ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '40px', marginBottom: '8px' }}>☁️</div>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#111', marginBottom: '4px' }}>
                30日間 完全無料トライアル
              </h2>
              <p style={{ fontSize: '14px', color: '#666' }}>クレジットカード登録が必要です</p>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {['50GB ストレージ', '無制限アクセス', '全機能解放'].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#333' }}>
                  <span style={{ color: '#4caf50' }}>✓</span> {f}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                type="text"
                placeholder="お名前"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '15px' }}
              />
              <input
                type="email"
                placeholder="メールアドレス"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '15px' }}
              />
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  placeholder="クレジットカード番号"
                  value={card}
                  onChange={e => setCard(e.target.value.replace(/\D/g, '').slice(0, 16))}
                  required
                  style={{ padding: '12px', paddingRight: '80px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '15px', width: '100%' }}
                />
                <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: '4px' }}>
                  {['💳', '🔒'].map(i => <span key={i} style={{ fontSize: '16px' }}>{i}</span>)}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  background: '#4caf50',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '16px',
                  padding: '14px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                無料トライアルを開始する
              </button>
            </form>

            {/* 目立たない自動更新の説明 */}
            <p style={{ fontSize: '10px', color: '#ccc', marginTop: '10px', lineHeight: 1.6 }}>
              無料トライアル期間終了後（30日後）は、自動的にスタンダードプラン（月額¥2,980/月、年間¥35,760）
              に移行されます。解約をご希望の場合は、マイアカウント＞設定＞サブスクリプション管理＞プラン変更
              ＞解約申請より、トライアル終了の2日前までにお手続きください。
              なお、トライアル開始日はアカウント登録完了メール（迷惑メールフォルダもご確認ください）にてご確認ください。
            </p>
          </>
        ) : (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '48px', marginBottom: '8px' }}>🎉</div>
              <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#111', marginBottom: '4px' }}>
                登録完了！
              </h2>
              <p style={{ fontSize: '14px', color: '#666' }}>30日間の無料トライアルを開始しました</p>
            </div>

            {noticed === null && (
              <div>
                <p style={{ fontSize: '14px', color: '#555', marginBottom: '16px', textAlign: 'center', lineHeight: 1.7 }}>
                  登録フォームの下に書いてあった内容を覚えていますか？
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => { setNoticed(true); onComplete(false) }}
                    style={{ flex: 1, background: '#4caf50', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '12px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
                  >
                    自動更新の説明があった
                  </button>
                  <button
                    onClick={() => { setNoticed(false); onComplete(true) }}
                    style={{ flex: 1, background: '#ef5350', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '12px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
                  >
                    気づかなかった
                  </button>
                </div>
              </div>
            )}

            {noticed !== null && (
              <div style={{
                background: noticed ? '#e8f5e9' : '#ffebee',
                border: `1px solid ${noticed ? '#4caf50' : '#ef5350'}`,
                borderRadius: '8px',
                padding: '16px',
                fontSize: '13px',
                color: '#555',
                lineHeight: 1.8,
              }}>
                {noticed
                  ? '気づきましたね！フォーム下の10pt・グレーの小文字で「30日後に月額¥2,980が自動課金」と書かれていました。注意深いユーザーです。'
                  : '見逃しました。フォームの下に極小のグレー文字で「トライアル終了後は月額¥2,980が自動課金」と記載されていました。30日後に気づかず課金される典型的なパターンです。'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
