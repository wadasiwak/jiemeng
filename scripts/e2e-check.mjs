// 端到端測試：免責 modal → 搜尋 → 分類/條目 → 每日一夢決定性 →
// 日記 CRUD＋備份往返 → AI 外包鍵 → GoatCounter 隱私斷言。
// 需先 npm run build；本腳本自行啟動 vite preview（port 5301，避開 dev 5300）。
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'

const PORT = 5301
const BASE_URL = `http://localhost:${PORT}/`

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
  cwd: new URL('..', import.meta.url).pathname,
  stdio: 'ignore',
})

let browser
const fail = (msg) => {
  console.error(`FAIL: ${msg}`)
  process.exitCode = 1
  throw new Error(msg)
}

try {
  for (let i = 0; i < 30; i++) {
    try {
      await fetch(BASE_URL)
      break
    } catch {
      await new Promise((r) => setTimeout(r, 300))
      if (i === 29) fail('preview server 沒起來')
    }
  }

  browser = await chromium.launch()
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await context.newPage()
  await page.goto(BASE_URL)

  // 1. 免責 modal 擋首用：接受前功能不可及，接受後重整不再出現
  await page.waitForSelector('[data-testid="disclaimer"]', { timeout: 5000 })
  await page.click('[data-testid="disclaimer-accept"]')
  if (await page.$('[data-testid="disclaimer"]')) fail('接受後免責 modal 應消失')
  await page.reload()
  await page.waitForSelector('.search-input', { timeout: 5000 })
  if (await page.$('[data-testid="disclaimer"]')) fail('已接受過，重整不應再跳免責 modal')

  // 2. 搜尋：name 命中（蛇）＋ alias 命中（掉牙 → 牙齒掉落）
  await page.fill('.search-input', '蛇')
  await page.waitForSelector('.result-item', { timeout: 3000 })
  let names = await page.$$eval('.result-name', (els) => els.map((e) => e.textContent))
  if (!names.includes('蛇')) fail(`搜尋「蛇」應命中蛇，實得 ${names.join(',')}`)
  await page.fill('.search-input', '掉牙')
  await page.waitForSelector('.result-item', { timeout: 3000 })
  names = await page.$$eval('.result-name', (els) => els.map((e) => e.textContent))
  if (!names.includes('牙齒掉落')) fail(`alias「掉牙」應命中牙齒掉落，實得 ${names.join(',')}`)
  await page.click('.result-item')
  await page.waitForSelector('.symbol-head', { timeout: 3000 })
  const detailText = await page.textContent('.detail')
  for (const label of ['傳統民俗說法', '現代白話視角', '溫柔提醒']) {
    if (!detailText.includes(label)) fail(`條目頁缺「${label}」`)
  }

  // 3. 分類 → 條目 → 相關符號互連（內容已全量：動物類 30 條）
  await page.goto(`${BASE_URL}#browse/animal`)
  await page.reload()
  await page.waitForSelector('.symbol-grid', { timeout: 3000 })
  const cards = await page.$$('.symbol-card')
  if (cards.length !== 30) fail(`動物類應收錄 30 條，實得 ${cards.length} 張卡`)
  const snakeCard = await page.$$eval('.symbol-card', (els) => {
    const i = els.findIndex((e) => e.textContent.includes('蛇'))
    return i
  })
  if (snakeCard < 0) fail('動物類卡片中找不到蛇')
  await (await page.$$('.symbol-card'))[snakeCard].click()
  await page.waitForSelector('.symbol-head', { timeout: 3000 })
  const h2 = await page.textContent('.symbol-head h2')
  if (h2 !== '蛇') fail(`點擊蛇卡片應開蛇條目，實得 ${h2}`)
  const chips = await page.$$('.related-block .chip')
  if (chips.length < 1) fail('蛇的相關符號應至少 1 個有內容（被追）')
  await chips[0].click()
  await page.waitForSelector('.symbol-head', { timeout: 3000 })

  // 3b. hash 直開條目（分享連結）
  await page.goto(`${BASE_URL}#symbol/body-teeth-falling`)
  await page.reload()
  await page.waitForSelector('.symbol-head', { timeout: 3000 })
  if ((await page.textContent('.symbol-head h2')) !== '牙齒掉落') fail('hash 直開 #symbol/body-teeth-falling 失敗')

  // 4. 每日一夢決定性：固定日期兩次載入同結果、不同日期照常出牌
  const readDaily = async (hash) => {
    await page.goto(`${BASE_URL}${hash}`)
    await page.reload()
    await page.waitForSelector('[data-testid="daily-symbol"]', { timeout: 3000 })
    return page.textContent('.daily-symbol-name')
  }
  const d1 = await readDaily('#daily/2026-01-15')
  const d1again = await readDaily('#daily/2026-01-15')
  if (d1 !== d1again) fail(`每日一夢不決定性：${d1} vs ${d1again}`)
  const page2 = await context.newPage()
  await page2.goto(`${BASE_URL}#daily/2026-01-15`)
  const d1other = await page2.textContent('.daily-symbol-name')
  if (d1 !== d1other) fail(`每日一夢跨分頁不一致：${d1} vs ${d1other}`)
  await page2.close()
  const today = await readDaily('#daily')
  if (!today || today.length < 1) fail('今日的每日一夢應有結果')

  // 5. 日記 CRUD＋備份往返
  await page.goto(`${BASE_URL}#diary`)
  await page.reload()
  await page.waitForSelector('.diary-form', { timeout: 3000 })
  await page.fill('.diary-text', 'e2e 測試：夢到一條大蛇')
  await page.fill('.diary-sym-input', '蛇')
  await page.waitForSelector('.diary-form .chip', { timeout: 3000 })
  await page.click('.diary-form .chip')
  await page.click('.diary-form-actions .btn.primary')
  await page.waitForSelector('.diary-item', { timeout: 3000 })
  await page.reload() // localStorage 持久化
  await page.waitForSelector('.diary-item', { timeout: 3000 })
  let itemText = await page.textContent('.diary-item-text')
  if (!itemText.includes('大蛇')) fail('日記重整後應仍在')
  const symChip = await page.textContent('.diary-item-syms .chip')
  if (!symChip.includes('蛇')) fail('日記應帶關聯符號「蛇」')

  // 編輯
  await page.click('.diary-item-actions .btn.subtle') // 編輯
  await page.fill('.diary-item .diary-text', 'e2e 測試：夢到一條大蛇（已編輯）')
  await page.click('.diary-item .btn.primary') // 儲存
  await page.waitForSelector('.diary-item-text', { timeout: 3000 })
  itemText = await page.textContent('.diary-item-text')
  if (!itemText.includes('已編輯')) fail('日記編輯未生效')

  // 匯出 → 刪除 → 匯入還原
  const dlDir = mkdtempSync(join(tmpdir(), 'jiemeng-e2e-'))
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('.diary-backup .btn:first-child'),
  ])
  const dlPath = join(dlDir, 'backup.json')
  await download.saveAs(dlPath)
  const backup = JSON.parse(readFileSync(dlPath, 'utf8'))
  if (backup.app !== 'jiemeng' || backup.entries.length !== 1) fail('備份檔格式不對')

  const delBtns = await page.$$('.diary-item-actions .btn.subtle')
  await delBtns[1].click() // 刪除
  await page.click('.diary-item .btn.danger') // 確定刪除
  await page.waitForSelector('.diary-item', { state: 'detached', timeout: 3000 })
  await page.setInputFiles('[data-testid="diary-import"]', dlPath)
  await page.waitForSelector('.diary-item', { timeout: 3000 })
  itemText = await page.textContent('.diary-item-text')
  if (!itemText.includes('已編輯')) fail('匯入備份後日記應還原')

  // 6. 複合夢境 AI 外包鍵：自動偵測符號＋複製 prompt
  await page.goto(`${BASE_URL}#ai`)
  await page.reload()
  await page.waitForSelector('.composite-text', { timeout: 3000 })
  await page.fill('.composite-text', '我夢到一條蛇在後面追我，然後就掉牙了')
  await page.waitForSelector('.composite-symbols .chip', { timeout: 3000 })
  const chipTexts = await page.$$eval('.composite-symbols .chip', (els) => els.map((e) => e.textContent))
  if (!chipTexts.some((t) => t.includes('蛇'))) fail(`AI 頁應自動偵測到蛇（name 命中），實得 ${chipTexts.join(',')}`)
  if (!chipTexts.some((t) => t.includes('牙齒掉落'))) fail(`AI 頁應自動偵測到牙齒掉落（alias「掉牙」命中），實得 ${chipTexts.join(',')}`)
  await page.click('[data-testid="copy-ai"]')
  const clip = await page.evaluate(() => navigator.clipboard.readText())
  for (const must of ['【我的夢境】', '蛇在後面追我', '傳統民俗說法', '溫柔提醒']) {
    if (!clip.includes(must)) fail(`AI prompt 缺「${must}」`)
  }

  // 7. GoatCounter 隱私：path 只回報 pathname，無 hash/query
  await page.goto(`${BASE_URL}#symbol/animal-snake?x=1`)
  const gcPath = await page.evaluate(() => window.goatcounter.path())
  if (gcPath.includes('#') || gcPath.includes('?')) fail(`goatcounter path 洩漏 hash/query：${gcPath}`)
  if (gcPath !== new URL(BASE_URL).pathname) fail(`goatcounter path 應為 pathname，實得 ${gcPath}`)

  await browser.close()
  console.log('e2e OK：免責 modal、搜尋（name+alias）、分類→條目→相關互連、hash 直開、每日一夢決定性、日記 CRUD＋備份往返、AI 外包鍵、GoatCounter 隱私 全部通過')
} finally {
  if (browser) await browser.close().catch(() => {})
  server.kill()
}
