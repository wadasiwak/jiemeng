import { useApp } from '../state'

/** 首用免責聲明：擋在所有功能前，必須按「我知道了」才能用（e2e 釘住） */
export function DisclaimerModal() {
  const accept = useApp((s) => s.acceptDisclaimer)
  return (
    <div className="modal-backdrop" data-testid="disclaimer">
      <div className="modal">
        <h2>🌙 使用前請先知道</h2>
        <ul>
          <li>
            本站是<strong>民俗趣味參考</strong>：整理民間流傳的解夢說法與現代白話視角，
            <strong>不是心理諮商，也不是醫療建議</strong>。
          </li>
          <li>夢境解讀沒有標準答案，同一個夢在不同處境有不同意義，請當作自我對話的起點。</li>
          <li>若夢境反覆造成困擾、影響睡眠或情緒，請尋求正規醫療或心理專業協助。</li>
          <li>夢境日記只存在你自己的瀏覽器（localStorage），不上傳、無後端。</li>
        </ul>
        <button type="button" className="btn primary big" data-testid="disclaimer-accept" onClick={accept}>
          我知道了，開始解夢
        </button>
      </div>
    </div>
  )
}
