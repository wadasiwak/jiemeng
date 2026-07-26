// 內容驗證（CI gate；內容 agent 交付前自驗）
//
// 驗什麼：
// - registry 治理：12 分類、每類 20–30 個、id 格式/前綴/唯一、docs/REGISTRY.md 同步
// - 條目（骨架先行、內容漸進：空類跳過，有內容就全驗）：
//   id 在 registry、name/category 與 registry 一致、欄位齊全、
//   字數規範（規範外 WARN、硬界 0.7x/1.6x ERROR）、aliases 數量、
//   related 存在且不指向自己、禁詞（絕對化恐嚇語/療效宣稱）、簡體字、
//   跨條目重複開頭（模板句嫌疑）
//
// 單檔模式（內容 agent 自驗）：node scripts/check-content.mjs src/content/entries/animal.ts
// 全量模式（CI）：node scripts/check-content.mjs
import { existsSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const loadModule = (rel) => import(join(root, rel))

const { REGISTRY } = await loadModule('src/content/registry.ts')
const { CATEGORY_IDS, CATEGORIES } = await loadModule('src/content/types.ts')
const regById = new Map(REGISTRY.map((r) => [r.id, r]))

const FILES = Object.fromEntries(CATEGORY_IDS.map((c) => [`${c}.ts`, { category: c, varName: `${c}Entries` }]))

let errors = 0
let warns = 0
const err = (msg) => { console.error(`  ERROR: ${msg}`); errors++ }
const warn = (msg) => { console.warn(`  WARN:  ${msg}`); warns++ }

// ── registry 治理 ─────────────────────────────────────────
console.log('== registry ==')
{
  const seen = new Set()
  for (const r of REGISTRY) {
    if (seen.has(r.id)) err(`registry id 重複：${r.id}`)
    seen.add(r.id)
    if (!/^[a-z]+(-[a-z0-9]+)+$/.test(r.id)) err(`registry id 格式不對：${r.id}`)
    if (!CATEGORY_IDS.includes(r.category)) err(`registry ${r.id} category「${r.category}」不在枚舉`)
    if (!r.id.startsWith(`${r.category}-`)) err(`registry ${r.id} 前綴應為 ${r.category}-`)
    if (!r.name || typeof r.name !== 'string') err(`registry ${r.id} 缺中文名`)
  }
  const names = REGISTRY.map((r) => r.name)
  for (const n of names.filter((x, i) => names.indexOf(x) !== i)) warn(`registry 中文名重複：${n}`)
  for (const c of CATEGORY_IDS) {
    const n = REGISTRY.filter((r) => r.category === c).length
    if (n < 20 || n > 30) err(`分類 ${c}（${CATEGORIES[c].name}）應 20–30 個，實得 ${n}`)
  }
  // docs/REGISTRY.md 同步（由 gen-registry-md.mjs 生成）
  const mdPath = join(root, 'docs/REGISTRY.md')
  if (!existsSync(mdPath)) {
    err('docs/REGISTRY.md 不存在，跑 npm run registry-md')
  } else {
    const md = readFileSync(mdPath, 'utf8')
    const mdIds = new Set([...md.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map((m) => m[1]))
    for (const r of REGISTRY) if (!mdIds.has(r.id)) err(`REGISTRY.md 缺 ${r.id}（重跑 npm run registry-md）`)
    for (const id of mdIds) if (!regById.has(id)) err(`REGISTRY.md 有多餘 id ${id}（重跑 npm run registry-md）`)
  }
  console.log(`  ${REGISTRY.length} 個符號、${CATEGORY_IDS.length} 分類`)
}

// ── 條目驗證 ─────────────────────────────────────────────
// 字數規範 [min, max]；超出規範 WARN、超出硬界（0.7x / 1.6x）ERROR
const LEN = { traditional: [80, 160], modern: [120, 220], advice: [20, 70] }
// 禁詞：絕對化恐嚇語＋療效/命定宣稱（types.ts 語氣鐵則）
const FORBIDDEN = [
  '必死', '大凶難逃', '絕症', '必定離婚', '必離婚', '死定了', '無可挽回',
  '在劫難逃', '大禍臨頭', '厄運纏身', '根治', '治癒', '療效', '藥到病除',
  '包生男', '包中', '必定發財', '必中大獎',
]
// 常見簡體字抽樣（繁體文本不應出現）
const SIMPLIFIED_RE = /[个们关书发买卖东车马问题让说对时没这为过还进远运动应现实爱见观觉视质变体万与专业丰临义乐习乡产从众优伤价传债倾儿险则剧劝办务势区医历厉压厌县双叙号叶吓吗听启]/u

function checkText(tag, field, text) {
  if (typeof text !== 'string' || text.length === 0) return err(`${tag} ${field} 缺漏或非字串`)
  const [min, max] = LEN[field]
  const n = text.length
  if (n < Math.floor(min * 0.7) || n > Math.ceil(max * 1.6)) err(`${tag} ${field} 長度 ${n} 超出硬界（規範 ${min}–${max}）`)
  else if (n < min || n > max) warn(`${tag} ${field} 長度 ${n} 略出規範 ${min}–${max}`)
  for (const w of FORBIDDEN) if (text.includes(w)) err(`${tag} ${field} 含禁詞「${w}」`)
  if (SIMPLIFIED_RE.test(text)) err(`${tag} ${field} 疑似含簡體字：${text.match(SIMPLIFIED_RE)[0]}`)
}

function checkEntry(entry, fileLabel, expectedCategory) {
  const reg = regById.get(entry.id)
  const tag = entry.id ?? '(無 id)'
  if (!reg) return err(`${fileLabel}: id「${entry.id}」不在 registry（MUST use exact ids, do not invent）`)
  if (entry.name !== reg.name) err(`${tag} name「${entry.name}」應為「${reg.name}」`)
  if (entry.category !== reg.category) err(`${tag} category「${entry.category}」應為「${reg.category}」`)
  if (reg.category !== expectedCategory) err(`${tag} 放錯檔案：屬 ${reg.category}，卻在 ${fileLabel}`)
  if (!Array.isArray(entry.aliases) || entry.aliases.length < 2 || entry.aliases.length > 8) {
    err(`${tag} aliases 應 2–8 個，實得 ${entry.aliases?.length}`)
  } else {
    for (const a of entry.aliases) {
      if (typeof a !== 'string' || a.length < 2 || a.length > 10) warn(`${tag} alias「${a}」長度應 2–10 字`)
      if (typeof a === 'string' && SIMPLIFIED_RE.test(a)) err(`${tag} alias「${a}」疑似簡體字`)
    }
    if (new Set(entry.aliases).size !== entry.aliases.length) err(`${tag} aliases 內有重複`)
    if (entry.aliases.includes(entry.name)) warn(`${tag} aliases 不必包含 name 本身`)
  }
  for (const f of ['traditional', 'modern', 'advice']) checkText(tag, f, entry[f])
  if (!Array.isArray(entry.related) || entry.related.length < 1 || entry.related.length > 6) {
    err(`${tag} related 應 1–6 個，實得 ${entry.related?.length}`)
  } else {
    for (const r of entry.related) {
      if (!regById.has(r)) err(`${tag} related「${r}」不在 registry`)
      if (r === entry.id) err(`${tag} related 指向自己`)
    }
    if (new Set(entry.related).size !== entry.related.length) err(`${tag} related 內有重複`)
  }
}

const arg = process.argv[2]
const singleFile = arg ? basename(arg) : null
if (singleFile && !FILES[singleFile]) {
  console.error(`未知內容檔：${singleFile}（應為 ${Object.keys(FILES).join(' / ')}）`)
  process.exit(1)
}

const targets = singleFile ? [singleFile] : Object.keys(FILES)
const all = []
const pending = []

for (const file of targets) {
  const { category, varName } = FILES[file]
  console.log(`\n== entries/${file} ==`)
  let entries
  try {
    const mod = await loadModule(`src/content/entries/${file}`)
    entries = mod[varName]
  } catch (e) {
    err(`載入失敗：${e.message}`)
    continue
  }
  if (!Array.isArray(entries)) { err(`找不到 export ${varName}`); continue }
  if (entries.length === 0) {
    console.log('  （尚未填入，跳過）')
    pending.push(file)
    continue
  }
  const ids = entries.map((x) => x.id)
  if (new Set(ids).size !== ids.length) err('檔內 id 重複')
  for (const entry of entries) checkEntry(entry, file, category)
  all.push(...entries)
  console.log(`  ${entries.length} 條檢查完`)
}

// ── 全量統計＋模板句偵測（僅全量模式）────────────────────
if (!singleFile) {
  console.log('\n== 全量統計 ==')
  console.log(`  已收錄 ${all.length}/${REGISTRY.length} 條`)
  for (const c of CATEGORY_IDS) {
    const done = all.filter((x) => regById.get(x.id)?.category === c).length
    const total = REGISTRY.filter((r) => r.category === c).length
    console.log(`  - ${CATEGORIES[c].name}: ${done}/${total}`)
  }
  if (pending.length) console.log(`  待補檔：${pending.join(', ')}`)

  // 跨條目重複開頭偵測（模板句）：取各欄位前 12 字當指紋
  const seen = new Map()
  for (const entry of all)
    for (const f of ['traditional', 'modern', 'advice']) {
      const fp = entry[f]?.slice(0, 12)
      if (!fp) continue
      const key = `${f}:${fp}`
      if (seen.has(key)) warn(`模板句嫌疑：${entry.id}.${f} 與 ${seen.get(key)} 開頭相同`)
      else seen.set(key, `${entry.id}.${f}`)
    }
}

console.log(`\n${errors} errors, ${warns} warnings`)
process.exit(errors > 0 ? 1 : 0)
