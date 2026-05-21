# 風格規範 · Editorial Botanical
> 靜物編輯風 — 暖米色、襯線、線稿、雙語留白

這份文件是這個專案的「設計 DNA」。任何新檔案、新頁面、新延伸作品，
都應沿用以下調性，除非另有指示。

---

## 🎨 色票 Palette

所有顏色都偏暖、低飽和度，像舊紙、像亞麻、像未漂白的布。
**禁止使用：** 螢光色、鮮豔漸層、純黑、純白、彩虹色、AI 風藍紫漸層。

| 用途 | Token | HEX | 備註 |
|---|---|---|---|
| 主背景 | `--bg` | `#FAF8F3` | 暖米白，像宣紙 |
| 次背景 | `--bg-soft` | `#F4EFE6` | hover、卡片底 |
| 主墨色 | `--ink` | `#2C2620` | 墨棕，不要純黑 |
| 次墨色 | `--ink-soft` | `#6B5F52` | 內文 |
| 淡墨色 | `--ink-light` | `#9B8E80` | 小標、註記 |
| 線色 | `--line` | `#C8B6A6` | 髮絲分隔 |
| 淡線色 | `--line-soft` | `#E0D3C2` | 更輕的分隔 |
| 強調色 | `--accent` | `#A4907C` | 點綴用，極少量 |

四個分組的微妙色調（如有分類需求才用）：
- NT 分析家：`#ECE6DC` 冷米
- NF 外交家：`#F2E4DE` 粉米
- SJ 守護者：`#EFE6D5` 暖米
- SP 探險家：`#E8E4D2` 綠米

需要新色時，用 `oklch()` 在這個調性內延伸，**飽和度不超過 0.04**。

---

## 🔤 字體 Typography

三種字體，各司其職，不混用：

```css
--serif: "Noto Serif TC", "Source Han Serif TC", "Songti TC", serif;
--sans:  "Inter", "Noto Sans TC", system-ui, sans-serif;
--mono:  "JetBrains Mono", "SF Mono", ui-monospace, monospace;
```

| 字體 | 用在哪 | 特徵 |
|---|---|---|
| **Noto Serif TC（襯線）** | 主要中文、大標、內文 | 是這個設計的靈魂，務必使用 |
| **Inter（無襯線）** | 英文小標、UPPERCASE 標籤、按鈕 | 字重 300/400，字距 `0.16em ~ 0.3em`，**全大寫** |
| **JetBrains Mono（等寬）** | 編號、數據、座標、metadata | 帶一種「目錄、檔案編號」的感覺 |

**雷區：** 不要用 Roboto、Arial、Helvetica、系統預設、Fraunces。
**字級節奏：** display 88px / h1 56px / h2 36px / h3 24px / body 17px / small 14px / micro 12px

---

## 📐 版面 Layout

像**美術館圖錄、植物標本卡、Kinfolk 雜誌內頁**。

- **大量留白**：section padding 至少 80–96px，捨得呼吸
- **髮絲線分隔**：`1px solid var(--line-soft)`，**不要陰影**
- **雙語並陳**：中文主標下方常配英文 UPPERCASE 小字（寬字距）
- **編號感**：用 mono 字體加 `01 / 16`、`§ 002`、`No.07` 這類索引
- **網格**：偏好 1px gap 的方格（grid + background line color），不是 box-shadow 卡片
- **對齊**：左右兩端對齊（header 用 space-between），不要置中堆疊

---

## 🌿 插畫 Illustration

**只用線稿 stroke-only，永遠不要填色。**

```css
stroke: var(--ink-soft);
stroke-width: 0.9 ~ 1.1;
fill: none;
stroke-linecap: round;
stroke-linejoin: round;
```

- 主題偏好：植物、花卉、葉脈、礦物、幾何、星象
- 動效偏好：`stroke-dasharray` 描邊漸顯（bloom 動畫）
- **禁止：** 實心 emoji、3D icon、漸層 icon、彩色插圖、AI 生成感的圖

沒有現成圖時，畫**有條紋的 placeholder 方塊**＋等寬字註解，
**絕對不要硬畫一個複雜 SVG 來充數。**

---

## ✨ 動效 Motion

克制、緩慢、像紙在呼吸。

```css
--ease: cubic-bezier(0.22, 1, 0.36, 1);
--ease-soft: cubic-bezier(0.4, 0, 0.2, 1);
```

常用 pattern：
- `fadeIn` 0.6–0.8s（進場）
- `stagger` 0.05s 一個（網格依序浮現）
- `bloom` 2.4s（線稿描邊漸顯）
- hover：背景色淡淡換、`transform: scale(1.08) rotate(-3deg)` 給插畫
- **禁止：** 彈跳、爆炸、彩帶、parallax、滾動劫持

---

## 🗣️ 語氣 Tone of Voice

- **詩意但克制**，不過度抒情
- **雙語並用**，中文是主角，英文是註腳
- 用「綻放」「靜物」「光景」「肌理」這類質感詞，不用「打造」「賦能」「ALL-IN-ONE」
- **完全禁止 emoji**（除非品牌本身用）
- 小標愛用：`§`、`—`、`·`、`No.`、`Chapter`
- 數字喜歡用 mono 字體呈現，像檔案編號

---

## 🚫 一律避免（AI slop 雷區）

- 漸層背景（尤其紫藍粉）
- 圓角＋左邊框彩色強調的「資訊卡」
- 自己手畫複雜 SVG 插圖
- 過度使用 Inter / Roboto / 系統字
- emoji icon
- 「資訊密度爆炸」的圖表 / 數據堆砌
- 玻璃擬態（glassmorphism）、neumorphism
- 滿版鮮豔色塊

---

## 🛠️ 給未來的我（Claude）的執行清單

開工前自我檢查：
- [ ] 背景是 `#FAF8F3` 系暖米，不是純白
- [ ] 用了 Noto Serif TC 當主字
- [ ] 英文小標是 Inter、全大寫、字距 ≥ 0.16em
- [ ] 有 mono 字體出現的編號感元素
- [ ] 分隔線是 1px hairline，不是陰影
- [ ] 插畫是線稿 stroke-only
- [ ] 沒有 emoji、沒有漸層、沒有純黑
- [ ] 留白夠多、節奏夠慢
- [ ] 有中英雙語並陳的編輯感
