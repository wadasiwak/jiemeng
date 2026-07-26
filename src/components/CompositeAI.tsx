import { useMemo, useState } from 'react'
import { CATEGORIES, ENTRY_BY_ID, type DreamSymbol } from '../content'
import { buildAIPrompt } from '../lib/ai'
import { detectSymbols, searchSymbols } from '../lib/search'
import { useApp } from '../state'

/** 複合夢境 AI 外包：夢境描述＋站內符號解讀 → 結構化 prompt 一鍵複製（零 API） */
export function CompositeAI() {
  const go = useApp((s) => s.go)
  const [text, setText] = useState('')
  const [removed, setRemoved] = useState<string[]>([])
  const [added, setAdded] = useState<string[]>([])
  const [symQ, setSymQ] = useState('')
  const [copied, setCopied] = useState(false)

  const detected = useMemo(() => detectSymbols(text), [text])
  const symbols: DreamSymbol[] = useMemo(() => {
    const ids = new Set(detected.map((s) => s.id).filter((id) => !removed.includes(id)))
    for (const id of added) ids.add(id)
    return [...ids].map((id) => ENTRY_BY_ID.get(id)).filter((s): s is DreamSymbol => s !== undefined)
  }, [detected, removed, added])

  const symHits = searchSymbols(symQ).filter((h) => !symbols.some((s) => s.id === h.symbol.id))

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildAIPrompt(text, symbols))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // 剪貼簿權限被拒就算了
    }
  }

  return (
    <div className="composite">
      <p className="crumbs">
        <button type="button" className="btn subtle" onClick={() => go({ name: 'home' })}>
          ← 回首頁
        </button>
      </p>
      <div className="browse-head">
        <h2>🤖 AI 深度解析</h2>
        <p className="browse-sub">
          把整段夢境＋站內相關符號的解讀，組成一份結構化指令複製到剪貼簿，
          貼給你慣用的 AI（ChatGPT、Claude、Gemini…）就能深度解析。零註冊、零 API。
        </p>
      </div>

      <textarea
        className="diary-text composite-text"
        placeholder="把夢完整說一遍：場景、出現的人事物、你的情緒、結局…越具體越好。"
        rows={6}
        maxLength={3000}
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setRemoved([])
        }}
      />

      <div className="composite-symbols">
        <p className="composite-symbols-label">
          {symbols.length > 0 ? '將附上這些站內符號解讀（點一下可移除）：' : '尚未對到站內符號，可手動加入：'}
        </p>
        {symbols.length > 0 && (
          <div className="related-chips">
            {symbols.map((s) => (
              <button
                type="button"
                className="chip chip-x"
                key={s.id}
                onClick={() => {
                  setAdded(added.filter((x) => x !== s.id))
                  setRemoved([...removed, s.id])
                }}
              >
                {CATEGORIES[s.category].icon} {s.name} ✕
              </button>
            ))}
          </div>
        )}
        <input
          className="search-input diary-sym-input"
          placeholder="手動加入符號（輸入關鍵字，例：掉牙）"
          value={symQ}
          onChange={(e) => setSymQ(e.target.value)}
        />
        {symQ.trim() && symHits.length > 0 && (
          <div className="related-chips">
            {symHits.map((h) => (
              <button
                type="button"
                className="chip"
                key={h.symbol.id}
                onClick={() => {
                  setAdded([...added, h.symbol.id])
                  setRemoved(removed.filter((x) => x !== h.symbol.id))
                  setSymQ('')
                }}
              >
                ＋ {h.symbol.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="detail-actions">
        <button type="button" className="btn primary big" data-testid="copy-ai" disabled={!text.trim()} onClick={copy}>
          {copied ? '已複製，去貼給 AI 吧 ✓' : '📋 複製解夢指令'}
        </button>
      </div>
      <p className="composite-note">你的夢境內容只進你的剪貼簿，本站不會收到或儲存。</p>
    </div>
  )
}
