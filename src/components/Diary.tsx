import { useRef, useState } from 'react'
import { REGISTRY_BY_ID } from '../content'
import {
  addDiaryEntry,
  exportDiaryJSON,
  importDiaryJSON,
  loadDiary,
  newEntryId,
  removeDiaryEntry,
  updateDiaryEntry,
  type DiaryEntry,
} from '../lib/diary'
import { searchSymbols } from '../lib/search'
import { todayStr } from '../lib/seed'
import { useApp } from '../state'

/** 夢境日記：日期＋自由文字＋關聯符號；localStorage 保存、JSON 匯出入 */
export function Diary() {
  const go = useApp((s) => s.go)
  const [entries, setEntries] = useState<DiaryEntry[]>(loadDiary)

  // 新增表單
  const [date, setDate] = useState(todayStr())
  const [text, setText] = useState('')
  const [symbolIds, setSymbolIds] = useState<string[]>([])
  const [symQ, setSymQ] = useState('')
  const symHits = searchSymbols(symQ).filter((h) => !symbolIds.includes(h.symbol.id))

  // 既有紀錄的編輯／刪除
  const [editing, setEditing] = useState<string | null>(null)
  const [editText, setEditText] = useState('')
  const [confirmDel, setConfirmDel] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const say = (msg: string) => {
    setNotice(msg)
    setTimeout(() => setNotice(''), 3000)
  }

  const add = () => {
    if (!text.trim()) return
    const entry: DiaryEntry = {
      id: newEntryId(),
      date,
      text: text.trim(),
      symbolIds,
      createdAt: new Date().toISOString(),
    }
    setEntries(addDiaryEntry(entry))
    setText('')
    setSymbolIds([])
    setSymQ('')
    say('已記下這個夢 🌙')
  }

  const doExport = () => {
    const blob = new Blob([exportDiaryJSON()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `jiemeng-diary-${todayStr()}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const doImport = async (file: File) => {
    try {
      setEntries(importDiaryJSON(await file.text()))
      say('備份匯入完成 ✓')
    } catch (e) {
      say(`匯入失敗：${e instanceof Error ? e.message : '未知錯誤'}`)
    }
  }

  return (
    <div className="diary">
      <p className="crumbs">
        <button type="button" className="btn subtle" onClick={() => go({ name: 'home' })}>
          ← 回首頁
        </button>
      </p>
      <div className="browse-head">
        <h2>📔 夢境日記</h2>
        <p className="browse-sub">只存在你的瀏覽器裡，不上傳；換裝置前記得匯出備份。</p>
      </div>

      <div className="diary-form">
        <label className="diary-date-row">
          做夢日期
          <input type="date" className="diary-date" value={date} max={todayStr()} onChange={(e) => setDate(e.target.value)} />
        </label>
        <textarea
          className="diary-text"
          placeholder="夢到了什麼？想到什麼寫什麼，零碎片段也可以…"
          rows={4}
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {symbolIds.length > 0 && (
          <div className="related-chips">
            {symbolIds.map((sid) => (
              <button type="button" className="chip chip-x" key={sid} onClick={() => setSymbolIds(symbolIds.filter((x) => x !== sid))}>
                {REGISTRY_BY_ID.get(sid)?.name} ✕
              </button>
            ))}
          </div>
        )}
        <input
          className="search-input diary-sym-input"
          placeholder="關聯夢境符號（輸入關鍵字，例：蛇）"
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
                  setSymbolIds([...symbolIds, h.symbol.id])
                  setSymQ('')
                }}
              >
                ＋ {h.symbol.name}
              </button>
            ))}
          </div>
        )}
        <div className="diary-form-actions">
          <button type="button" className="btn primary" disabled={!text.trim()} onClick={add}>
            記下這個夢
          </button>
        </div>
      </div>

      {notice && <p className="notice">{notice}</p>}

      <div className="diary-list">
        {entries.length === 0 && <p className="empty-note">還沒有紀錄。夢醒趁熱記，細節跑得比鬧鐘還快。</p>}
        {entries.map((e) => (
          <div className="diary-item" key={e.id}>
            <div className="diary-item-head">
              <span className="diary-item-date">{e.date}</span>
              <span className="diary-item-syms">
                {e.symbolIds.map((sid) => (
                  <button type="button" className="chip mini" key={sid} onClick={() => go({ name: 'detail', id: sid })}>
                    {REGISTRY_BY_ID.get(sid)?.name ?? sid}
                  </button>
                ))}
              </span>
            </div>
            {editing === e.id ? (
              <>
                <textarea className="diary-text" rows={3} maxLength={2000} value={editText} onChange={(ev) => setEditText(ev.target.value)} />
                <div className="diary-item-actions">
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => {
                      setEntries(updateDiaryEntry({ ...e, text: editText.trim() }))
                      setEditing(null)
                    }}
                  >
                    儲存
                  </button>
                  <button type="button" className="btn" onClick={() => setEditing(null)}>
                    取消
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="diary-item-text">{e.text}</p>
                <div className="diary-item-actions">
                  <button
                    type="button"
                    className="btn subtle"
                    onClick={() => {
                      setEditing(e.id)
                      setEditText(e.text)
                      setConfirmDel(null)
                    }}
                  >
                    編輯
                  </button>
                  {confirmDel === e.id ? (
                    <button
                      type="button"
                      className="btn danger"
                      onClick={() => {
                        setEntries(removeDiaryEntry(e.id))
                        setConfirmDel(null)
                      }}
                    >
                      確定刪除
                    </button>
                  ) : (
                    <button type="button" className="btn subtle" onClick={() => setConfirmDel(e.id)}>
                      刪除
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="diary-backup">
        <button type="button" className="btn" onClick={doExport} disabled={entries.length === 0}>
          ⬇ 匯出 JSON 備份
        </button>
        <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
          ⬆ 匯入備份
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          hidden
          data-testid="diary-import"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) void doImport(f)
            e.target.value = ''
          }}
        />
      </div>
    </div>
  )
}
