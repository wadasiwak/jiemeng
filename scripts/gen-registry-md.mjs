// 從 src/content/registry.ts 生成 docs/REGISTRY.md（內容 agent 的 canonical id 註冊表）。
// registry.ts 是正本；改註冊表後重跑 `npm run registry-md`，check 會驗兩邊同步。
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const { REGISTRY } = await import(join(root, 'src/content/registry.ts'))
const { CATEGORIES, CATEGORY_IDS } = await import(join(root, 'src/content/types.ts'))

const lines = []
lines.push('# 解夢辭典 canonical id 註冊表')
lines.push('')
lines.push('<!-- 本檔由 scripts/gen-registry-md.mjs 從 src/content/registry.ts 生成，勿手改。 -->')
lines.push('')
lines.push('**MUST use these exact ids. Do not invent.**')
lines.push('')
lines.push('內容 agent 撰寫夢境符號條目時：')
lines.push('')
lines.push('- `id` 與 `name` 必須逐字取自下表（id 格式 `<category>-<slug>`，前綴＝分類）。')
lines.push('- 欄位規範、字數範圍與語氣鐵則見 `src/content/types.ts`（該檔即 prompt 文件）。')
lines.push('- 內容寫進 `src/content/entries/<category>.ts` 對應陣列，一條一物件。')
lines.push('- 交付前自驗：`npm run check -- src/content/entries/<category>.ts`。')
lines.push('- `related` 只能引用本表既有 id（可以還沒有內容），禁止指向自己。')
lines.push('')
lines.push(`合計 ${REGISTRY.length} 個符號，12 分類。`)
lines.push('')

for (const cat of CATEGORY_IDS) {
  const items = REGISTRY.filter((r) => r.category === cat)
  lines.push(`## ${CATEGORIES[cat].name}（category: \`${cat}\`，${items.length} 個）`)
  lines.push('')
  lines.push('| id | 中文名 |')
  lines.push('| --- | --- |')
  for (const r of items) lines.push(`| \`${r.id}\` | ${r.name} |`)
  lines.push('')
}

writeFileSync(join(root, 'docs/REGISTRY.md'), lines.join('\n'))
console.log(`docs/REGISTRY.md 已生成：${REGISTRY.length} 個符號`)
