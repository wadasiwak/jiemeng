// 行動類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/action.ts
import type { DreamSymbol } from '../types'

export const actionEntries: DreamSymbol[] = [
  {
    id: 'action-chased',
    name: '被追',
    aliases: ['被追殺', '被人追', '逃跑', '被怪物追', '一直跑'],
    category: 'action',
    traditional:
      '被追是老夢書裡的常客，多被解作「有事臨身」：被人追趕主有是非或錢財糾紛纏上門，被野獸追主小人環伺；若能逃脫、或鼓起勇氣反身面對，則是化險為夷之兆。傳統的眼光大多落在「你在躲什麼」——躲不躲得掉，比追來的是誰更要緊，也提醒近期行事別拖。',
    modern:
      '心理視角對這個夢的看法幾乎一致：被追＝有件事你正在迴避。可能是一個期限、一場該談的對話、一個遲遲不敢下的決定，或一種你不想承認的情緒。追你的東西越模糊，通常代表你越沒看清壓力的來源；有趣的是，一旦你在夢裡停下來回頭，很多人會發現追兵消失或變得不可怕——這正是這類夢最想教你的事。它常在壓力期反覆出現，源頭處理掉就會自己退場。',
    advice: '挑一件拖最久的小事，今天先處理它十分鐘，追兵通常就慢下來了。',
    related: ['action-running-slow', 'action-hiding', 'action-cant-scream', 'animal-snake'],
  },
]
