import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CATEGORY_IDS, REGISTRY_BY_ID, type CategoryId } from './content'

export type View =
  | { name: 'home' }
  | { name: 'browse'; category: CategoryId }
  | { name: 'detail'; id: string }
  | { name: 'daily'; date?: string }
  | { name: 'diary' }
  | { name: 'ai' }

interface AppState {
  view: View
  disclaimerAccepted: boolean
  go: (view: View) => void
  acceptDisclaimer: () => void
}

// URL hash 同步：#symbol/animal-snake 可直接分享單一符號
export function viewToHash(view: View): string {
  switch (view.name) {
    case 'home':
      return ''
    case 'browse':
      return `#browse/${view.category}`
    case 'detail':
      return `#symbol/${view.id}`
    case 'daily':
      return view.date ? `#daily/${view.date}` : '#daily'
    case 'diary':
      return '#diary'
    case 'ai':
      return '#ai'
  }
}

// 還原參數嚴格驗證：不合法一律回 home，不讓壞 hash 進 state
export function hashToView(hash: string): View {
  const parts = hash.replace(/^#/, '').split('/')
  switch (parts[0]) {
    case 'browse': {
      const c = parts[1]
      if ((CATEGORY_IDS as readonly string[]).includes(c)) return { name: 'browse', category: c as CategoryId }
      return { name: 'home' }
    }
    case 'symbol': {
      const id = parts[1]
      if (id && REGISTRY_BY_ID.has(id)) return { name: 'detail', id }
      return { name: 'home' }
    }
    case 'daily': {
      const d = parts[1]
      if (d === undefined || d === '') return { name: 'daily' }
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return { name: 'daily', date: d }
      return { name: 'home' }
    }
    case 'diary':
      return { name: 'diary' }
    case 'ai':
      return { name: 'ai' }
    default:
      return { name: 'home' }
  }
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      view: hashToView(location.hash),
      disclaimerAccepted: false,
      go: (view) => {
        history.replaceState(null, '', viewToHash(view) || location.pathname)
        window.scrollTo(0, 0)
        set({ view })
      },
      acceptDisclaimer: () => set({ disclaimerAccepted: true }),
    }),
    {
      name: 'jiemeng-app-v1',
      partialize: (s) => ({ disclaimerAccepted: s.disclaimerAccepted }),
    },
  ),
)

// 使用者手動改 hash／上一頁時同步 view
window.addEventListener('hashchange', () => {
  useApp.setState({ view: hashToView(location.hash) })
})
