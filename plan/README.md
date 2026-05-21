# 十六種綻放 · Sixteen Blooms

一個 MBTI 16 型人格互動網站，每一種人格對應一種花。簡約線條設計、暖米色調、優雅襯線字體。

A minimal, elegant MBTI personality explorer where each of the 16 types blooms as its own flower.

## ✦ Features

- **16 型人格網格** — 4×4 整齊排列，依 NT / NF / SJ / SP 四大類別以細微色調區分
- **獨立花朵插畫** — 每一型對應一朵手繪線條風 SVG 花卉
- **詳細說明頁** — 包含人格描述、四維傾向幾何視覺化、人口分布點陣、適合職業、相容人格、花語與意義
- **綻放動畫** — 花瓣以 stroke-dasharray 逐線描繪
- **頁面切換動效** — 淡入淡出與漸進顯現
- **中英雙語** — Bilingual interface (繁體中文 + English)

## ✦ Tech Stack

- React 18 (via CDN, no build step)
- Babel Standalone (in-browser JSX)
- Vanilla CSS (custom properties, grid, transitions)
- SVG (hand-crafted line illustrations)

## ✦ Run

直接開啟 `index.html` 即可——不需要 build。

```bash
# Or serve locally
python -m http.server 8000
# then visit http://localhost:8000
```

## ✦ Files

```
index.html        # 入口 HTML
styles.css        # 全站樣式
mbti-data.js      # 16 型人格資料（雙語）
flowers.jsx       # 16 朵 SVG 花卉元件
app.jsx           # React 主程式（首頁 + 詳細頁）
```

## ✦ Personality × Flower

| Type | Personality | Flower |
|------|-------------|--------|
| INTJ | 建築師 Architect | 鳶尾 Iris |
| INTP | 邏輯學家 Logician | 毛地黃 Foxglove |
| ENTJ | 指揮官 Commander | 向日葵 Sunflower |
| ENTP | 辯論家 Debater | 蒲公英 Dandelion |
| INFJ | 提倡者 Advocate | 白百合 White Lily |
| INFP | 調停者 Mediator | 紫羅蘭 Violet |
| ENFJ | 主人公 Protagonist | 玫瑰 Rose |
| ENFP | 競選者 Campaigner | 雛菊 Daisy |
| ISTJ | 物流師 Logistician | 鬱金香 Tulip |
| ISFJ | 守衛者 Defender | 鈴蘭 Lily of the Valley |
| ESTJ | 總經理 Executive | 牡丹 Peony |
| ESFJ | 執政官 Consul | 康乃馨 Carnation |
| ISTP | 鑑賞家 Virtuoso | 曇花 Night-blooming Cereus |
| ISFP | 探險家 Adventurer | 櫻花 Cherry Blossom |
| ESTP | 企業家 Entrepreneur | 罌粟 Poppy |
| ESFP | 表演者 Entertainer | 扶桑 Hibiscus |

## ✦ License

MIT
