// 交通類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/transport.ts
import type { DreamSymbol } from '../types'

export const transportEntries: DreamSymbol[] = [
  {
    id: 'transport-miss-train',
    name: '趕不上車',
    aliases: ['趕火車', '錯過班機', '趕不上飛機', '來不及上車', '錯過末班車'],
    category: 'transport',
    traditional:
      '車船在傳統夢書裡對應「行運」與時機：順利登車主諸事推進、出行平安；趕不上車、眼睜睜看車開走，被解作時機未合、謀事宜緩，提醒近期不要倉促行事、硬闖不如稍待。不過也有一說：錯過那班車，反而是避開了不順的路，塞翁失馬，未必全然是失。',
    modern:
      '趕不上車是壓力夢的經典款，常客多半是行程滿檔、怕辜負期待的人。它通常不是預言你會遲到，而是反映「怕跟不上」的深層焦慮——怕錯過人生的時刻表、怕大家都上車了只剩自己站在月台。有趣的是，會做這種夢的人，現實裡往往是特別守時、特別負責的一群；夢在替你預演最壞情況，好讓你白天不必真的經歷它。',
    advice: '看看行事曆是不是塞太滿了，替自己留一班「不用趕」的車。',
    related: ['action-late', 'transport-train', 'transport-airplane', 'action-running-slow'],
  },
]
