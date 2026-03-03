interface Props {
  onEnter: () => void
}

export default function Welcome({ onEnter }: Props) {
  return (
    <div className="welcome">
      <div className="welcome-disclaimer">
        ⚠️ <strong>教育目的デモ</strong>：このサイトは実在するダークパターンUIを教育目的で再現したものです。
        実際に個人情報・決済情報を取得することは一切ありません。安心してご体験ください。
      </div>

      <div className="welcome-museum-name">Dark Pattern Museum</div>
      <h1 className="welcome-title">ダークパターン博物館</h1>
      <p className="welcome-subtitle">あなたは何個見破れますか？</p>

      <p className="welcome-description">
        <strong>ダークパターン</strong>とは、ユーザーを意図的に騙すよう設計されたUIのことです。
        気づかないうちにCookieに同意させられたり、解約できなくさせられたり——
        あなたも日常的に被害に遭っているかもしれません。
        <br /><br />
        この博物館では、実際のダークパターン10種類を体験し、その仕組みと対策を学べます。
      </p>

      <div className="welcome-stats">
        <div className="welcome-stat">
          <span className="welcome-stat-num">10</span>
          <span className="welcome-stat-label">展示室</span>
        </div>
        <div className="welcome-stat">
          <span className="welcome-stat-num">10</span>
          <span className="welcome-stat-label">ダークパターン</span>
        </div>
        <div className="welcome-stat">
          <span className="welcome-stat-num">30+</span>
          <span className="welcome-stat-label">実例紹介</span>
        </div>
      </div>

      <button className="btn-enter" onClick={onEnter}>
        入館する
      </button>
    </div>
  )
}
