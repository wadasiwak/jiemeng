// 動物類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/animal.ts
import type { DreamSymbol } from '../types'

export const animalEntries: DreamSymbol[] = [
  {
    id: 'animal-snake',
    name: '蛇',
    aliases: ['大蛇', '蟒蛇', '被蛇咬', '蛇纏身', '小蛇', '白蛇', '很多蛇'],
    category: 'animal',
    traditional:
      '民間流傳裡，蛇是分量很重的夢境象徵：一說蛇近財，夢見蛇入懷或纏身，常被解成財運將動、或有身孕的預兆；另一說蛇代表小人與糾纏，提醒留意身邊口舌。被蛇咬在老一輩口中反而不全是壞事，有「沾了靈氣、將有轉機」的講法。各地說法不一，方向大致繞著財、孕、小人這三件事打轉。',
    modern:
      '心理視角常把蛇看成「你既害怕又離不開的能量」——可能是壓抑的慾望、身體發出的訊號，或一段讓你戒備的關係。牠出現時，多半表示生活裡有件事正在蛻皮：舊的狀態要褪掉、新的自己還沒長好，所以不安。可以回想夢裡的細節：你怕不怕牠？牠有沒有攻擊你？你與蛇的距離，往往就是你與那件事的距離。',
    advice: '與其急著查吉凶，不如問問自己最近在迴避什麼；蛻皮雖然癢，通常是長大的前奏。',
    related: ['animal-dragon', 'action-chased', 'body-wound'],
  },
]
