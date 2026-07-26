import { CATEGORIES, ENTRY_BY_ID, REGISTRY_BY_ID, hasContent } from '../content'
import { useApp } from '../state'
import { useState } from 'react'

/** 條目頁：傳統民俗說法／現代白話視角／溫柔提醒／相關符號互連 */
export function SymbolDetail({ id }: { id: string }) {
  const go = useApp((s) => s.go)
  const [copied, setCopied] = useState(false)
  const symbol = ENTRY_BY_ID.get(id)
  const reg = REGISTRY_BY_ID.get(id)

  if (!reg) return null
  if (!symbol) {
    return (
      <div className="detail">
        <p className="crumbs">
          <button type="button" className="btn subtle" onClick={() => go({ name: 'home' })}>
            ← 回首頁
          </button>
        </p>
        <p className="missing">
          「{reg.name}」這一條還在整理中，之後會補上。
          <br />
          先用「AI 深度解析」把你的夢交給 AI 聊聊吧。
        </p>
        <div className="detail-actions">
          <button type="button" className="btn primary" onClick={() => go({ name: 'ai' })}>
            🤖 AI 深度解析
          </button>
        </div>
      </div>
    )
  }

  const relatedWithContent = symbol.related.filter((r) => hasContent(r))
  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}#symbol/${symbol.id}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // 剪貼簿權限被拒就算了
    }
  }

  return (
    <div className="detail">
      <p className="crumbs">
        <button type="button" className="btn subtle" onClick={() => go({ name: 'browse', category: symbol.category })}>
          ← {CATEGORIES[symbol.category].name}
        </button>
      </p>

      <div className="symbol-head">
        <span className="symbol-head-icon">{CATEGORIES[symbol.category].icon}</span>
        <h2>{symbol.name}</h2>
        <p className="symbol-head-aliases">{symbol.aliases.join('・')}</p>
      </div>

      <div className="block">
        <h3>傳統民俗說法</h3>
        <p className="traditional-text">{symbol.traditional}</p>
      </div>

      <div className="block">
        <h3>現代白話視角</h3>
        <p>{symbol.modern}</p>
      </div>

      <div className="advice-card">
        <span className="advice-label">🌷 溫柔提醒</span>
        <p>{symbol.advice}</p>
      </div>

      {relatedWithContent.length > 0 && (
        <div className="block related-block">
          <h3>相關符號</h3>
          <div className="related-chips">
            {relatedWithContent.map((r) => (
              <button type="button" className="chip" key={r} onClick={() => go({ name: 'detail', id: r })}>
                {REGISTRY_BY_ID.get(r)?.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="detail-actions">
        <button type="button" className="btn" onClick={share}>
          {copied ? '已複製連結 ✓' : '🔗 分享此符號'}
        </button>
        <button type="button" className="btn" onClick={() => go({ name: 'diary' })}>
          📔 記進夢境日記
        </button>
      </div>
    </div>
  )
}
