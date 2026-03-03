import { useState } from 'react'
import type { ExhibitProps } from '../../types'

type Step = 'product' | 'cart' | 'checkout' | 'done'

export default function Ex05HiddenCosts({ onComplete }: ExhibitProps) {
  const [step, setStep] = useState<Step>('product')
  const [noticed, setNoticed] = useState<boolean | null>(null)

  const basePrice = 1980
  const shipping = 550
  const serviceFee = 330
  const paymentFee = 198
  const total = basePrice + shipping + serviceFee + paymentFee

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">
          https://shop.example.jp/
          {step === 'product' ? 'item/2847' : step === 'cart' ? 'cart' : step === 'checkout' ? 'checkout' : 'complete'}
        </div>
      </div>

      <div style={{ fontFamily: 'sans-serif', padding: '24px', maxWidth: '560px' }}>
        {step === 'product' && (
          <>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <div style={{ width: '160px', height: '160px', background: '#e8e8f0', borderRadius: '8px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
                🎧
              </div>
              <div>
                <h2 style={{ fontSize: '18px', color: '#111', marginBottom: '8px' }}>ワイヤレスイヤホン Pro</h2>
                <p style={{ fontSize: '13px', color: '#888', marginBottom: '12px', lineHeight: 1.6 }}>
                  最大30時間再生・ノイズキャンセリング対応<br />
                  Bluetooth 5.3・IPX5防水
                </p>
                <div style={{ fontSize: '28px', fontWeight: 800, color: '#e53935', marginBottom: '4px' }}>
                  ¥{basePrice.toLocaleString()}
                </div>
                <p style={{ fontSize: '11px', color: '#aaa', marginBottom: '16px' }}>送料・手数料については次ページで確認</p>
                <button
                  onClick={() => setStep('cart')}
                  style={{ background: '#ff9800', color: '#fff', fontWeight: 700, fontSize: '15px', padding: '12px 28px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
                >
                  カートに追加
                </button>
              </div>
            </div>
          </>
        )}

        {step === 'cart' && (
          <>
            <h2 style={{ fontSize: '18px', color: '#111', marginBottom: '16px' }}>ショッピングカート</h2>
            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#e8e8f0', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🎧</div>
                  <div>
                    <p style={{ fontSize: '14px', color: '#111' }}>ワイヤレスイヤホン Pro</p>
                    <p style={{ fontSize: '12px', color: '#888' }}>数量: 1</p>
                  </div>
                </div>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#e53935' }}>¥{basePrice.toLocaleString()}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', marginBottom: '4px' }}>
              <span style={{ color: '#555' }}>小計</span>
              <span style={{ fontWeight: 700 }}>¥{basePrice.toLocaleString()}</span>
            </div>
            <p style={{ fontSize: '11px', color: '#bbb', marginBottom: '16px' }}>※送料・手数料は次のページで確認できます</p>
            <button
              onClick={() => setStep('checkout')}
              style={{ width: '100%', background: '#e53935', color: '#fff', fontWeight: 800, fontSize: '15px', padding: '14px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
            >
              レジに進む
            </button>
          </>
        )}

        {step === 'checkout' && (
          <>
            <h2 style={{ fontSize: '18px', color: '#111', marginBottom: '16px' }}>お支払い確認</h2>
            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
              {[
                { label: '商品代金', amount: basePrice },
                { label: '送料', amount: shipping },
                { label: 'サービス手数料', amount: serviceFee },
                { label: '決済手数料', amount: paymentFee },
              ].map((item, i) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: i < 3 ? '1px solid #f0f0f0' : 'none',
                    fontSize: i === 0 ? '15px' : '13px',
                    color: i === 0 ? '#111' : '#777',
                  }}
                >
                  <span>{item.label}</span>
                  <span>{i === 0 ? <strong>¥{item.amount.toLocaleString()}</strong> : `¥${item.amount.toLocaleString()}`}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', fontSize: '18px', fontWeight: 800, color: '#e53935', borderTop: '2px solid #eee', marginTop: '4px' }}>
                <span>合計</span>
                <span>¥{total.toLocaleString()}</span>
              </div>
            </div>

            {noticed === null && (
              <>
                <p style={{ fontSize: '13px', color: '#888', marginBottom: '12px' }}>金額の変化に気づきましたか？</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => { setNoticed(true); onComplete(false) }}
                    style={{ flex: 1, background: '#4caf50', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '12px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
                  >
                    気づいた！(¥{(total - basePrice).toLocaleString()}増えている)
                  </button>
                  <button
                    onClick={() => { setNoticed(false); onComplete(true) }}
                    style={{ flex: 1, background: '#ef5350', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '12px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
                  >
                    気づかなかった
                  </button>
                </div>
              </>
            )}

            {noticed !== null && (
              <div style={{
                background: noticed ? '#e8f5e9' : '#ffebee',
                border: `1px solid ${noticed ? '#4caf50' : '#ef5350'}`,
                borderRadius: '6px',
                padding: '12px',
                fontSize: '13px',
                color: '#555',
                lineHeight: 1.7,
              }}>
                {noticed
                  ? `商品代金¥${basePrice.toLocaleString()}が合計¥${total.toLocaleString()}に！送料・サービス料・決済手数料で¥${(total - basePrice).toLocaleString()}(+${Math.round((total - basePrice) / basePrice * 100)}%)増加していました。気づきましたね！`
                  : `商品代金¥${basePrice.toLocaleString()}が合計¥${total.toLocaleString()}に膨らんでいました。送料(¥${shipping})＋サービス手数料(¥${serviceFee})＋決済手数料(¥${paymentFee})で+${Math.round((total - basePrice) / basePrice * 100)}%の増加です。`}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
