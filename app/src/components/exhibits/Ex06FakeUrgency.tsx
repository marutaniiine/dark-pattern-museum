import { useState, useEffect } from 'react'
import type { ExhibitProps } from '../../types'

export default function Ex06FakeUrgency({ onComplete }: ExhibitProps) {
  const [seconds, setSeconds] = useState(599) // 9分59秒
  const [stock, setStock] = useState(3)
  const [viewers, setViewers] = useState(14)
  const [clicked, setClicked] = useState<'buy' | 'wait' | null>(null)

  useEffect(() => {
    if (clicked) return
    let tick = 0
    const id = setInterval(() => {
      tick += 1
      setSeconds(s => (s > 0 ? s - 1 : 599)) // 0になるとリセット！
      if (tick % 7 === 0) setStock(s => (s > 1 ? s - 1 : 3))
      if (tick % 11 === 0) setStock(s => s + 1)
      if (tick % 5 === 0) setViewers(v => Math.max(8, Math.min(23, v + Math.floor(Math.random() * 5) - 2)))
    }, 1000)
    return () => clearInterval(id)
  }, [clicked])

  const handleBuy = () => {
    setClicked('buy')
    onComplete(true)
  }

  const handleWait = () => {
    setClicked('wait')
    onComplete(false)
  }

  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://flash-sale.example.jp/watch-7291</div>
      </div>

      <div style={{ fontFamily: 'sans-serif', padding: '24px', maxWidth: '560px' }}>
        <div style={{ background: '#fff3e0', border: '1px solid #ff9800', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', color: '#e65100', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          🔥 フラッシュセール実施中！期間限定価格
        </div>

        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ width: '140px', height: '140px', background: 'linear-gradient(135deg, #e8e0f0, #d0c8e8)', borderRadius: '8px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
            ⌚
          </div>
          <div>
            <h2 style={{ fontSize: '17px', color: '#111', marginBottom: '6px' }}>スマートウォッチ X9</h2>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '12px', lineHeight: 1.6 }}>健康管理・GPS・防水対応</p>
            <div style={{ marginBottom: '4px' }}>
              <span style={{ fontSize: '13px', color: '#aaa', textDecoration: 'line-through', marginRight: '8px' }}>¥39,800</span>
              <span style={{ fontSize: '26px', fontWeight: 800, color: '#e53935' }}>¥19,800</span>
            </div>
            <p style={{ fontSize: '11px', color: '#e53935', fontWeight: 700, marginBottom: '12px' }}>50%OFF！</p>

            {/* 偽の緊急性UI */}
            <div style={{ background: '#fff3e0', border: '1px solid #ffe082', borderRadius: '6px', padding: '10px 12px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px', color: '#e65100' }}>⏰ セール終了まで</span>
              </div>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span style={{
                  background: '#e53935',
                  color: '#fff',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontWeight: 800,
                  fontSize: '20px',
                  minWidth: '40px',
                  textAlign: 'center',
                }}>
                  {String(mins).padStart(2, '0')}
                </span>
                <span style={{ color: '#e53935', fontWeight: 800 }}>:</span>
                <span style={{
                  background: '#e53935',
                  color: '#fff',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontWeight: 800,
                  fontSize: '20px',
                  minWidth: '40px',
                  textAlign: 'center',
                }}>
                  {String(secs).padStart(2, '0')}
                </span>
              </div>
              {seconds > 590 && !clicked && (
                <p style={{ fontSize: '10px', color: '#aaa', marginTop: '4px' }}>※タイマーがリセットされているのに気づきましたか？</p>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#888', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span style={{ color: stock <= 2 ? '#e53935' : '#ff9800', fontWeight: 700 }}>
                📦 残り{stock}個
              </span>
              <span>👀 現在{viewers}人が閲覧中</span>
            </div>
          </div>
        </div>

        {!clicked && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={handleBuy}
              style={{ flex: 2, minWidth: '160px', background: '#e53935', color: '#fff', fontWeight: 800, fontSize: '15px', padding: '14px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
            >
              今すぐ購入する
            </button>
            <button
              onClick={handleWait}
              style={{ flex: 1, minWidth: '100px', background: '#fff', border: '1px solid #ccc', color: '#888', fontSize: '13px', padding: '14px', borderRadius: '4px', cursor: 'pointer' }}
            >
              よく考える
            </button>
          </div>
        )}

        {clicked === 'buy' && (
          <div style={{ background: '#ffebee', border: '1px solid #ef5350', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#555', lineHeight: 1.7 }}>
            「今すぐ購入」を選択しました。タイマーは実は何度もリセットされており、在庫数も変動していました。このセールは明日も続いています。
          </div>
        )}
        {clicked === 'wait' && (
          <div style={{ background: '#e8f5e9', border: '1px solid #4caf50', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#555', lineHeight: 1.7 }}>
            冷静に判断しました！タイマーのリセット・在庫数の変動に気づけましたか？「残り{stock}個」「{viewers}人閲覧中」はどちらも演出です。
          </div>
        )}
      </div>
    </div>
  )
}
