// 物品類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/object.ts
import type { DreamSymbol } from '../types'

export const objectEntries: DreamSymbol[] = [
  {
    id: 'object-money',
    name: '撿到錢',
    aliases: ['撿錢', '撿到鈔票', '地上有錢', '數錢', '很多錢'],
    category: 'object',
    traditional:
      '有趣的是，老一輩對「夢中得財」常反著說：夢見撿到錢、數錢，有「夢財失財」的講法，提醒近期看緊荷包、少替人作保借貸；但也有另一派認為錢主機會與人緣，撿錢是貴人送禮、好事上門的兆頭。兩說並存，共通點是：財在夢裡動了，現實就該多留意錢的進出。',
    modern:
      '錢在夢裡通常不只是錢，而是「價值感」的代幣。撿到錢可能反映你最近渴望被肯定、希望努力被看見，或者很直白地——正在為開銷煩惱。細節值得回味：撿到的是大鈔還是零錢？你是狂喜還是心虛？心虛可能代表你覺得目前的收穫「不是自己掙來的」，狂喜則往往只是匱乏感在夜裡替自己補償一下，醒來笑一笑就好。',
    advice: '這幾天記個帳、看看有哪些訂閱在扣款，讓錢的流向清清楚楚，比解夢實際。',
    related: ['object-gold', 'object-red-envelope', 'event-lottery', 'event-lost-wallet'],
  },
]
