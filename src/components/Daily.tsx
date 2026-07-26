import { CATEGORIES, ENTRY_BY_ID } from '../content'
import { dailyDreamId, todayStr } from '../lib/seed'
import { useApp } from '../state'

/** 每日一夢：日期 hash seed，全球同天同結果；#daily/YYYY-MM-DD 可回看 */
export function Daily({ date }: { date?: string }) {
  const go = useApp((s) => s.go)
  const day = date ?? todayStr()
  const id = dailyDreamId(day)
  const symbol = id ? ENTRY_BY_ID.get(id) : undefined

  return (
    <div className="daily-page">
      <p className="crumbs">
        <button type="button" className="btn subtle" onClick={() => go({ name: 'home' })}>
          ← 回首頁
        </button>
      </p>
      <div className="browse-head">
        <h2>今日一夢</h2>
        <p className="browse-sub">{day}・每天為你選一個夢境符號，當作一日的小籤</p>
      </div>

      {symbol ? (
        <div className="daily-reveal">
          <div className="daily-symbol" data-testid="daily-symbol">
            <span className="daily-symbol-icon">{CATEGORIES[symbol.category].icon}</span>
            <span className="daily-symbol-name">{symbol.name}</span>
            <span className="daily-symbol-cat">{CATEGORIES[symbol.category].name}</span>
          </div>
          <p className="daily-advice">「{symbol.advice}」</p>
          <div className="detail-actions">
            <button type="button" className="btn primary" onClick={() => go({ name: 'detail', id: symbol.id })}>
              看完整解讀
            </button>
          </div>
        </div>
      ) : (
        <p className="empty-note">內容整理中，敬請期待。</p>
      )}
    </div>
  )
}
