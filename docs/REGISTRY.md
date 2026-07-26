# 解夢辭典 canonical id 註冊表

<!-- 本檔由 scripts/gen-registry-md.mjs 從 src/content/registry.ts 生成，勿手改。 -->

**MUST use these exact ids. Do not invent.**

內容 agent 撰寫夢境符號條目時：

- `id` 與 `name` 必須逐字取自下表（id 格式 `<category>-<slug>`，前綴＝分類）。
- 欄位規範、字數範圍與語氣鐵則見 `src/content/types.ts`（該檔即 prompt 文件）。
- 內容寫進 `src/content/entries/<category>.ts` 對應陣列，一條一物件。
- 交付前自驗：`npm run check -- src/content/entries/<category>.ts`。
- `related` 只能引用本表既有 id（可以還沒有內容），禁止指向自己。

合計 280 個符號，12 分類。

## 動物（category: `animal`，30 個）

| id | 中文名 |
| --- | --- |
| `animal-snake` | 蛇 |
| `animal-dog` | 狗 |
| `animal-cat` | 貓 |
| `animal-tiger` | 老虎 |
| `animal-dragon` | 龍 |
| `animal-fish` | 魚 |
| `animal-bird` | 鳥 |
| `animal-rat` | 老鼠 |
| `animal-spider` | 蜘蛛 |
| `animal-cockroach` | 蟑螂 |
| `animal-pig` | 豬 |
| `animal-horse` | 馬 |
| `animal-cow` | 牛 |
| `animal-chicken` | 雞 |
| `animal-turtle` | 烏龜 |
| `animal-rabbit` | 兔子 |
| `animal-monkey` | 猴子 |
| `animal-lion` | 獅子 |
| `animal-wolf` | 狼 |
| `animal-bear` | 熊 |
| `animal-butterfly` | 蝴蝶 |
| `animal-bee` | 蜜蜂 |
| `animal-ant` | 螞蟻 |
| `animal-frog` | 青蛙 |
| `animal-shark` | 鯊魚 |
| `animal-eagle` | 老鷹 |
| `animal-elephant` | 大象 |
| `animal-deer` | 鹿 |
| `animal-crocodile` | 鱷魚 |
| `animal-phoenix` | 鳳凰 |

## 植物自然（category: `nature`，23 個）

| id | 中文名 |
| --- | --- |
| `nature-tree` | 大樹 |
| `nature-dead-tree` | 枯樹 |
| `nature-flower` | 花 |
| `nature-forest` | 森林 |
| `nature-grass` | 草地 |
| `nature-bamboo` | 竹子 |
| `nature-fruit-tree` | 果樹 |
| `nature-lotus` | 蓮花 |
| `nature-mountain` | 高山 |
| `nature-river` | 河流 |
| `nature-sea` | 大海 |
| `nature-lake` | 湖泊 |
| `nature-waterfall` | 瀑布 |
| `nature-cave` | 洞穴 |
| `nature-cliff` | 懸崖 |
| `nature-mud` | 泥巴 |
| `nature-stone` | 石頭 |
| `nature-desert` | 沙漠 |
| `nature-island` | 島嶼 |
| `nature-sprout` | 發芽 |
| `nature-garden` | 花園 |
| `nature-well` | 水井 |
| `nature-fallen-leaves` | 落葉 |

## 天氣天象（category: `weather`，23 個）

| id | 中文名 |
| --- | --- |
| `weather-sun` | 太陽 |
| `weather-moon` | 月亮 |
| `weather-star` | 星星 |
| `weather-eclipse` | 日蝕 |
| `weather-rain` | 下雨 |
| `weather-rainbow` | 彩虹 |
| `weather-thunder` | 打雷 |
| `weather-lightning` | 閃電 |
| `weather-snow` | 下雪 |
| `weather-typhoon` | 颱風 |
| `weather-earthquake` | 地震 |
| `weather-flood` | 水災 |
| `weather-fire` | 火 |
| `weather-tsunami` | 海嘯 |
| `weather-wind` | 大風 |
| `weather-fog` | 濃霧 |
| `weather-dark-clouds` | 烏雲 |
| `weather-meteor` | 流星 |
| `weather-sunrise` | 日出 |
| `weather-sunset` | 夕陽 |
| `weather-hail` | 冰雹 |
| `weather-drought` | 乾旱 |
| `weather-sky-falling` | 天塌下來 |

## 人物（category: `person`，23 個）

