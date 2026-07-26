import { CATEGORIES, entriesOfCategory, registryCountOfCategory, type CategoryId } from '../content'
import { useApp } from '../state'

/** 分類瀏覽：只列已有內容的符號（空卡隱藏），其餘標示整理中 */
export function Browse({ category }: { category: CategoryId }) {
  const go = useApp((s) => s.go)
  const list = entriesOfCategory(category)
  const total = registryCountOfCategory(category)
  const meta = CATEGORIES[category]

  return (
    <div className="browse">
      <p className="crumbs">
        <button type="button" className="btn subtle" onClick={() => go({ name: 'home' })}>
          ← 回首頁
        </button>
      </p>
      <div className="browse-head">
        <h2>
          {meta.icon} {meta.name}
        </h2>
        <p className="browse-sub">
          已收錄 {list.length}／{total} 條{list.length < total && '，其餘整理中，陸續補上'}
        </p>
      </div>

      {list.length === 0 ? (
        <p className="empty-note">這一類還在整理中，先去搜尋其他符號，或用「AI 深度解析」吧。</p>
      ) : (
        <div className="symbol-grid">
          {list.map((s) => (
            <button type="button" className="symbol-card" key={s.id} onClick={() => go({ name: 'detail', id: s.id })}>
              <span className="symbol-name">{s.name}</span>
              <span className="symbol-aliases">{s.aliases.slice(0, 3).join('・')}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
