import { useState } from 'react'
import type { ExhibitProps } from '../../types'

const RESULTS = [
  { id: 1, isAd: true, title: '転職なら【転職エース】 - 完全無料・最短3日で内定', url: 'tenkou-ace.example.jp', desc: '業界最大級の求人数。履歴書作成サポート付き。今すぐ無料登録！', adLabel: '広告' },
  { id: 2, isAd: true, title: 'おすすめ転職エージェント比較2024 | 転職プラス', url: 'tenshoku-plus.example.jp', desc: '厳選15社を徹底比較。あなたにぴったりのエージェントが見つかる。', adLabel: 'スポンサー' },
  { id: 3, isAd: false, title: '転職エージェントのおすすめ20選【2024年最新版】', url: 'career-media.example.jp', desc: '転職成功者500人へのアンケートをもとにランキング作成。各社の特徴・メリットを解説。', adLabel: null },
  { id: 4, isAd: true, title: '【転職相談無料】キャリア転職サポート｜転職成功率98%', url: 'career-support.example.jp', desc: 'プロのキャリアアドバイザーが二人三脚でサポート。完全成功報酬型。', adLabel: '広告' },
  { id: 5, isAd: false, title: '転職エージェントの選び方と失敗しないポイント - Wikipedia風', url: 'career-wiki.example.jp', desc: '転職エージェントの仕組み、手数料、向いている人・向いていない人を中立的に解説。', adLabel: null },
  { id: 6, isAd: false, title: 'エージェント不要？転職サイト直接応募のメリットとデメリット', url: 'job-direct.example.jp', desc: '転職エージェントを使わない転職活動の実態。体験談つき。', adLabel: null },
]

export default function Ex07DisguisedAds({ onComplete }: ExhibitProps) {
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [submitted, setSubmitted] = useState(false)
  const [fell, setFell] = useState(false)

  const toggle = (id: number) => {
    if (submitted) return
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const handleSubmit = () => {
    const adIds = new Set(RESULTS.filter(r => r.isAd).map(r => r.id))
    const missedAds = [...adIds].filter(id => !selected.has(id)).length
    const falsePositives = [...selected].filter(id => !adIds.has(id)).length
    const result = missedAds >= 2 || falsePositives >= 2
    setFell(result)
    setSubmitted(true)
  }

  const handleNext = () => {
    onComplete(fell)
  }

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">search.example.jp: 転職エージェント おすすめ</div>
      </div>

      <div style={{ fontFamily: 'sans-serif', padding: '16px 24px', maxWidth: '640px' }}>
        {!submitted && (
          <p style={{ fontSize: '13px', color: '#1a73e8', marginBottom: '12px', background: '#e8f0fe', padding: '8px 12px', borderRadius: '4px' }}>
            📌 「広告」と思うものをクリックして選択し、「判定する」を押してください
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {RESULTS.map((result) => {
            const isSelected = selected.has(result.id)
            const isCorrect = submitted && result.isAd
            const isWrong = submitted && !result.isAd && isSelected
            const isMissed = submitted && result.isAd && !isSelected

            return (
              <div
                key={result.id}
                onClick={() => toggle(result.id)}
                style={{
                  padding: '14px 0',
                  borderBottom: '1px solid #eee',
                  cursor: submitted ? 'default' : 'pointer',
                  background: submitted
                    ? (isCorrect && isSelected ? '#e8f5e9' : isWrong ? '#ffebee' : isMissed ? '#fff8e1' : 'transparent')
                    : isSelected ? '#e8f0fe' : 'transparent',
                  borderLeft: isSelected && !submitted ? '3px solid #1a73e8' : '3px solid transparent',
                  paddingLeft: isSelected && !submitted ? '8px' : '0',
                  transition: 'all 0.15s',
                  borderRadius: isSelected ? '0 4px 4px 0' : '0',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                  {result.adLabel && (
                    <span style={{
                      fontSize: '10px',
                      color: submitted ? (result.isAd ? '#2e7d32' : '#888') : '#aaa',
                      border: `1px solid ${submitted && result.isAd ? '#4caf50' : '#ccc'}`,
                      padding: '1px 4px',
                      borderRadius: '3px',
                      fontWeight: submitted && result.isAd ? 700 : 400,
                    }}>
                      {result.adLabel}
                    </span>
                  )}
                  <span style={{ fontSize: '11px', color: '#0d6c3e' }}>{result.url}</span>
                  {submitted && result.isAd && <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 700 }}>← 広告でした</span>}
                  {submitted && !result.isAd && isSelected && <span style={{ fontSize: '10px', color: '#c62828', fontWeight: 700 }}>← 広告ではありません</span>}
                  {submitted && result.isAd && !isSelected && <span style={{ fontSize: '10px', color: '#e65100', fontWeight: 700 }}>← 見逃した広告</span>}
                </div>
                <div style={{ fontSize: '16px', color: '#1a0dab', marginBottom: '2px', lineHeight: 1.3 }}>
                  {result.title}
                </div>
                <div style={{ fontSize: '13px', color: '#545454', lineHeight: 1.5 }}>
                  {result.desc}
                </div>
              </div>
            )
          })}
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected.size === 0}
            style={{
              marginTop: '16px',
              background: selected.size > 0 ? '#1a73e8' : '#ccc',
              color: '#fff',
              fontWeight: 700,
              fontSize: '14px',
              padding: '10px 28px',
              borderRadius: '4px',
              border: 'none',
              cursor: selected.size > 0 ? 'pointer' : 'not-allowed',
            }}
          >
            広告を判定する ({selected.size}件選択中)
          </button>
        ) : (
          <div style={{ marginTop: '16px' }}>
            <div style={{ background: '#f8f8f8', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '12px', fontSize: '13px', color: '#555', lineHeight: 1.7, marginBottom: '10px' }}>
              広告は1番・2番・4番の3件でした。「スポンサー」や薄いグレーの「広告」ラベルは見落としやすいよう意図的に設計されています。
            </div>
            <button
              onClick={handleNext}
              style={{ background: '#1a73e8', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '10px 28px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
            >
              解説を見る →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
