// 用 playwright 把 favicon.svg 轉成 PWA icon（192/512）＋ apple-touch-icon（180）
// ＋ og-image（1200×630）。改 favicon.svg 後重跑 `npm run icons`。
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'

const root = new URL('..', import.meta.url).pathname
const svg = readFileSync(join(root, 'public/favicon.svg'), 'utf8')

const browser = await chromium.launch()
const page = await browser.newPage()

async function shot(html, width, height, out) {
  await page.setViewportSize({ width, height })
  await page.setContent(`<!doctype html><html><body style="margin:0">${html}</body></html>`)
  await page.screenshot({ path: join(root, 'public', out) })
  console.log(`public/${out}`)
}

const iconHtml = (size) => `<div style="width:${size}px;height:${size}px">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</div>`
await shot(iconHtml(192), 192, 192, 'icon-192.png')
await shot(iconHtml(512), 512, 512, 'icon-512.png')
await shot(iconHtml(180), 180, 180, 'apple-touch-icon.png')

const og = `
  <div style="width:1200px;height:630px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;
    background:radial-gradient(800px 400px at 85% -10%, rgba(201,184,255,.14), transparent 60%),
      radial-gradient(700px 420px at 0% 110%, rgba(240,212,147,.1), transparent 60%), #131226;
    font-family:'PingFang TC','Noto Sans TC',sans-serif;color:#e6e1f5">
    <div style="width:120px;height:120px">${svg.replace('<svg ', '<svg width="120" height="120" ')}</div>
    <div style="font-size:76px;letter-spacing:18px;color:#f0d493;font-weight:700">解夢辭典</div>
    <div style="font-size:30px;letter-spacing:6px;color:#9d95c2">夢境符號・傳統民俗與現代白話雙視角</div>
    <div style="font-size:24px;letter-spacing:3px;color:#c9b8ff">蛇 🐍 牙齒掉落 🦷 被追 🏃 水災 🌊 已故親人 🕯️</div>
  </div>`
await shot(og, 1200, 630, 'og-image.png')

await browser.close()
