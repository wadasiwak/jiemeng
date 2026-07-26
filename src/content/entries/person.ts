// 人物類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/person.ts
import type { DreamSymbol } from '../types'

export const personEntries: DreamSymbol[] = [
  {
    id: 'person-pregnancy',
    name: '懷孕',
    aliases: ['夢見自己懷孕', '別人懷孕', '驗孕', '大肚子', '有身孕'],
    category: 'person',
    traditional:
      '民間普遍把懷孕夢當吉兆：孕育代表「有東西正在成形」，傳統說法主財運將至、家有喜事，或醞釀多時的計畫要成熟了。已婚者夢之，常被解為求子有望；未婚者夢之，老一輩多半會笑著說是好事將近。夢見別人懷孕，則常被說成沾喜氣，身邊將有喜訊傳來。',
    modern:
      '現代視角裡，懷孕夢的重點通常不在生小孩，而在「孕育」本身：一個新計畫、新身分、新的自己，正在你心裡慢慢成長。它特別常出現在轉換期——換工作、開始一段關係、學新東西的時候。夢裡的心情很關鍵：滿心期待，代表你準備好了；慌張不安，則可能是你對即將到來的責任還沒把握。真的在備孕的人夢到，多半只是日有所思，放輕鬆就好。',
    advice: '想想最近心裡在醞釀什麼，替它安排一點時間，讓它好好長大。',
    related: ['person-baby', 'person-twins', 'event-wedding'],
  },
]
