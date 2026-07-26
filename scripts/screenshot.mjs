// 截圖（port 5302，避開 dev 5300 / e2e 5301）：桌面＋行動版存 /tmp/jiemeng-shots/。
// 截完必須用 Read 親眼看過再宣稱完成——e2e 全綠不代表版面沒塌。
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const PORT = 5302
const BASE_URL = `http://localhost:${PORT}/`
const OUT = '/tmp/jiemeng-shots'
mkdirSync(OUT, { recursive: true })

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
  cwd: new URL('..', import.meta.url).pathname,
  stdio: 'ignore',
})

let browser
try {
  for (let i = 0; i < 30; i++) {
    try {
      await fetch(BASE_URL)
      break
    } catch {
      await new Promise((r) => setTimeout(r, 300))
    }
  }

  browser = await chromium.launch()

  const shoot = async (viewport, suffix) => {
    const context = await browser.newContext({ viewport })
    const page = await context.newPage()
    await page.goto(BASE_URL)
    await page.waitForSelector('[data-testid="disclaimer"]', { timeout: 5000 })
    await page.screenshot({ path: `${OUT}/disclaimer-${suffix}.png` })
    await page.click('[data-testid="disclaimer-accept"]')
    await page.waitForSelector('.categories-grid', { timeout: 5000 })
    await page.screenshot({ path: `${OUT}/home-${suffix}.png`, fullPage: true })
    await page.goto(`${BASE_URL}#symbol/animal-snake`)
    await page.reload()
    await page.waitForSelector('.symbol-head', { timeout: 5000 })
    await page.screenshot({ path: `${OUT}/detail-${suffix}.png`, fullPage: true })
    await page.goto(`${BASE_URL}#diary`)
    await page.reload()
    await page.waitForSelector('.diary-form', { timeout: 5000 })
    await page.screenshot({ path: `${OUT}/diary-${suffix}.png`, fullPage: true })
    await context.close()
  }

  await shoot({ width: 1280, height: 800 }, 'desktop')
  await shoot({ width: 390, height: 844 }, 'mobile')
  console.log(`截圖已存 ${OUT}/`)
} finally {
  if (browser) await browser.close().catch(() => {})
  server.kill()
}
