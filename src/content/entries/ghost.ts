// 靈異神怪類條目（自包含掛載檔）：新內容直接 push 進陣列即可。
// 撰寫規範與語氣鐵則見 ../types.ts；id 白名單見 ../registry.ts。
// 自驗：npm run check -- src/content/entries/ghost.ts
import type { DreamSymbol } from '../types'

export const ghostEntries: DreamSymbol[] = [
  {
    id: 'ghost-deceased-relative',
    name: '已故親人',
    aliases: ['過世的家人', '夢見阿嬤', '夢見過世的人', '亡者託夢', '過世長輩'],
    category: 'ghost',
    traditional:
      '民間把夢見已故親人看得溫柔而慎重：常見的說法是親人回來「看看你」；若在夢中交代事情，即所謂託夢，家人多會去廟裡拜拜或整理牌位求個安心。若夢中亡者面容安詳、衣著整齊，被視為他在那邊過得好，是報平安的夢。逢年節、忌日前後夢到，老一輩會說那是想念相通，不必害怕。',
    modern:
      '心理視角認為，這類夢是哀傷與思念的自然延續：大腦在夢裡替你保留了一個還能相見的房間，尤其在忌日、節慶或人生大事前後特別容易開門。很多人醒來覺得又暖又酸——這正是夢在幫你消化「他不在了，但愛還在」這件事。夢裡的對話往往是你想對他說、或想聽他再說一次的話，值得起床後趁記憶還熱寫下來。',
    advice: '把夢記下來，找家人聊聊他吧；想念一旦被說出口，就輕了一半。',
    related: ['ghost-funeral', 'ghost-deity-message', 'object-photo', 'event-reunion'],
  },
]
