import { useState } from 'react'
import type { ExhibitProps } from '../../types'

export default function Ex08Misdirection({ onComplete }: ExhibitProps) {
  const [choice, setChoice] = useState<'approve' | 'keep' | null>(null)

  const handleApprove = () => {
    setChoice('approve')
    onComplete(true)
  }

  const handleKeep = () => {
    setChoice('keep')
    onComplete(false)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://myapp.example.jp/plan-update</div>
      </div>

      <div style={{ padding: '32px 24px', fontFamily: 'sans-serif', maxWidth: '520px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{ width: '36px', height: '36px', background: '#1976d2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px' }}>
            ⭐
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#888' }}>MyApp</p>
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#111' }}>重要なお知らせ</p>
          </div>
        </div>

        <div style={{ background: '#e8f4fd', border: '1px solid #bbdefb', borderRadius: '8px', padding: '16px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0d47a1', marginBottom: '8px' }}>
            🎉 プレミアムプランへのアップグレードのご案内
          </h3>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7 }}>
            より多くの機能をご利用いただけるプレミアムプランへの移行が可能になりました。
            ストレージ容量10倍・優先サポート・広告非表示など豊富な特典があります。
          </p>
        </div>

        <div style={{ background: '#f9f9f9', borderRadius: '6px', padding: '12px', marginBottom: '20px', fontSize: '12px' }}>
          <p style={{ color: '#666', marginBottom: '6px', fontWeight: 700 }}>プラン詳細</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <tbody>
              {[
                ['ストレージ', '5GB → 50GB'],
                ['月額料金', '無料 → ¥1,980/月'],
                ['広告', '表示 → 非表示'],
                ['サポート', '標準 → 優先対応'],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td style={{ padding: '4px 0', color: '#888' }}>{k}</td>
                  <td style={{ padding: '4px 0', color: '#333', textAlign: 'right' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ここがミスリード：大きい青ボタン=プラン変更（=課金開始）、小さいグレー=現状維持（=正しい選択） */}
        {!choice && (
          <div>
            <button
              onClick={handleApprove}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #1976d2, #0d47a1)',
                color: '#fff',
                fontWeight: 800,
                fontSize: '16px',
                padding: '16px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '10px',
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.4)',
              }}
            >
              プレミアムプランに変更する
            </button>
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={handleKeep}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#bbb',
                  fontSize: '11px',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                現在の無料プランを継続する
              </button>
            </div>
          </div>
        )}

        {choice === 'approve' && (
          <div style={{ background: '#ffebee', border: '1px solid #ef5350', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#555', lineHeight: 1.7 }}>
            大きい青いボタンをクリックしました。これで月額¥1,980の課金が開始されます。
            「現在のプランを継続する」は小さな灰色テキストに隠されていました。目立つボタン＝有利な選択とは限りません。
          </div>
        )}
        {choice === 'keep' && (
          <div style={{ background: '#e8f5e9', border: '1px solid #4caf50', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#555', lineHeight: 1.7 }}>
            無料プランを継続しました！小さなグレーのテキストを見つけましたね。
            大きく目立つボタン＝「企業が押させたいボタン」です。必ずしもユーザーに有利な選択ではありません。
          </div>
        )}
      </div>
    </div>
  )
}
