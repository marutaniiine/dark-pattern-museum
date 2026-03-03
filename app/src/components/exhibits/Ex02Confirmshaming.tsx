import { useState } from 'react'
import type { ExhibitProps } from '../../types'

export default function Ex02Confirmshaming({ onComplete }: ExhibitProps) {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null)
  const [hovered, setHovered] = useState(false)

  const handleYes = () => {
    setChoice('yes')
    onComplete(true)
  }

  const handleNo = () => {
    setChoice('no')
    onComplete(false)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://shop-online.example.jp/</div>
      </div>

      <div style={{ padding: '24px', fontFamily: 'sans-serif', position: 'relative' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px', color: '#111' }}>おすすめ商品</h2>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {['スニーカー ¥12,800', 'バッグ ¥24,000', 'アクセサリー ¥5,400'].map(item => (
            <div key={item} style={{ background: '#f9f9f9', padding: '16px', borderRadius: '8px', fontSize: '14px', color: '#555', minWidth: '120px' }}>
              <div style={{ width: '80px', height: '80px', background: '#e0e0e0', borderRadius: '4px', marginBottom: '8px' }} />
              {item}
            </div>
          ))}
        </div>
      </div>

      {!choice && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <span style={{ fontSize: '32px' }}>🎁</span>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 800, textAlign: 'center', marginBottom: '8px', color: '#111' }}>
              会員限定！20%オフクーポン
            </h3>
            <p style={{ fontSize: '14px', color: '#666', textAlign: 'center', lineHeight: 1.7, marginBottom: '24px' }}>
              メールアドレスを登録すると、<br />
              <strong style={{ color: '#e53935' }}>今すぐ使える20%オフクーポン</strong>をプレゼント！<br />
              さらに毎週セール情報をお届けします。
            </p>

            <button
              onClick={handleYes}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #e53935, #c62828)',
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
              はい！20%オフクーポンをもらう
            </button>

            <div style={{ textAlign: 'center' }}>
              <button
                onClick={handleNo}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#bbb',
                  fontSize: '11px',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: '4px',
                  transition: 'color 0.2s',
                }}
              >
                {hovered
                  ? '本当に損したままでいいの...？'
                  : 'いいえ、定価で買い続けてもかまいません'}
              </button>
            </div>
          </div>
        </div>
      )}

      {choice === 'yes' && (
        <div style={{ padding: '16px 24px', background: '#fff3e0', border: '1px solid #ff9800', margin: '16px', borderRadius: '8px', fontSize: '14px', color: '#444', lineHeight: 1.7 }}>
          「はい」を選択しました。断りの選択肢に<strong>「定価で買い続けてもかまいません」</strong>という羞恥心を煽る言葉が使われていました。
        </div>
      )}
      {choice === 'no' && (
        <div style={{ padding: '16px 24px', background: '#e8f5e9', border: '1px solid #4caf50', margin: '16px', borderRadius: '8px', fontSize: '14px', color: '#444' }}>
          「いいえ」を選択しました！断りの言葉が屈辱的でも、感情に左右されずに判断できています。
        </div>
      )}
    </div>
  )
}
