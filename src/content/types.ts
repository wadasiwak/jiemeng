// =====================================================================
// 解夢辭典 內容 schema
//
// 本檔同時是「內容 agent 的 prompt 文件」：所有夢境符號條目都是
// plain literals designed to be LLM-generatable，欄位語意、字數範圍、
// 枚舉白名單都在下方註解，內容 agent 照此撰寫並以
// `npm run check -- src/content/entries/<檔名>.ts` 自驗後交付。
//
// ── 語氣鐵則（每一條都適用，check 會抽驗禁詞）─────────────────
// 1. 繁體中文、台灣用語；禁簡體字、禁中國大陸慣用語（视频/信息/软件…）。
// 2. 凶象給轉圜、不嚇人：可以指出傳統上偏凶的說法，但必須同時給出
//    「未必如此／提醒留意即可」的出口，收在可行動的安心方向。
// 3. 禁絕對化恐嚇語：「必死」「大凶難逃」「絕症」「必定離婚」
//    「死定了」「無可挽回」一律禁止。
// 4. 禁療效／命定宣稱：不得宣稱解夢可「治癒」「根治」任何身心狀況，
//    不得給醫療建議；涉健康一律導向「不適請及早正規就醫」。
// 5. 禁模板句：每一條都要針對該符號量身撰寫，不同條目禁止共用開頭
//    句式（check 有跨條目重複開頭偵測）。
// 6. 禁抄襲：不得抄錄或逐句改寫任何線上周公解夢網站；民俗說法用
//    自己的話轉述常見流傳意涵，現代視角走心理／生活白話。
// 7. 不是心理諮商：modern 欄可用「心理視角常認為…」的口吻，但不做
//    診斷、不貼病名標籤。
// =====================================================================

/** 12 個分類（枚舉白名單，category 欄位只能用這些值） */
export const CATEGORY_IDS = [
  'animal', //    動物
  'nature', //    植物自然
  'weather', //   天氣天象（含天災：地震、水災、火）
  'person', //    人物
  'place', //     場景地點
  'action', //    行動
  'object', //    物品
  'body', //      身體
  'food', //      飲食
  'transport', // 交通
  'ghost', //     靈異神怪
  'event', //     情緒事件
] as const

export type CategoryId = (typeof CATEGORY_IDS)[number]

export const CATEGORIES: Record<CategoryId, { name: string; icon: string; blurb: string }> = {
  animal: { name: '動物', icon: '🐍', blurb: '蛇、狗、老虎、龍……夢裡的生靈' },
  nature: { name: '植物自然', icon: '🌳', blurb: '大樹、花、山、海、河流' },
  weather: { name: '天氣天象', icon: '🌧️', blurb: '下雨、打雷、水災、火、地震' },
  person: { name: '人物', icon: '👥', blurb: '前任、親人、嬰兒、陌生人' },
  place: { name: '場景地點', icon: '🏫', blurb: '廁所、學校、老家、電梯' },
  action: { name: '行動', icon: '🏃', blurb: '被追、飛行、考試、迷路' },
  object: { name: '物品', icon: '🗝️', blurb: '撿到錢、鑰匙、鏡子、棺材' },
  body: { name: '身體', icon: '🦷', blurb: '牙齒掉落、掉髮、流血、生病' },
  food: { name: '飲食', icon: '🍚', blurb: '吃飯、宴席、水果、酒' },
  transport: { name: '交通', icon: '🚄', blurb: '開車、趕不上車、搭飛機' },
  ghost: { name: '靈異神怪', icon: '👻', blurb: '已故親人、鬼壓床、神明託夢' },
  event: { name: '情緒事件', icon: '💫', blurb: '中獎、婚禮、分手、世界末日' },
}

/**
 * 夢境符號條目。
 *
 * 欄位規範（字數＝中文字元數，check 依此驗證；規範外 WARN，
 * 超出硬界 0.7x／1.6x 直接 ERROR）：
 */
export interface DreamSymbol {
  /**
   * canonical id：必須出自 REGISTRY.md／src/content/registry.ts 的
   * 註冊表，格式 `<category>-<slug>`（如 `animal-snake`、
   * `ghost-deceased-relative`）。MUST use these exact ids. Do not invent.
   */
  id: string
  /** 中文名，必須與註冊表完全一致（如「蛇」「牙齒掉落」） */
  name: string
  /**
   * 同義詞／搜尋關鍵字，2–8 個，每個 2–10 字。
   * 想成「使用者半夜醒來會輸入什麼」：口語、變體、常見搭配。
   * 範例（蛇）：['大蛇', '被蛇咬', '蟒蛇', '蛇纏身', '白蛇']
   */
  aliases: string[]
  /** 分類，枚舉白名單見 CATEGORY_IDS；必須與 id 前綴一致 */
  category: CategoryId
  /**
   * 傳統民俗說法，80–160 字。
   * 用自己的話轉述民間流傳的常見意涵（財、孕、家運、口舌…），
   * 說法分歧就並陳兩說；口吻像懂民俗的長輩在聊天，不是判決書。
   * 範例開頭：「民間流傳裡，蛇是分量很重的夢境象徵：一說蛇近財…」
   */
  traditional: string
  /**
   * 現代白話視角，120–220 字。
   * 心理／生活取向：這個夢常反映什麼狀態、可以回想夢裡哪些細節、
   * 什麼情況其實只是生理原因。白話、貼近日常，不掉書袋不貼標籤。
   * 範例開頭：「心理視角常把蛇看成『你既害怕又離不開的能量』…」
   */
  modern: string
  /**
   * 一句溫柔提醒，20–70 字。
   * 給讀者一個今天就做得到的小行動或一句安心話；語氣像好友。
   * 範例：「與其急著查吉凶，不如問問自己最近在迴避什麼。」
   */
  advice: string
  /**
   * 相關符號 id，1–6 個；必須存在於註冊表（可以還沒有內容），
   * 禁止指向自己。選「使用者查完這條會想接著查」的符號。
   */
  related: string[]
}
