import { useState } from 'react'
import { CATEGORIES, CATEGORY_IDS, ENTRY_BY_ID, entriesOfCategory, registryCountOfCategory } from '../content'
import { dailyDreamId, todayStr } from '../lib/seed'
import { searchSymbols } from '../lib/search'
import { useApp } from '../state'

export function Home() {
  const go = useApp((s) => s.go)
  const [q, setQ] = useState('')
  const hits = searchSymbols(q)
  const dailyId = dailyDreamId(todayStr())
  const daily = dailyId ? ENTRY_BY_ID.get(dailyId) : undefined

  return (
    <div className="home">
      <section className="hero">
        <h2 className="hero-title">昨晚夢到什麼了？</h2>
        <p className="hero-sub">輸入夢裡出現的東西，看看傳統民俗怎麼說、現代視角怎麼看。</p>
      </section>

      <section className="search">
        <input
          className="search-input"
          placeholder="搜尋夢境符號：蛇、掉牙、被追、水災…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {q.trim() && (
          <ul className="search-results">
            {hits.length === 0 && <li className="search-empty">還沒收錄這個符號，試試「AI 深度解析」把整段夢境交給 AI。</li>}
            {hits.map((h) => (
              <li key={h.symbol.id}>
                <button type="button" className="result-item" onClick={() => go({ name: 'detail', id: h.symbol.id })}>
                  <span className="result-icon">{CATEGORIES[h.symbol.category].icon}</span>
                  <span className="result-name">{h.symbol.name}</span>
                  {h.via && <span className="result-via">≈ {h.via}</span>}
                  <span className="result-cat">{CATEGORIES[h.symbol.category].name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {daily && (
        <section className="daily">
          <button type="button" className="daily-card" onClick={() => go({ name: 'daily' })}>
            <span className="daily-label">今日一夢</span>
            <span className="daily-line">
              {CATEGORIES[daily.category].icon} {daily.name}
            </span>
            <span className="daily-meta">每天換一個夢境符號，點開看解讀</span>
          </button>
        </section>
      )}

      <section className="tools">
        <button type="button" className="tool-card" onClick={() => go({ name: 'diary' })}>
          <span className="tool-icon">📔</span>
          <span className="tool-name">夢境日記</span>
          <span className="tool-desc">記下夢、關聯符號，只存在你的瀏覽器</span>
        </button>
        <button type="button" className="tool-card" onClick={() => go({ name: 'ai' })}>
          <span className="tool-icon">🤖</span>
          <span className="tool-name">AI 深度解析</span>
          <span className="tool-desc">整段夢境＋站內解讀，一鍵複製給任何 AI</span>
        </button>
      </section>

      <section className="categories-grid">
        {CATEGORY_IDS.map((c) => {
          const count = entriesOfCategory(c).length
          const total = registryCountOfCategory(c)
          return (
            <button type="button" className="category-card" key={c} onClick={() => go({ name: 'browse', category: c })}>
              <span className="category-icon">{CATEGORIES[c].icon}</span>
              <span className="category-name">{CATEGORIES[c].name}</span>
              <span className="category-blurb">{CATEGORIES[c].blurb}</span>
              <span className="category-count">{count > 0 ? `已收錄 ${count}／${total} 條` : `整理中（全 ${total} 條）`}</span>
            </button>
          )
        })}
      </section>
    </div>
  )
}
