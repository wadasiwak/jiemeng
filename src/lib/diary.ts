// 夢境日記：全存 localStorage（key 版本化 jiemeng-diary-v1），無後端不上傳。
// 匯出／匯入 JSON 當備份；匯入採嚴格驗證＋以 id 合併（同 id 以匯入版為準）。

export interface DiaryEntry {
  id: string // 唯一 id（建立時間戳＋亂數）
  date: string // 做夢日期 YYYY-MM-DD
  text: string // 夢境自由文字
  symbolIds: string[] // 關聯的夢境符號 id（registry id）
  createdAt: string // ISO 建立時間
}

const KEY = 'jiemeng-diary-v1'

export function newEntryId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function isValidEntry(x: unknown): x is DiaryEntry {
  if (typeof x !== 'object' || x === null) return false
  const o = x as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(o.date) &&
    typeof o.text === 'string' &&
    Array.isArray(o.symbolIds) &&
    o.symbolIds.every((s) => typeof s === 'string') &&
    typeof o.createdAt === 'string'
  )
}

export function loadDiary(): DiaryEntry[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const list = JSON.parse(raw)
    return Array.isArray(list) ? list.filter(isValidEntry) : []
  } catch {
    return []
  }
}

function persist(list: DiaryEntry[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // 隱私模式等寫入失敗就算了
  }
}

function sorted(list: DiaryEntry[]): DiaryEntry[] {
  return [...list].sort((a, b) => (a.date === b.date ? b.createdAt.localeCompare(a.createdAt) : b.date.localeCompare(a.date)))
}

export function addDiaryEntry(entry: DiaryEntry): DiaryEntry[] {
  const list = sorted([...loadDiary(), entry])
  persist(list)
  return list
}

export function updateDiaryEntry(entry: DiaryEntry): DiaryEntry[] {
  const list = sorted(loadDiary().map((e) => (e.id === entry.id ? entry : e)))
  persist(list)
  return list
}

export function removeDiaryEntry(id: string): DiaryEntry[] {
  const list = loadDiary().filter((e) => e.id !== id)
  persist(list)
  return list
}

/** 匯出 JSON 備份（含版本欄位，匯入時驗證） */
export function exportDiaryJSON(): string {
  return JSON.stringify({ app: 'jiemeng', kind: 'diary', version: 1, entries: loadDiary() }, null, 2)
}

/**
 * 匯入 JSON 備份：嚴格驗證格式，不合法丟錯；合法則以 id 合併
 * （匯入版蓋過同 id 舊資料），回傳合併後清單。
 */
export function importDiaryJSON(raw: string): DiaryEntry[] {
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    throw new Error('不是有效的 JSON 檔')
  }
  const o = data as Record<string, unknown>
  if (o?.app !== 'jiemeng' || o?.kind !== 'diary' || !Array.isArray(o.entries)) {
    throw new Error('不是解夢辭典的日記備份檔')
  }
  const incoming = o.entries.filter(isValidEntry)
  if (incoming.length !== o.entries.length) throw new Error('備份檔內有格式不正確的紀錄')
  const byId = new Map(loadDiary().map((e) => [e.id, e]))
  for (const e of incoming) byId.set(e.id, e)
  const list = sorted([...byId.values()])
  persist(list)
  return list
}
