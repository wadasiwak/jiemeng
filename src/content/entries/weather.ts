// 天氣天象類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/weather.ts
import type { DreamSymbol } from '../types'

export const weatherEntries: DreamSymbol[] = [
  {
    id: 'weather-flood',
    name: '水災',
    aliases: ['淹水', '洪水', '大水', '發大水', '家裡淹水'],
    category: 'weather',
    traditional:
      '傳統夢書對水的看法兩面並陳：水主財，夢見大水湧來、家中進水，有「財水入門」的說法，被視為財運波動、機會湧現的兆頭；但濁水滔天也被解作情勢混亂、口舌是非增多。同樣是水災，水清或水濁、人有沒有平安脫身，在老一輩口中會給出很不一樣的方向，重點多放在「水退之後如何」。',
    modern:
      '心理視角裡，水常對應情緒，水災就是「情緒滿出來了」——可能最近壓力、委屈或思念累積過量，白天勉強壓住，夜裡便決堤。回想一下夢裡的位置：你是被水追著跑、泡在水裡動彈不得，還是站在高處看水退去？那往往對應你面對這股情緒時所站的位置。這種夢不是預告災難，比較像身體在提醒你：該找個出口了，別再硬撐。',
    advice: '給情緒開個小閘門——找人聊聊、寫下來、好好哭一場，都比硬堵著好。',
    related: ['nature-sea', 'weather-typhoon', 'action-drowning', 'nature-river'],
  },
]
