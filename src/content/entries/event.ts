// 情緒事件類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/event.ts
import type { DreamSymbol } from '../types'

export const eventEntries: DreamSymbol[] = [
  {
    id: 'event-lottery',
    name: '中獎',
    aliases: ['中樂透', '中大獎', '中頭獎', '發票中獎', '贏錢'],
    category: 'event',
    traditional:
      '夢見中獎，傳統上多解作「心有所盼」而非財神報號：夢書裡的橫財之夢常反過來提醒守住正財、防虛耗，與「夢財失財」是同一路數。不過民間也不乏夢見數字就去買張彩券的趣談，多半當作添個好彩頭。老一輩持平的說法是：財由勤生，夢見發財，是提醒你把本業顧好。',
    modern:
      '中獎夢通常在你渴望「一次翻身」的時候出現——可能最近覺得努力與回報不成比例，希望有個外力咻地把一切變好。它反映的是對現況的疲憊與對驚喜的渴望，而不是明牌。醒來那股「差一點就發了」的悵然特別值得玩味：你真正想改變的是什麼？把那個願望拆成一小步一小步做得到的事，比守著號碼實際得多。',
    advice: '買張小額彩券圖個開心無妨；翻身的第一步，還是從今天的小行動開始。',
    related: ['object-money', 'object-gold', 'event-treasure'],
  },
]
