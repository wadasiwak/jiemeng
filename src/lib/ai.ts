// 複合夢境 AI 外包：把夢境描述＋站內相關符號解讀組成結構化 prompt，
// 一鍵複製貼去任意 LLM（零 API 成本）。
import type { DreamSymbol } from '../content'

export function buildAIPrompt(dreamText: string, symbols: DreamSymbol[]): string {
  const lines: string[] = []
  lines.push('你是一位溫柔、不宿命的解夢陪伴者。請根據我的夢境描述與下方參考資料，')
  lines.push('綜合解讀這個夢可能反映的心理狀態與生活情境，並給我一段溫暖的建議。')
  lines.push('要求：繁體中文（台灣用語）；不要嚇人、不要絕對化斷言（禁止「必定」「大凶」之類）；')
  lines.push('健康疑慮一律提醒及早正規就醫；最後用一句溫柔的話收尾。')
  lines.push('')
  lines.push('【我的夢境】')
  lines.push(dreamText.trim())
  lines.push('')
  if (symbols.length > 0) {
    lines.push('【站內符號解讀參考（解夢辭典）】')
    for (const s of symbols) {
      lines.push(`◆ ${s.name}（${s.id}）`)
      lines.push(`  傳統民俗說法：${s.traditional}`)
      lines.push(`  現代白話視角：${s.modern}`)
      lines.push(`  溫柔提醒：${s.advice}`)
    }
    lines.push('')
    lines.push('請把上面各符號的視角「揉合」成針對我這個夢的整體解讀，不要逐條照抄。')
  } else {
    lines.push('（這個夢在站內沒有對到現成符號，請直接依夢境描述解讀。）')
  }
  return lines.join('\n')
}