| id | 中文名 |
| --- | --- |
| `person-baby` | 嬰兒 |
| `person-pregnancy` | 懷孕 |
| `person-ex` | 前任 |
| `person-spouse` | 配偶 |
| `person-mother` | 母親 |
| `person-father` | 父親 |
| `person-child` | 小孩 |
| `person-stranger` | 陌生人 |
| `person-celebrity` | 明星 |
| `person-thief` | 小偷 |
| `person-police` | 警察 |
| `person-doctor` | 醫生 |
| `person-teacher` | 老師 |
| `person-friend` | 朋友 |
| `person-enemy` | 仇人 |
| `person-crowd` | 人群 |
| `person-twins` | 雙胞胎 |
| `person-bride` | 新娘 |
| `person-elder` | 老人 |
| `person-boss` | 老闆 |
| `person-classmate` | 老同學 |
| `person-soldier` | 軍人 |
| `person-beggar` | 乞丐 |

## 場景地點（category: `place`，25 個）

| id | 中文名 |
| --- | --- |
| `place-toilet` | 廁所 |
| `place-school` | 學校 |
| `place-hospital` | 醫院 |
| `place-temple` | 廟宇 |
| `place-cemetery` | 墓地 |
| `place-old-home` | 老家 |
| `place-elevator` | 電梯 |
| `place-stairs` | 樓梯 |
| `place-bridge` | 橋 |
| `place-tunnel` | 隧道 |
| `place-maze` | 迷宮 |
| `place-market` | 市場 |
| `place-prison` | 監獄 |
| `place-church` | 教堂 |
| `place-ruins` | 廢墟 |
| `place-tall-building` | 高樓 |
| `place-basement` | 地下室 |
| `place-hotel` | 旅館 |
| `place-airport` | 機場 |
| `place-office` | 辦公室 |
| `place-rooftop` | 屋頂 |
| `place-swimming-pool` | 游泳池 |
| `place-kitchen` | 廚房 |
| `place-amusement-park` | 遊樂園 |
| `place-library` | 圖書館 |

## 行動（category: `action`，28 個）

| id | 中文名 |
| --- | --- |
| `action-chased` | 被追 |
| `action-flying` | 飛行 |
| `action-falling` | 墜落 |
| `action-exam` | 考試 |
| `action-running-slow` | 跑不動 |
| `action-drowning` | 溺水 |
| `action-climbing` | 攀爬 |
| `action-swimming` | 游泳 |
| `action-late` | 遲到 |
| `action-lost` | 迷路 |
| `action-hiding` | 躲藏 |
| `action-fighting` | 打架 |
| `action-killing` | 殺人 |
| `action-being-killed` | 被殺 |
| `action-crying` | 哭泣 |
| `action-naked` | 裸體 |
| `action-cant-scream` | 叫不出聲 |
| `action-searching` | 找東西 |
| `action-quarrel` | 吵架 |
| `action-kissing` | 接吻 |
| `action-affair` | 外遇 |
| `action-moving` | 搬家 |
| `action-stealing` | 偷東西 |
| `action-haircut` | 剪頭髮 |
| `action-shot` | 中槍 |
| `action-bathing` | 洗澡 |
| `action-dancing` | 跳舞 |
| `action-singing` | 唱歌 |

## 物品（category: `object`，25 個）

| id | 中文名 |
| --- | --- |
| `object-money` | 撿到錢 |
| `object-gold` | 黃金 |
| `object-jewelry` | 珠寶 |
| `object-ring` | 戒指 |
| `object-shoes` | 鞋子 |
| `object-clothes` | 衣服 |
| `object-key` | 鑰匙 |
| `object-door` | 門 |
| `object-mirror` | 鏡子 |
| `object-knife` | 刀 |
| `object-gun` | 槍 |
| `object-phone` | 手機 |
| `object-umbrella` | 雨傘 |
| `object-coffin` | 棺材 |
| `object-photo` | 照片 |
| `object-letter` | 信件 |
| `object-clock` | 時鐘 |
| `object-candle` | 蠟燭 |
| `object-book` | 書 |
| `object-bag` | 包包 |
| `object-glasses` | 眼鏡 |
| `object-broken-glass` | 玻璃碎裂 |
| `object-red-envelope` | 紅包 |
| `object-doll` | 娃娃 |
| `object-scissors` | 剪刀 |

## 身體（category: `body`，20 個）

