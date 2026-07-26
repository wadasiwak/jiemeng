// 植物自然類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/nature.ts
import type { DreamSymbol } from '../types'

export const natureEntries: DreamSymbol[] = [
  {
    id: 'nature-tree',
    name: '大樹',
    aliases: ['神木', '爬樹', '大樹倒下', '老樹', '樹木茂盛'],
    category: 'nature',
    traditional:
      '樹在民俗夢書裡多半連著家運與根基：枝葉茂密的大樹主家宅興旺、有貴人庇蔭；在樹下乘涼是得靠山；樹開花結果，是多年耕耘見成績的兆頭。反過來，夢見大樹傾倒或枯萎，傳統會提醒留意長輩健康或家中支柱的變動，但也有「舊木倒、新枝生」的講法，未必是壞收場。',
    modern:
      '大樹常代表你生命裡「撐住你的東西」——家人、工作、多年累積的實力，或你自己的身心狀態。夢見茂盛的樹，多半反映你此刻覺得有依靠、扎得穩；夢見樹倒或枯枝，則可能是你隱約察覺某個支柱在鬆動：也許是家中長輩漸漸變老，也許是你太久沒照顧自己。這類夢比較像一份體檢報告，提醒你回頭看看根基，而不是一紙宣判。',
    advice: '找個時間關心那位像大樹一樣罩著你的人，也記得給自己的根澆點水。',
    related: ['nature-dead-tree', 'nature-forest', 'nature-sprout'],
  },
]
