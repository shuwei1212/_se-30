# 現代軟體工程課程作品集（董書瑋）

使用**原生 HTML / CSS / JavaScript** 製作的靜態作品集網站：深色科技風、動態粒子背景、作業卡片總覽（可依類型與技術篩選）、每份作業的詳細介紹頁，以及由資料自動計算的技術統計。

- 無框架（沒有 React / Vue / Next.js）、無後端、無資料庫
- 所有路徑皆為相對路徑（`./assets/...`、`#/works`），部署到 GitHub Pages 子路徑（例如 `https://<user>.github.io/<repo>/final/`）也能正常運作

## 目錄結構

```text
final/
├─ index.html              # 單頁入口（Hash 路由）
├─ .nojekyll               # 讓 GitHub Pages 原樣發布底線開頭檔案
├─ README.md               # 本文件
└─ assets/
   ├─ css/style.css        # 全部樣式（深色科技風、動畫、響應式）
   └─ js/
      ├─ data.js           # ★ 個人與作業資料（唯一需要維護的資料檔）
      └─ app.js            # 路由、畫面渲染、篩選、統計、動畫邏輯
```

頁面路由（Hash 路由，GitHub Pages 不需額外設定即可切換頁面）：

| 網址 | 內容 |
|---|---|
| `#/` | 首頁：個人／課程資訊、數字統計、作業精選、使用技術 |
| `#/works` | 作業總覽：搜尋、依**作業類型**與**使用技術**篩選、排序 |
| `#/work/01` | 作業詳細頁：作業名稱主標題＋概述＋重點條列（粗體引言與行內程式碼），側欄顯示資料清單與 GitHub 連結按鈕 |
| `#/stats` | 技術統計：依技術／類型／工具自動計算的長條圖 |

## 本機預覽

任選一種方式即可（**不要**用 `file://` 直接開 `index.html`，瀏覽器對本機檔案的模組／路徑限制可能造成異常；用本機伺服器最穩定）：

```sh
# 方式一：Python（任何有 Python 的電腦）
cd final
python -m http.server 8000
# 開啟 http://localhost:8000
```

```sh
# 方式二：Node.js（免安裝套件，用 npx）
cd final
npx serve .
# 或
npx http-server -p 8000
```

在 VS Code 的話，也可安裝 Live Server 擴充，右鍵 `final/index.html` → *Open with Live Server*。

## 部署到 GitHub Pages

1. 把本 repo（含 `final/`）push 到 GitHub。
2. 到 repo 的 **Settings → Pages**：
   - **第一種（推薦，網址含 `/final/`）**：Source 選擇分支的 `/ (root)`，
     網站網址為 `https://<使用者>.github.io/<repo>/final/`，
     本專案的相對路徑已針對這種子路徑部署設計，可直接運作。
   - **第二種（網址在根目錄）**：GitHub Pages 傳統版只能選 repo 根目錄或 `/docs`。
     若想讓作品集出現在網站根目錄，請把 `final/` 內的檔案複製到 repo 根目錄
     （或改用 GitHub Actions 部署，細節可搜尋 GitHub Pages Actions 範例）。
3. 等待 Pages 建置完成，用畫面上的網址開啟確認。

## 如何新增 / 修改作業資料

全部集中在 `assets/js/data.js`，不需改 `app.js`：

1. 在 `ASSIGNMENTS` 陣列複製一份現有物件，改 `id`、`week`、`title` 等欄位。
2. `type` 填新的類型名稱即可，篩選按鈕與統計會自動產生。
3. `tech` / `tools` 填寫後會自動進入篩選與統計圖表。
4. `repoUrl`（`SITE_INFO`）：已連結到本 repo，換 repo 時只改這一處。

每份作業目前的欄位都依各作業 `README.md` 與實際檔案填寫；尚未提供的內容一律留 `null` 或顯示「待補充」，不會捏造。

## 待補充資料清單

以下欄位在 `assets/js/data.js` 標示為 `TODO` / `null`，補上後網站會自動顯示：

- [ ] 10 號套件正式發布連結（npm / JSR）

## 設計與效能說明

- 深色科技風：`#05070d` 深底、青色（`#22d3ee`）與紫色（`#a78bfa`）漸層、等寬字終端機風格。
- 背景為 Canvas 粒子網路，數量依畫面大小計算（上限 70 點），分頁切到背景時自動暫停，並尊重 `prefers-reduced-motion`。
- 動畫只使用 `transform` / `opacity`（卡片 hover、滾動淡入、頁面切換），不觸發版面重排。
- 無任何外部 CDN 字體或框架，離線或慢速網路也能完整呈現。
