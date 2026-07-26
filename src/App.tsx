import { useApp } from './state'
import { DisclaimerModal } from './components/DisclaimerModal'
import { Home } from './components/Home'
import { Browse } from './components/Browse'
import { SymbolDetail } from './components/SymbolDetail'
import { Daily } from './components/Daily'
import { Diary } from './components/Diary'
import { CompositeAI } from './components/CompositeAI'

export default function App() {
  const view = useApp((s) => s.view)
  const go = useApp((s) => s.go)
  const accepted = useApp((s) => s.disclaimerAccepted)

  return (
    <div className="app">
      {!accepted && <DisclaimerModal />}

      <header className="app-header">
        <h1 className="clickable" onClick={() => go({ name: 'home' })}>
          解夢辭典
        </h1>
        <span className="header-sub">夢境符號・民俗與現代雙視角</span>
      </header>

      {view.name === 'home' && <Home />}
      {view.name === 'browse' && <Browse category={view.category} />}
      {view.name === 'detail' && <SymbolDetail id={view.id} />}
      {view.name === 'daily' && <Daily date={view.date} />}
      {view.name === 'diary' && <Diary />}
      {view.name === 'ai' && <CompositeAI />}

      <footer className="app-footer">
        <p>
          解夢內容為民俗趣味參考與本站原創撰寫，非心理諮商、非醫療建議；
          夢境反覆困擾請尋求正規專業協助。日記資料只存本機瀏覽器。
        </p>
        <p>© 2026 wadasiwak. All rights reserved.</p>
      </footer>
    </div>
  )
}
