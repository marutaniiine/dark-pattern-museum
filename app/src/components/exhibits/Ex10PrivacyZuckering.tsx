import { useState } from 'react'
import type { ExhibitProps } from '../../types'

type MenuPath = 'root' | 'settings' | 'privacy' | 'sharing' | 'advanced'

interface Setting {
  id: string
  label: string
  current: string
  safe: string
}

const INITIAL_SETTINGS: Setting[] = [
  { id: 'profile', label: 'プロフィール公開範囲', current: '全員に公開', safe: '自分のみ' },
  { id: 'email', label: 'メールアドレスの表示', current: '全員に公開', safe: '非公開' },
  { id: 'posts', label: '投稿の公開範囲', current: '全員に公開', safe: 'フォロワーのみ' },
  { id: 'location', label: '位置情報の共有', current: '有効', safe: '無効' },
  { id: 'activity', label: 'アクティビティの追跡', current: '有効', safe: '無効' },
  { id: 'search', label: '検索結果への表示', current: '許可', safe: '非許可' },
  { id: 'ads', label: 'パーソナライズ広告', current: '有効', safe: '無効' },
  { id: 'thirdparty', label: '第三者へのデータ提供', current: '同意済み', safe: '拒否' },
]

export default function Ex10PrivacyZuckering({ onComplete }: ExhibitProps) {
  const [menu, setMenu] = useState<MenuPath>('root')
  const [settings, setSettings] = useState<Setting[]>(INITIAL_SETTINGS)
  const [done, setDone] = useState(false)
  const [clicks, setClicks] = useState(0)

  const safeCount = settings.filter(s => s.current === s.safe).length

  const updateSetting = (id: string) => {
    setSettings(prev => prev.map(s =>
      s.id === id ? { ...s, current: s.safe } : s
    ))
    setClicks(c => c + 1)
  }

  const handleDone = () => {
    setDone(true)
    onComplete(safeCount < 5)
  }

  const MenuButton = ({ label, path, back }: { label: string; path?: MenuPath; back?: boolean }) => (
    <button
      onClick={() => {
        if (path) setMenu(path)
      }}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        background: 'none',
        border: 'none',
        borderBottom: '1px solid #f0f0f0',
        padding: '14px 0',
        fontSize: '14px',
        color: back ? '#1976d2' : '#333',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      <span>{back ? '← ' : ''}{label}</span>
      {!back && <span style={{ color: '#bbb', fontSize: '16px' }}>›</span>}
    </button>
  )

  return (
    <div className="fake-browser">
      <div className="fake-browser-bar">
        <div className="fake-browser-dots">
          <div className="dot red" /><div className="dot yellow" /><div className="dot green" />
        </div>
        <div className="fake-url">https://social.example.jp/settings</div>
      </div>

      <div style={{ fontFamily: 'sans-serif', maxWidth: '400px', minHeight: '500px' }}>
        {/* ヘッダー */}
        <div style={{ background: '#3b5998', color: '#fff', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          {menu !== 'root' && (
            <button
              onClick={() => setMenu(menu === 'advanced' || menu === 'sharing' ? 'privacy' : menu === 'privacy' ? 'settings' : 'root')}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '18px', padding: '0' }}
            >
              ←
            </button>
          )}
          <span style={{ fontWeight: 700, fontSize: '16px' }}>
            {menu === 'root' ? 'アカウント' : menu === 'settings' ? '設定' : menu === 'privacy' ? 'プライバシー' : menu === 'sharing' ? '共有設定' : '詳細設定'}
          </span>
        </div>

        <div style={{ padding: '0 16px' }}>
          {menu === 'root' && (
            <>
              <div style={{ padding: '12px 0', fontSize: '14px', color: '#888' }}>ようこそ、田中太郎さん</div>
              <MenuButton label="プロフィール編集" path="root" />
              <MenuButton label="通知" path="root" />
              <MenuButton label="設定" path="settings" />
              <MenuButton label="ヘルプとサポート" path="root" />
              <MenuButton label="ログアウト" path="root" />
            </>
          )}

          {menu === 'settings' && (
            <>
              <MenuButton label="アカウント情報" path="settings" />
              <MenuButton label="セキュリティとログイン" path="settings" />
              <MenuButton label="プライバシー設定" path="privacy" />
              <MenuButton label="お支払い情報" path="settings" />
              <MenuButton label="言語と地域" path="settings" />
            </>
          )}

          {menu === 'privacy' && (
            <>
              <MenuButton label="情報共有とオフサイトアクティビティ" path="sharing" />
              <MenuButton label="顔認識" path="privacy" />
              <MenuButton label="プロフィールとタグ付け" path="advanced" />
              <MenuButton label="詳細プライバシー設定" path="advanced" />
            </>
          )}

          {(menu === 'sharing' || menu === 'advanced') && (
            <div>
              {settings.map(s => (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid #f0f0f0',
                  }}
                >
                  <div>
                    <p style={{ fontSize: '14px', color: '#333', marginBottom: '2px' }}>{s.label}</p>
                    <p style={{
                      fontSize: '12px',
                      color: s.current === s.safe ? '#4caf50' : '#f44336',
                      fontWeight: 700,
                    }}>
                      {s.current}
                    </p>
                  </div>
                  {s.current !== s.safe && (
                    <button
                      onClick={() => updateSetting(s.id)}
                      style={{
                        background: '#f44336',
                        color: '#fff',
                        fontSize: '11px',
                        padding: '4px 10px',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      変更
                    </button>
                  )}
                  {s.current === s.safe && (
                    <span style={{ fontSize: '12px', color: '#4caf50', fontWeight: 700 }}>✓ 保護済み</span>
                  )}
                </div>
              ))}

              {!done && (
                <button
                  onClick={handleDone}
                  style={{
                    marginTop: '16px',
                    marginBottom: '16px',
                    width: '100%',
                    background: '#3b5998',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '14px',
                    padding: '12px',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  設定を保存して終了 ({safeCount}/8 保護済み)
                </button>
              )}

              {done && (
                <div style={{
                  margin: '16px 0',
                  background: safeCount >= 5 ? '#e8f5e9' : '#ffebee',
                  border: `1px solid ${safeCount >= 5 ? '#4caf50' : '#ef5350'}`,
                  borderRadius: '6px',
                  padding: '12px',
                  fontSize: '13px',
                  color: '#555',
                  lineHeight: 1.7,
                }}>
                  {safeCount}/8項目を保護しました。プライバシー設定を変更するには、設定→プライバシー設定→詳細設定と3階層移動する必要がありました。{safeCount < 5 ? `デフォルトが「全公開」で、変更には${clicks}回のクリックが必要です。多くのユーザーはここまで辿り着きません。` : `全て変更するには${clicks}回クリックが必要でした。これが「デフォルトを最悪に設定する」戦略です。`}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
