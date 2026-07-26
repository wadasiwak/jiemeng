// 飲食類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/food.ts
import type { DreamSymbol } from '../types'

export const foodEntries: DreamSymbol[] = [
  {
    id: 'food-feast',
    name: '宴席',
    aliases: ['吃大餐', '喜宴', '辦桌', '滿桌菜', '聚餐'],
    category: 'food',
    traditional:
      '傳統上宴席是人氣與福氣的象徵：夢見滿桌酒菜、賓客滿堂，主人緣旺、喜事近、家有進益；不過夢書也分得細——有得吃是福，光看不能吃主所求未遂，席散人空則提醒聚極必散、凡事留些餘地。整體而言屬於偏喜氣的夢，老一輩多半笑著解作「快有好事要請客了」。',
    modern:
      '宴席夢常反映你對「連結」的渴望或現況：熱鬧的餐桌可能表示你最近的人際滋養很足，也可能恰恰相反——太久沒好好跟人吃頓飯，心裡開始想念那種圍桌的溫度。留意夢裡你的位置：是張羅的主人、被款待的賓客，還是插不上話的旁觀者？那往往對應你在群體裡的自在程度。要是空著肚子醒來，也可能純粹是晚餐吃得太清淡。',
    advice: '約久違的朋友或家人吃頓飯吧，夢已經幫你把念頭端上桌了。',
    related: ['food-eating', 'event-party', 'event-wedding', 'food-cooking'],
  },
]
