// 決定性亂數：每日一夢用日期字串當 seed，同一天全球同結果。
import { CONTENT_IDS } from '../content'

export function hashStr(s: string): number {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0
  return h
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function todayStr(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** 每日一夢：date 格式 YYYY-MM-DD；同日期永遠回同一個符號 id（只抽有內容的） */
export function dailyDreamId(date: string): string | null {
  if (CONTENT_IDS.length === 0) return null
  const rng = mulberry32(hashStr(`jiemeng:${date}`))
  return CONTENT_IDS[Math.floor(rng() * CONTENT_IDS.length)]
}
