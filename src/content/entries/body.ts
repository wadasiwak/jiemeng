// 身體類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/body.ts
import type { DreamSymbol } from '../types'

export const bodyEntries: DreamSymbol[] = [
  {
    id: 'body-teeth-falling',
    name: '牙齒掉落',
    aliases: ['掉牙', '牙齒斷掉', '滿口牙掉光', '牙齒鬆動', '吐出牙齒'],
    category: 'body',
    traditional:
      '掉牙夢在民間夢書裡名聲不小，最流行的一說連著家中長輩的安康，提醒多回家看看；另一說是「骨肉分離」，指親友遠行或關係有變動；也有掉牙見血與不見血的細分，一主錢財有損、一主口舌是非。說法雖多且聽起來偏重，共同的底色其實是「對親人的牽掛」，老一輩多會補一句：多打電話回家，心就安了。',
    modern:
      '現代解夢統計裡，掉牙穩居最常見夢境前幾名，主流看法有三：一是形象焦慮——牙齒關乎門面，掉牙常出現在你擔心表現、怕在人前出糗的時期；二是失控感——牙鬆了留不住，對應生活裡某件正在脫手的事；三是最務實的一種：磨牙、蛀牙或牙周不適，身體直接把訊號演給你看。如果反覆夢到，不妨先掛個牙科，把生理原因排除掉。',
    advice: '回家吃頓飯或打通電話，順手把牙齒檢查排進行事曆——兩邊都安心。',
    related: ['body-hair-loss', 'body-blood', 'body-aging'],
  },
]
