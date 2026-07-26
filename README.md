# 解夢辭典 🌙

夢見蛇、掉牙、被追、水災代表什麼？夢境符號辭典：每個符號給
**傳統民俗說法**（民間流傳意涵的自撰轉述）＋**現代白話視角**（心理／生活取向）
＋**一句溫柔提醒**的雙視角解讀。全中文（繁體台灣用語）、純靜態、免註冊。

## 功能

- 🔍 **符號搜尋**：中文名＋同義詞（掉牙→牙齒掉落）都能命中
- 🗂 **12 分類瀏覽**：動物／植物自然／天氣天象／人物／場景地點／行動／物品／身體／飲食／交通／靈異神怪／情緒事件，共 280 個常見夢境符號（內容漸進補齊，空卡自動隱藏）
- 🌙 **每日一夢**：日期 seed 決定性抽選，全球同天同結果，`#daily/2026-01-15` 可回看
- 📔 **夢境日記**：日期＋自由文字＋關聯符號，只存本機 localStorage，JSON 匯出／匯入備份
- 🤖 **AI 深度解析**：整段夢境＋站內符號解讀組成結構化指令，一鍵複製貼給任意 LLM（零 API、夢境不上傳）
- 🔗 **分享連結**：`#symbol/animal-snake` 直達單一符號

## 開發

```bash
npm install
npm run dev          # dev server (port 5300)
npm run check        # 內容驗證（registry 治理、欄位字數、禁詞、簡體字、模板句）
npm run registry-md  # 從 registry.ts 重生成 docs/REGISTRY.md
npm run build        # tsc + vite build
npm run e2e          # 端到端測試（自起 preview :5301）
npm run shots        # 截圖到 /tmp/jiemeng-shots/（port 5302）
```

內容管線見 `.claude/skills/verify/SKILL.md` 與 `src/content/types.ts`
（該檔即內容 agent 的 prompt 文件）；canonical id 白名單在 `docs/REGISTRY.md`。

## Gotchas

- `docs/REGISTRY.md` 由腳本生成勿手改；改 `src/content/registry.ts` 後跑 `npm run registry-md`。
- 每日一夢只從「已有內容」的條目抽：新內容上線會改變當日結果（決定性不變）。
- 夢境描述與日記絕不進 URL；GoatCounter 只回報 pathname（e2e 釘住）。
- localStorage key 版本化：`jiemeng-diary-v1`、`jiemeng-app-v1`；改 schema 要升版號。
- e2e 斷言「動物類只收錄 1 條」，動物類補內容時要同步更新 `scripts/e2e-check.mjs`。

## 版權

- **程式碼**：© 2026 wadasiwak. All rights reserved.
- **解讀文字**：本站原創自撰——傳統民俗說法為常見流傳意涵的自行轉述（未抄錄任何線上周公解夢），
  現代白話視角與提醒為原創撰寫，© 2026 wadasiwak，未經授權禁止轉載。

## 免責

解夢內容為民俗趣味參考，非心理諮商、非醫療建議；夢境反覆造成困擾、影響睡眠或情緒，
請尋求正規醫療或心理專業協助。日記資料只存本機瀏覽器，本站無後端、不收集夢境內容。
