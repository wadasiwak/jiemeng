---
name: verify
description: 驗證 jiemeng（解夢辭典）改動——啟動指令、內容管線、e2e、截圖流程與踩雷筆記
---

# 驗證解夢辭典

## 指令

```bash
npm run dev          # dev server port 5300
npm run check        # 內容驗證（單檔：npm run check -- src/content/entries/animal.ts）
npm run registry-md  # 改 src/content/registry.ts 後重生成 docs/REGISTRY.md（check 驗同步）
npm run build > /tmp/jiemeng-build.log 2>&1 && echo OK || tail /tmp/jiemeng-build.log   # 禁 pipe grep（吞 exit code）
npm run e2e          # 需先 build；自起 vite preview :5301，finally kill
npm run shots        # 截圖到 /tmp/jiemeng-shots/（port 5302），截完必用 Read 親眼看
npm run icons        # 改 favicon.svg 後重生成 icon-192/512、apple-touch-icon、og-image
```

## Port

dev/preview **5300**、e2e **5301**、screenshot **5302**（姊妹作 port 表：5290=ldl-diet，勿撞；下一個新專案從 5310 起）。

## 內容管線（骨架先行、內容漸進）

- canonical id 正本在 `src/content/registry.ts`（280 符號×12 類）；`docs/REGISTRY.md` 由
  `npm run registry-md` 生成，**勿手改**，check 會驗兩邊同步。
- 內容 agent 的 prompt 文件＝`src/content/types.ts`（欄位語意/字數/語氣鐵則）＋`docs/REGISTRY.md`（id 白名單）。
- 內容寫進 `src/content/entries/<category>.ts` 的 `<category>Entries` 陣列，一條一物件；
  空陣列＝該類跳過（UI 自動隱藏、check 不 fail），補內容自動出現。
- 字數硬界＝規範 0.7x/1.6x；禁詞（絕對化恐嚇語/療效宣稱）與簡體字直接 ERROR。

## Gotchas

- check 腳本靠 Node 26 原生 type stripping 直接 import .ts；跑不動先確認 node >= 23。
- 每日一夢 seed＝`jiemeng:<YYYY-MM-DD>`，只從**有內容**的條目抽（CONTENT_IDS 排序後索引）；
  新內容上線會改變當日結果，e2e 用固定日期 `#daily/2026-01-15` 只驗決定性、不驗特定符號。
- 夢境內容/日記**絕不進 URL**（個資）：AI 外包只走剪貼簿；GoatCounter 只回報 pathname（e2e 第 7 條釘住）。
- localStorage key：`jiemeng-diary-v1`（日記）、`jiemeng-app-v1`（免責已讀）。改 schema 要升版號。
- e2e 依賴「動物類恰好只收錄 1 條（蛇）」的斷言（第 3 條）；動物類補內容後要同步改 e2e。
- 免責 modal 擋首用是安全設計，e2e 第 1 條釘住，勿移除。
