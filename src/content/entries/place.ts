// 場景地點類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/place.ts
import type { DreamSymbol } from '../types'

export const placeEntries: DreamSymbol[] = [
  {
    id: 'place-toilet',
    name: '廁所',
    aliases: ['找廁所', '上廁所', '馬桶', '廁所很髒', '公廁'],
    category: 'place',
    traditional:
      '夢書裡廁所與穢物意外地常連著財：夢見如廁順利、甚至身上沾穢，有「穢物主財」的說法，被視為進財之兆；找不到廁所、或廁所污穢不堪無處下腳，則被解成有事積壓、心願難伸。傳統看法多把重點放在「排解」二字——排得掉是吉，排不掉是滯，滯了就想辦法疏通。',
    modern:
      '滿場找廁所大概是全民共同的夢境經驗：多半跟「想釋放卻不得其門」有關——壓力太久沒有出口、話悶著沒講、行程滿到連喘口氣都要排隊。廁所很髒、沒有門、每一間都不能用，常反映你覺得生活裡缺一個能安心卸下防備的空間與隱私。當然也要說句公道話：有時它只是膀胱在半夢半醒間敲門，醒來先去一趟再說。',
    advice: '幫自己留一段不被打擾的時間，把積著的事排一排、講一講。',
    related: ['body-feces', 'body-urine', 'action-searching'],
  },
]
