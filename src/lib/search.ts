// 搜尋：只搜「已有內容」的條目，name 與 aliases 都算命中。
import type { DreamSymbol } from '../content'
import { ENTRIES } from '../content'

export interface SearchHit {
  symbol: DreamSymbol
  /** 命中的別名（若是靠 alias 命中；name 命中則為 null） */
  via: string | null
}

export function searchSymbols(query: string): SearchHit[] {
  const q = query.trim()
  if (!q) return []
  const hits: SearchHit[] = []
  for (const s of ENTRIES) {
    if (s.name.includes(q) || q.includes(s.name)) {
      hits.push({ symbol: s, via: null })
      continue
    }
    const alias = s.aliases.find((a) => a.includes(q) || q.includes(a))
    if (alias) hits.push({ symbol: s, via: alias })
  }
  return hits
}

/**
 * 從一段夢境描述文字裡自動偵測相關符號（複合夢境 AI 外包用）。
 * name 或長度 >= 2 的 alias 出現在文字中即命中（單字 name 如「蛇」「花」也算）。
 */
export function detectSymbols(text: string): DreamSymbol[] {
  const t = text.trim()
  if (!t) return []
  return ENTRIES.filter(
    (s) => t.includes(s.name) || s.aliases.some((a) => a.length >= 2 && t.includes(a)),
  )
}
