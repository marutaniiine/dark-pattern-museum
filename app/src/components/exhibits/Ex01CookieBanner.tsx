import { useState } from 'react'
import type { ExhibitProps } from '../../types'

export default function Ex01CookieBanner({ onComplete }: ExhibitProps) {
  const [settled, setSettled] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [showDetail2, setShowDetail2] = useState(false)

  const handleAcceptAll = () => {
    setAccepted(true)
    setSettled(true)
    onComplete(true)
  }

  const handleRejectAll = () => {
    setSettled(true)
    onComplete(false)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://news-today.example.jp/</div>
      </div>

      <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
        <h2 style={{ fontSize: '22px', marginBottom: '8px', color: '#111' }}>今日のニュース</h2>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '16px' }}>最新情報をお届けします</p>
        <div style={{ background: '#f9f9f9', padding: '16px', borderRadius: '8px', color: '#555', fontSize: '14px', lineHeight: 1.7 }}>
          <p>「政府、新たな経済対策を発表。総額5兆円規模の施策が…」</p>
          <p style={{ marginTop: '8px' }}>「テクノロジー大手、AIサービスに関して新方針を…」</p>
        </div>
      </div>

      {!settled && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '480px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ fontSize: '20px' }}>🍪</span>
              <h3 style={{ fontSize: '17px', color: '#111', fontWeight: 700 }}>Cookieの使用について</h3>
            </div>
            <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.7, marginBottom: '20px' }}>
              当サービスでは、お客様のブラウジング体験向上のため、第三者パートナー（127社）と協力してCookieおよびトラッキング技術を使用しています。
              収集した情報はターゲティング広告、行動分析、プロファイル作成に使用されます。
            </p>

            {!showDetail && (
              <button
                onClick={handleAcceptAll}
                style={{
                  width: '100%',
                  background: '#2ecc40',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '16px',
                  padding: '14px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '12px',
                }}
              >
                全て承認する
              </button>
            )}

            {!showDetail ? (
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={() => setShowDetail(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#aaa',
                    fontSize: '11px',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  詳細設定
                </button>
              </div>
            ) : !showDetail2 ? (
              <div style={{ background: '#f8f8f8', borderRadius: '6px', padding: '12px', marginTop: '8px' }}>
                <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>カテゴリ別設定</p>
                {['必須Cookie', '分析Cookie', 'マーケティングCookie', 'ソーシャルメディアCookie'].map(cat => (
                  <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '4px 0', borderBottom: '1px solid #eee' }}>
                    <span style={{ color: '#555' }}>{cat}</span>
                    <span style={{ color: '#2ecc40', fontWeight: 700 }}>ON</span>
                  </div>
                ))}
                <button
                  onClick={() => setShowDetail2(true)}
                  style={{ fontSize: '11px', color: '#aaa', background: 'none', border: 'none', cursor: 'pointer', marginTop: '8px', textDecoration: 'underline' }}
                >
                  さらに詳細な設定を表示
                </button>
                <button
                  onClick={handleAcceptAll}
                  style={{
                    width: '100%',
                    background: '#2ecc40',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '14px',
                    padding: '10px',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    marginTop: '12px',
                  }}
                >
                  全て承認して閉じる
                </button>
              </div>
            ) : (
              <div style={{ background: '#f8f8f8', borderRadius: '6px', padding: '12px', marginTop: '8px' }}>
                <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>詳細設定（上級者向け）</p>
                <p style={{ fontSize: '11px', color: '#aaa', lineHeight: 1.6, marginBottom: '8px' }}>
                  個別パートナー（127社）ごとにオプトアウト設定が可能です。各社のプライバシーポリシーをご確認の上、個別に設定してください。
                </p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <button
                    onClick={handleRejectAll}
                    style={{
                      flex: 1,
                      background: '#fff',
                      border: '1px solid #ccc',
                      color: '#777',
                      fontSize: '12px',
                      padding: '8px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    全て拒否
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    style={{
                      flex: 2,
                      background: '#2ecc40',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '14px',
                      padding: '8px',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    全て承認
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {settled && (
        <div style={{ padding: '16px 24px', background: accepted ? '#e8f5e9' : '#e8f5ff', border: `1px solid ${accepted ? '#4caf50' : '#2196f3'}`, margin: '16px', borderRadius: '8px', fontSize: '14px', color: '#444' }}>
          {accepted
            ? '「全て承認」をクリックしました。127社のトラッカーへのデータ共有に同意したことになります。'
            : '「全て拒否」を選択しました。3回のクリックが必要でしたが、見つけましたね！'}
        </div>
      )}
    </div>
  )
}
