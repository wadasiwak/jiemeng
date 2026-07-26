// 內容組裝：12 個分類掛載檔在此集中；registry 裡還沒有內容的符號
// 會自動被 UI 跳過（隱藏空卡），內容補上後自動出現，不需改任何 UI 碼。
import type { CategoryId, DreamSymbol } from './types'
import { REGISTRY, REGISTRY_BY_ID } from './registry'
import { animalEntries } from './entries/animal'
import { natureEntries } from './entries/nature'
import { weatherEntries } from './entries/weather'
import { personEntries } from './entries/person'
import { placeEntries } from './entries/place'
import { actionEntries } from './entries/action'
import { objectEntries } from './entries/object'
import { bodyEntries } from './entries/body'
import { foodEntries } from './entries/food'
import { transportEntries } from './entries/transport'
import { ghostEntries } from './entries/ghost'
import { eventEntries } from './entries/event'

export const ENTRIES: DreamSymbol[] = [
  ...animalEntries,
  ...natureEntries,
  ...weatherEntries,
  ...personEntries,
  ...placeEntries,
  ...actionEntries,
  ...objectEntries,
  ...bodyEntries,
  ...foodEntries,
  ...transportEntries,
  ...ghostEntries,
  ...eventEntries,
]

export const ENTRY_BY_ID: ReadonlyMap<string, DreamSymbol> = new Map(
  ENTRIES.map((s) => [s.id, s]),
)

export function hasContent(id: string): boolean {
  return ENTRY_BY_ID.has(id)
}

/** 某分類已收錄內容的條目（依 registry 順序） */
export function entriesOfCategory(category: CategoryId): DreamSymbol[] {
  return REGISTRY.filter((r) => r.category === category)
    .map((r) => ENTRY_BY_ID.get(r.id))
    .filter((s): s is DreamSymbol => s !== undefined)
}

/** 某分類在 registry 中的總符號數（含尚未收錄的） */
export function registryCountOfCategory(category: CategoryId): number {
  return REGISTRY.filter((r) => r.category === category).length
}

/** 有內容的條目 id（排序固定，供每日一夢等決定性抽選） */
export const CONTENT_IDS: string[] = ENTRIES.map((s) => s.id).sort()

export { REGISTRY, REGISTRY_BY_ID }
export * from './types'