| id | 中文名 |
| --- | --- |
| `body-teeth-falling` | 牙齒掉落 |
| `body-hair-loss` | 掉髮 |
| `body-white-hair` | 白頭髮 |
| `body-blood` | 流血 |
| `body-wound` | 受傷 |
| `body-blind` | 看不見 |
| `body-feces` | 大便 |
| `body-urine` | 尿 |
| `body-vomit` | 嘔吐 |
| `body-sick` | 生病 |
| `body-fracture` | 骨折 |
| `body-fat` | 變胖 |
| `body-thin` | 變瘦 |
| `body-face-change` | 臉變樣 |
| `body-nails` | 指甲 |
| `body-pain` | 疼痛 |
| `body-cant-speak` | 說不出話 |
| `body-missing-limb` | 斷手斷腳 |
| `body-aging` | 變老 |
| `body-young` | 變年輕 |

## 飲食（category: `food`，21 個）

| id | 中文名 |
| --- | --- |
| `food-eating` | 吃飯 |
| `food-rice` | 白飯 |
| `food-noodles` | 麵 |
| `food-dumplings` | 餃子 |
| `food-meat` | 肉 |
| `food-candy` | 糖果 |
| `food-cake` | 蛋糕 |
| `food-fruit` | 水果 |
| `food-egg` | 蛋 |
| `food-milk` | 牛奶 |
| `food-wine` | 酒 |
| `food-tea` | 茶 |
| `food-drinking-water` | 喝水 |
| `food-hungry` | 飢餓 |
| `food-feast` | 宴席 |
| `food-cooking` | 煮飯 |
| `food-rotten` | 食物腐壞 |
| `food-vegetables` | 蔬菜 |
| `food-soup` | 湯 |
| `food-bread` | 麵包 |
| `food-peach` | 桃子 |

## 交通（category: `transport`，20 個）

| id | 中文名 |
| --- | --- |
| `transport-driving` | 開車 |
| `transport-car-crash` | 車禍 |
| `transport-brake-failure` | 煞車失靈 |
| `transport-miss-train` | 趕不上車 |
| `transport-train` | 火車 |
| `transport-bus` | 公車 |
| `transport-airplane` | 搭飛機 |
| `transport-plane-crash` | 墜機 |
| `transport-boat` | 坐船 |
| `transport-boat-sinking` | 船沉 |
| `transport-bicycle` | 腳踏車 |
| `transport-motorcycle` | 機車 |
| `transport-traffic-jam` | 塞車 |
| `transport-station` | 車站 |
| `transport-ticket` | 車票 |
| `transport-taxi` | 計程車 |
| `transport-mrt` | 捷運 |
| `transport-flat-tire` | 爆胎 |
| `transport-luggage` | 行李 |
| `transport-crossing-road` | 過馬路 |

## 靈異神怪（category: `ghost`，20 個）

| id | 中文名 |
| --- | --- |
| `ghost-deceased-relative` | 已故親人 |
| `ghost-ghost` | 鬼 |
| `ghost-sleep-paralysis` | 鬼壓床 |
| `ghost-god` | 神明 |
| `ghost-deity-message` | 神明託夢 |
| `ghost-zombie` | 殭屍 |
| `ghost-demon` | 惡魔 |
| `ghost-possessed` | 被附身 |
| `ghost-funeral` | 喪禮 |
| `ghost-angel` | 天使 |
| `ghost-hell` | 地獄 |
| `ghost-heaven` | 天堂 |
| `ghost-fortune-teller` | 算命 |
| `ghost-praying` | 拜拜 |
| `ghost-talisman` | 符咒 |
| `ghost-haunted-house` | 鬼屋 |
| `ghost-buddha` | 佛祖 |
| `ghost-soul-leaving` | 靈魂出竅 |
| `ghost-past-life` | 前世 |
| `ghost-money` | 燒紙錢 |

## 情緒事件（category: `event`，22 個）

| id | 中文名 |
| --- | --- |
| `event-own-death` | 自己死掉 |
| `event-other-death` | 別人死掉 |
| `event-wedding` | 婚禮 |
| `event-divorce` | 離婚 |
| `event-breakup` | 分手 |
| `event-lottery` | 中獎 |
| `event-lost-wallet` | 錢包不見 |
| `event-war` | 戰爭 |
| `event-apocalypse` | 世界末日 |
| `event-birthday` | 生日 |
| `event-party` | 派對 |
| `event-robbed` | 被搶劫 |
| `event-kidnapped` | 被綁架 |
| `event-fired` | 被開除 |
| `event-promotion` | 升遷 |
| `event-betrayal` | 被背叛 |
| `event-reunion` | 重逢 |
| `event-graduation` | 畢業 |
| `event-recurring-dream` | 重複的夢 |
| `event-dream-in-dream` | 夢中夢 |
| `event-treasure` | 挖到寶藏 |
| `event-child-missing` | 小孩不見 |
