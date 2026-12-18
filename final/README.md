每週檢驗表格

第幾週 |  習題內容 | 有上課且準時繳交 |  補交 | 附上請假證明 | 作業連結
-------|----------|--------------------|-----|----------------|-------------
10|寫一個套件發在公開的套件庫上面|是| | |[10](https://github.com/shuwei1212/_se-30/tree/main/10)
11|整理你期末要繳交的作品|是| | |[final](https://github.com/shuwei1212/_se-30/tree/main/final)
12|透過 AI 教會自己從 LLM API 到 Agent 是怎麼建構出來的|是| | |[12](https://github.com/shuwei1212/_se-30/tree/main/12)
13|用 AI 和 minilib ，學習 lean 數學證明|是| | |[13](https://github.com/shuwei1212/_se-30/tree/main/13) 
14|展示你的作品(報告)|是| | | 
15|展示你的作品(報告)|是| | | 

# 現代軟體工程課程作品集（董書瑋）

使用**原生 HTML / CSS / JavaScript** 製作的靜態作品集網站：深色科技風、動態粒子背景、作業卡片總覽（可依類型與技術篩選）、每份作業的詳細介紹頁，以及由資料自動計算的技術統計。

- 無框架（沒有 React / Vue / Next.js）、無後端、無資料庫
- 所有路徑皆為相對路徑（`./assets/...`、`#/works`），部署到 GitHub Pages 子路徑（例如 `https://<user>.github.io/<repo>/final/`）也能正常運作

## 期末成果展示網站

GitHub Pages 線上版：
https://shuwei1212.github.io/_se-30/final/

網站原始碼：
https://github.com/shuwei1212/_se-30/tree/main/final

本機預覽：

cd final
python -m http.server 8000

開啟 http://localhost:8000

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

## 如何新增 / 修改作業資料

全部集中在 `assets/js/data.js`，不需改 `app.js`：

1. 在 `ASSIGNMENTS` 陣列複製一份現有物件，改 `id`、`week`、`title` 等欄位。
2. `type` 填新的類型名稱即可，篩選按鈕與統計會自動產生。
3. `tech` / `tools` 填寫後會自動進入篩選與統計圖表。
4. `repoUrl`（`SITE_INFO`）：已連結到本 repo，換 repo 時只改這一處。

每份作業目前的欄位都依各作業 `README.md` 與實際檔案填寫；尚未提供的內容一律留 `null` 或顯示「待補充」，不會捏造。

## 各週作業深度解析

> 分析依據：各週 `README.md` 與 repo 內實際原始碼、測試檔盤點（不以標題臆測）。
> 評斷面向：問題定義、架構分層、驗證強度、設計取捨是否誠實、與前後週次的銜接。
> 第 5 週依 `midterm/README.md` 標示為放假、repo 無對應產出；第 11、14 週在 repo 內亦無對應資料夾，故不列入解析、不推測內容。

### 總覽

| 週次 | 專案 | 類型 | 驗證證據 | 一句評斷 |
|---|---|---|---|---|
| 1 | mycurl | CLI 工具 | `cli`／`request` 兩組測試、本機 HTTP server | 以零依賴重寫完整 HTTP 用戶端，邊界條件處理最扎實的入門作 |
| 2 | 金門大學校務系統 Demo | Web 系統 | 21 項測試（登入／權限／選課／成績等） | 三角色權限與商業規則（衝堂、額滿）是本作核心，不是頁面堆疊 |
| 3 | 報價工坊 QuoteDesk | Web 系統 | 21 項測試（金額邊界、XSS、匯出等） | 從「會寫網站」進階到「會定義有價值的產品」：先試算、再產單 |
| 4 | Git 分支與合併示範 | 版本控制 | 完整指令紀錄（母／子雙專案） | 規模最小，但建立了後續每週交付的工作流地基 |
| 6 | DockerBoard | 容器部署 | 13 項單元測試、pg-mem 模擬 E2E；**Docker 未實跑** | 基建深度最高（網路隔離、健康檢查、volume 實驗），誠實標示未驗證部分 |
| 7 | TaskLane | 測試 | 三層共 28 項（單元 18／系統 4／E2E 6） | 全作品集測試方法論最完整的一週：同一 app 三層守門 |
| 8 | QuoteDesk Studio | Web 系統 | 33 項測試（三組）＋ `node --check` | 在第 3 週基礎上加深而非重寫，產品迭代能力最明顯的一作 |
| 9 | Cloudflare Guestbook | 雲端部署 | 無自動測試；`database_id` 為 placeholder | 最小全端切片，概念完整但部署閉環尚未在本 repo 留證 |
| 10 | create-cf-guestbook | 雲端部署 | 僅 `node --check` 語法檢查；**未正式發布** | 從「做一個 app」提升到「發布做 app 的工具」的抽象層練習 |
| 12 | 從 LLM API 到 Agent | AI / Agent | 可執行的 mock-LLM demo（無 API key） | 把 Agent 拆成可理解的工程迴圈，重點在心智模型而非產品 |
| 13 | Lean minilib | 形式化證明 | `Minilib.lean` 定理鏈；**本機未實際編譯** | 規模極小但問題最深：命題即型別、證明即值 |
| 15 | 本作品集網站 | 作品集網站 | 資料驅動渲染、相對路徑部署 | 把散落各週的產出收束成可篩選、可統計的產品本身 |

### 整體學習軌跡

1. **工具層（第 1–2 週）**：先用零依賴 CLI 打通 HTTP 協議，再用校務系統練習完整 Web app 的角色、權限與商業規則，分層模式（`domain`／`db`／`views`／`server`）在此成形，之後第 3、8 週沿用同一骨架。
2. **產品層（第 3、8 週）**：QuoteDesk 從「定價試算＋報價單」演進到「成本毛利＋追蹤＋收款＋版本」，顯示迭代策略——保留同一資料模型與共用 `domain.js`，逐層加深商業流程，而非推倒重寫。
3. **交付與可信度層（第 4、6、7 週）**：Git 工作流、Docker 多容器部署、三層測試，補上「程式如何被交付、部署與證明正確」，這是前段作品最欠缺的一環。
4. **平台層（第 9–10 週）**：從自架 Node server 轉向 Cloudflare Workers＋D1 的無伺服器組合，並進一步把應用包成可發布的腳手架套件，抽象層次再提升一級。
5. **抽象層（第 12–13 週）**：Agent 推理迴圈與 Lean 形式證明，討論的不是功能而是「系統如何推理、證明如何被機器信任」，與前面所有「執行系統」形成對照，最後在第 15 週收束為資料驅動的作品集網站。

貫穿全程的共同原則有三：**零／低依賴**（多數週次只用 Node.js 內建模組，例外是第 6 週的 `pg`、第 7 週的 Playwright）、**伺服器（或後端）是唯一權威**（前端數字一律重算、不信任 client 輸入）、**local-first**（資料留在本機 JSON 檔或 SQLite，可匯出備份）。這三點同時是優點（可稽核、易重現）與限制來源（無登入、無 CSRF、無高併發資料層），各週 README 對此大多有誠實記載。

### 第 01 週｜mycurl：用零依賴重寫 HTTP 用戶端

- **做了什麼**：不只是單一 `GET`，而是補齊 curl 的主要操作面——六種 HTTP 方法、`-H` 自訂標頭、`-d`／`--json`／`-F` multipart／`-G` 查詢字串、跟隨重新導向（`-L`＋`--max-redirs` 預設 10）、`gzip`／`deflate`／`br` 自動解壓縮、`-o`／`-O` 輸出、`-i`／`-I` 顯示標頭，以及 `-u` 基本驗證、`-b` Cookie、`-m` 逾時、`-k` 跳過 TLS 檢查、`-v` 詳細模式、`-w` 傳輸統計、`--fail`。
- **架構**：`src/cli.js` 負責參數解析與輸出、`src/request.js` 負責請求核心，刻意分成兩檔，讓「命令列介面」與「HTTP 邏輯」可分別測試；整體零第三方依賴，迫使直接面對 Node 內建 `http`／`zlib` 等 API。
- **驗證**：`test/cli.test.js` 與 `test/request.test.js` 會啟動本機 HTTP server，涵蓋標頭、重新導向、壓縮、逾時、檔案輸出與 multipart——難點不在發出請求，而在重導次數上限、內容編碼解壓縮、`@file`／`@-` 資料來源與錯誤狀態碼等邊界條件，這些都有被測到。
- **限制**：測試對象是自架的本機 server，屬契約測試而非對外網站的相容性驗證；README 未提 HTTP/2 或 cookie jar 持久化等進階項目，定位是「完整可用的核心子集」。

### 第 02 週｜金門大學校務系統 Demo：權限與商業規則才是核心

- **做了什麼**：學生／教師／管理員三角色系統，含登入、選課退選、課表（週一至週五、第 1–8 節）、成績與 GPA、課程管理與公告。表面功能多，但真正的工程量在規則：選課檢查重複、額滿與衝堂，成績只接受 0–100，新增課程檢查代碼格式、數值範圍與教師同時段衝堂。
- **架構**：`app.js`（路由、session 與權限）、`db.js`（JSON 存取＋商業規則）、`domain.js`（課表、成績、GPA 純計算）、`views.js`（SSR 樣板）、`seed.js`（示範資料）。這個分層在後續第 3、8 週被沿用，是全學期最常被複製的骨架。
- **權限細節**：`sid` session cookie 維持 8 小時、未登入導向登入頁、權限不足回 403、表單採 Post-Redirect-GET 避免重複送出——已具備正式系統應有的基本習慣。
- **驗證與限制**：21 項測試涵蓋登入、權限、選課、衝堂、退選、成績輸入、課程新增、公告、靜態資源與登出。README 明確聲明這是教學 demo：密碼明碼存放 seed、session 存記憶體、資料存本機 JSON，上線須換資料庫、密碼雜湊、CSRF 與 HTTPS。這個「知道自己不適合上生產」本身就是工程素養的一部分。

### 第 03 週｜報價工坊 QuoteDesk：從寫網站到定義產品

- **差異化定位**：多數報價工具只幫忙排版；QuoteDesk 先做定價試算（工時×時薪＋其他成本＋管理負擔＋風險預備＋目標利潤＋稅金），算出毛利與建議報價，再產出可列印的正式報價單（營業稅、統一編號、國字大寫金額、訂金／尾款）。產品思維（使用者痛點、商業模式、台灣在地化）寫得比程式碼更詳細，這是第 3 週「有價值專案」的核心要求。
- **關鍵設計**：① `public/domain.js` 同時被瀏覽器與 Node 匯入，前端預覽與伺服器計算共用同一套公式；② 伺服器端重算所有金額（小計、折扣、稅額、總計），前端只送數量與單價；③ 建立報價時保存賣方快照，之後改公司設定不會污染歷史報價單。
- **驗證**：21 項測試特別加強金額邊界（國字大寫的零、萬、億、兆、角、分與負數）、每日編號遞增、日期加減、XSS 跳脫與靜態路徑穿越防護，並設定 CSP 等安全標頭。
- **限制與伏筆**：無登入與 CSRF、JSON 檔不適合多人併發寫入。值得注意的是，README 的後續路線明列「Docker 化、Cloudflare 部署、E2E 測試」——而這正是第 6、9、7 週實際走過的路，顯示規劃與執行有銜接。

### 第 04 週｜Git 分支與合併：規模最小、不可或缺的地基

- **內容**：母專案（`git-examples`）完整操作一輪：`git remote -v` 檢視遠端、`git checkout -b developGitBranch` 建分支、`git branch` 確認、`git add`／`commit`、`push origin developGitBranch`、切回 `main` 後 `merge` 並推送；子專案（fork 後的 `shuwei1212/git-examples`）再操作一次 clone、commit、push，對照「自己專案」與「fork 專案」的遠端差異。
- **解析**：本週只有一份 51 行的指令紀錄、無程式碼，深度不在自動化而在可追溯：每一步指令與目的都留檔，遇到分支／遠端問題時可回查。它示範的是開發工作流最小閉環（分支→推送→合併→主線），後續每週的交付都建立在此之上。
- **未涵蓋**：衝突解決、Pull Request、code review、tag 與 rebase 等進階流程沒有出現——作為第 4 週的入門紀錄是合理的，但若要稱「git flow」尚只完成了基礎的一段。

### 第 06 週｜DockerBoard：基建深度最高，但未實跑的一週

- **架構**：四服務由 Compose 串起——nginx（唯一對外入口，容器內 `:80`、主機 `${APP_PORT:-8080}`，`/` 轉 web、`/api/stats` 直轉 stats）、Node.js 22 `web`（SSR 儀表板＋查 PostgreSQL）、Python 3.12 `stats`（只用標準庫讀系統資訊）、PostgreSQL 16（`pgdata` named volume＋`db/init.sql` 初始化）。
- **工程細節**（本週最有含金量的部分）：frontend／backend 雙網路隔離（db 只在 `internal: true` 的 backend，nginx 與 stats 無法直連）、只有 nginx 發布到主機、`service_healthy` 驅動啟動順序、web 健康檢查實際執行 `SELECT 1`、多階段建置＋`npm ci` 層快取、非 root＋唯讀檔案系統＋`cap_drop: ALL`、參數化 SQL、SSR 頁面 `script-src 'none'`、日誌輪替、`SIGTERM` graceful shutdown。持久化則設計成三段實驗（restart／`down` 保留資料、`down -v` 回到種子狀態），把 volume 概念做成可觀察的現象。
- **驗證（誠實分級）**：Node 單元測試 13 項通過、HTML 驗證 0 errors、Compose YAML 與 SQL 經解析與 `pg-mem` 模擬驗證、Python stats 本機實測。但 README 明確寫出：開發主機未安裝 Docker，**`docker compose up --build` 從未實跑**，`pg-mem` 的相容性不能取代真正的 `postgres:16-alpine`。這是全作品集最重要的「未驗證」標示——程式碼與設定已備齊，上線前必須先補一次真實建置。
- **其他取捨**：密碼寫在 `.env`（已 gitignore）且須 URL-safe，改密碼後 volume 已存在時不會自動生效，README 有專節說明，這類「踩坑紀錄」比功能清單更有參考價值。

### 第 07 週｜TaskLane：三層測試如何分工守同一個 app

- **三層設計**：單元測試（18 項）直接測 `validation.js` 與 JSON `store.js`——標題 trim 與空白壓縮、Unicode code point 長度計算（避免 emoji 被誤算）、優先順序正規化、排序／篩選／統計、回傳 clone 防外部污染、損壞 JSON 拒絕載入；系統測試（4 項）啟動真正的 HTTP server（`port: 0`）以 `fetch` 測 API 契約，涵蓋狀態碼、錯誤碼（400／404／413／415）、安全標頭與重啟後持久化；E2E（6 項）用 Playwright 操作無頭 Chrome，從使用者角度測新增、篩選、刪除、重新整理後資料仍在、空標題攔截與 500 錯誤畫面呈現。
- **測試紀律**：`npm test` 只跑單元＋系統以保持回饋快速，`test:all` 才含 E2E；測試使用暫存目錄與獨立的 `e2e-tasks.json`、Playwright 單一 worker、每案例前後清空資料，避免互相污染。這是金字塔分工的正確示範：越底層越快、越上層越貼近真實使用者。
- **伺服器細節**：零框架（Node 內建模組）＋驗證模組與 store 分離、請求上限 64 KiB、寫檔以 promise chain 串行化避免競態覆蓋、前端以 `textContent` 建節點防 XSS、靜態檔案固定白名單。
- **限制**：無帳號、無 CSRF（無 cookie session 場景下屬可接受取捨）、JSON 檔多人同時寫入仍可能互相覆蓋、E2E 依賴本機 Chrome channel 而非 Playwright 自帶瀏覽器，CI 需另行安裝。

### 第 08 週｜QuoteDesk Studio：在同一骨架上加深的產品迭代

- **加深的五個層次**（對照第 3 週）：項目新增內部成本欄位 → 成本、毛利、毛利率（以折扣後未稅金額為分母，低於公司門檻時警示，列印版隱藏）；追蹤日／追蹤備註／逾期與 7 天內分類；多筆收款登記並自動計算已收／待收／超收、阻擋超收與已婉拒案件收款；編輯前保存版本快照（上限 20 筆）且還原時保留付款紀錄；CSV 匯出與儀表板分析（成交毛利率、待收款、低毛利案件數）。
- **設計關鍵**：前後端共用同一 `computeTotals()` 公式、伺服器重算為唯一權威、列印版以 `.no-print` 隔離客戶可見資訊與內部管理資訊、版本快照刻意不含付款與版本本身避免回滾收款。四個取捨都說明作者想過「資料一致性」而非只是加按鈕。
- **驗證**：33 項測試分 `domain`／`db`／`app` 三組，涵蓋毛利、追蹤狀態、收款防超收、版本還原、篩選、JSON／CSV 匯出與 XSS；另以 `npm run check` 對 8 個 JS 檔跑 `node --check`。這是全 repo 測試數最多的一週，也回應第 7 週學到的分層測試。
- **限制**：仍為單人 local-first——JSON 同步整檔寫入、無登入／權限／CSRF、CSV 不含逐筆收款明細、「7 天內」為固定窗口。骨架與第 3 週相同是刻意的：迭代穩定性好，但資料層天花板未被突破（SQLite 化列在後續路線）。

### 第 09 週｜Cloudflare Guestbook：最小全端，但部署尚未留證

- **做了什麼**：`public/` 靜態前端（Workers Assets 提供）、`src/worker.js` 後端路由、`schema.sql` D1（SQLite）資料表、`wrangler.jsonc` 設定。API 只有三條：`GET /api/messages`（最新 50 筆）、`POST /api/messages`、`GET /api/health`。
- **值得注意的細節**：Worker 以 `env.DB.prepare(...).bind(...)` 參數化寫入（防 SQL injection）、server 端 trim 並截斷長度（名稱 40 字、留言 280 字）、以 `ASSETS.fetch` 兜底靜態資源、JSON body 解析失敗回 400。程式碼只有約 60 行，卻是一條完整的「前端—API—資料庫」雲端閉環。
- **解析**：本週的學習重點是範式轉移——從自架 Node server（第 1–3、7–8 週）轉向邊緣無伺服器：部署主要就是組態工作（`database_id`、本機／遠端 D1 初始化）。但 repo 內無自動測試、`wrangler.jsonc` 的 `database_id` 仍為 placeholder、README 未附實際 `*.workers.dev` 網址或部署截圖，故只能評為「可部署的範例」而非「已部署的證據」，這是誠實邊界、非缺失隱瞞。
- **安全說明**：README 特別提醒 secret 不得寫入 repo、應用 `wrangler secret`；`database_id` 非機密但屬帳號資源識別，部署前自行更換。

### 第 10 週｜create-cf-guestbook：把一次性專案包成可發布的套件

- **定位躍升**：第 9 週是「做一個留言板」，本週是「發布一個能產生留言板的工具」——`src/cli.mjs`（含 `--force` 防覆寫非空目錄、`--list` 列出範本、`-h` 說明）＋ `src/index.mjs` 的 `copyTemplate` API，範本統一放在 `template/`（複製第 9 週成品，含自身 `package.json` 與 `wrangler.jsonc`），主要發布到 npm（`create-cf-guestbook`），JSR（`@se30/create-cf-guestbook`）為備援。
- **使用流程**：`npx create-cf-guestbook my-app` → `npm install` → Wrangler 登入 → 建立 D1 → 填入 `database_id` → 初始化遠端資料庫 → 部署。護欄設計（目的目錄非空時拒絕、需 `--force`）體現腳手架工具應有的基本安全習慣。
- **未完成部分（README 與原始碼皆可查證）**：套件尚未正式 `npm publish`（版本 `0.1.0`、README 寫明「發布後」與本機驗證指令）、`package.json` 的 `repository.url` 仍為 `git+https://example.invalid/se30.git` placeholder、`npm test` 只做兩個入口的 `node --check` 語法檢查、無範本複製的功能測試。產出的專案仍需使用者手填 `database_id`，這與第 9 週的同一個人工步驟一脈相承。
- **解析**：本作的價值在抽象層次而非功能量——它證明作者理解「可重複交付的工具」與「一次性作業」的差別（範本自包含、`files` 欄位界定發布內容、CLI 與 API 分離），但發布閉環（公開套件頁、安裝實測）尚待補完。

### 第 12 週｜從 LLM API 到 Agent：拆解黑盒的心智模型課

- **建構階梯**：Level 0 單次呼叫（prompt／messages／temperature／max tokens／streaming）→ Level 1 多輪對話（記憶＝重送歷史，代價是成本與上下文爆掉，對策為摘要、滑動視窗、RAG）→ Level 2 Tool Use（模型只產生結構化呼叫意圖，**執行與權限在程式端**）→ Level 3 Agent 迴圈（Plan→Act→Observe→Reflect）→ Level 4 工程配件（工具 schema、狀態管理、最大步數／超時等停止條件、每步 log、最小權限與白名單、固定任務集評估）。
- **可執行 demo**：`agent-demo.mjs`（約 70 行、零依賴、免 API key）以規則式 `mockLLM` 替身串起迴圈——最多 5 步、無工具呼叫即結束、有呼叫就執行本地工具（`get_time`、以白名單正則驗證算式的 `calculator`）並把結果以 tool 訊息回填。註解明示真實 LLM API 的替換點，結構與筆記的偽碼一一對應。
- **關鍵領悟**（筆記反覆強調）：Agent 的能力邊界由「你給它的工具」決定，而非模型本身；常見迷思是把模型誤認為執行者、或認為 Agent 必優於單次 prompt（實則更慢、更貴、更易錯）。自學法一節（先最小可跑、再逐層加能力、自我檢查題）本身即是可遷移的學習方法。
- **限制**：mock LLM 只驗證迴圈骨架，未接任何真實 API、未做評估集與 prompt injection 防護實作；屬概念與骨架層級的自學產出，定位清楚。

### 第 13 週｜Lean minilib：極小函式庫，證明即型別檢查

- **做了什麼**：無 `import`、從零定義 Peano 自然數 `MyNat`（`zero`／`succ`）與遞迴 `add`（對第二參數遞迴），再依序證明引理鏈：`add_zero`、`add_succ`（皆 `rfl`，定義上相等）、`zero_add`、`succ_add`（歸納）、`add_comm`（重用前面引理，核心一步是 `Eq.trans` 串接 `congrArg` 與 `succ_add` 的對稱式），最後以 `and_swap` 體會 Curry-Howard 對應，並同時寫出 tactic 版與 proof-term 版（`and_swap_term`）。
- **核心理解**：Lean 只信型別檢查——命題即型別（`Prop`）、證明即該型別的值，`rfl` 通過是因為兩邊在定義展開下相等，tactic 只是產生 proof term 的工具，型別不對就會被 kernel 拒絕。README 以 `zero_add` 逐格拆解歸納步驟，說明「展開定義＋套用歸納假設＋直到兩邊同一」的證明模式。
- **與 AI 協作的方式**：先要求極小目標（不用 Mathlib、先做 3–5 個定理）、要求每個 tactic 附合法性解釋、追問「這步錯了 Lean 會卡在哪」——把 AI 當對照講解者而非答案機。
- **限制**：本機未安裝 `lean`／`lake`，`Minilib.lean` 未實際編譯驗證，檢查方式為教學範例對照。與第 6 週同屬「誠實標示未實跑」組別，但本作僅 61 行、證明結構為標準教學寫法，補驗證的成本最低。

### 第 15 週（期末）｜作品集網站：把作品集本身做成產品

- **做法**：原生 HTML／CSS／JavaScript（無框架、無後端、無 CDN），Hash 路由（`#/`、`#/works`、`#/work/:id`、`#/stats`）適配 GitHub Pages 子路徑；全部作業資料集中在 `assets/js/data.js`，卡片、類型／技術雙篩選、統計圖表與詳細頁皆由它自動產生，新增一週作業只需補一個物件——與第 3、8 週「共用 domain、伺服器為權威」的資料驅動思路一脈相承。
- **取捨**：效能面只用 `transform`／`opacity` 動畫、背景粒子依畫面大小計算並於分頁背景時暫停、尊重 `prefers-reduced-motion`、全部相對路徑（`./assets/...`），確保在 `…github.io/<repo>/final/` 子路徑下也能運作。
- **解析**：期末作的價值不在單頁視覺，而在把 11 份分散產出收成「可瀏覽、可篩選、可統計」的單一介面，且明文要求未提供的內容留空不捏造——與全學期「誠實標示未驗證」的作風一致。

### 跨週比較：驗證強度與未實跑清單

| 項目 | 狀態 | 證據強度 |
|---|---|---|
| 第 1–3、7–8 週 | 自動測試完整（第 1 週兩組整合／單元測試；第 2、3 週各 21 項、第 7 週 28 項、第 8 週 33 項；測試檔可查） | 強：可重跑驗證 |
| 第 6 週 | 單元測試與模擬 E2E 通過，Docker 尚未實跑（無 Docker 主機） | 中：設定與邏輯已驗，runtime 未驗 |
| 第 9–10 週 | 無功能測試、無部署 URL、`database_id`／套件皆未正式上線 | 弱：屬可部署範例，待補閉環 |
| 第 12 週 | mock LLM demo 可跑，未接真實 API | 中：骨架已驗，模型能力未驗 |
| 第 13 週 | Lean 程式碼就緒，本機未編譯 | 弱～中：結構合乎教學寫法，待 `lean` 實證 |

### 總評

- **強項**：零依賴 Node 全端能力連貫（第 1–3、7–8 週），且在第 3→8 週展現了真實的產品迭代而非重複造輪子；測試意識逐週增強（整合測試→三層測試→33 項三組測試）；每份 README 都誠實寫出限制與未驗證部分，沒有把未執行的步驟包裝成已通過。
- **主要待補強**：依 CP 值排序為——① 裝 Docker 實跑第 6 週 Compose（唯一會推翻大量設定的未驗證項）；② 裝 Lean 編譯第 13 週（成本最低）；③ 部署第 9 週取得 `workers.dev` 網址並完成第 10 週 npm 發布；④ 全域性的正式化缺口（登入、CSRF、正式資料庫）目前在每週皆以「教學／本機版」如實標示，若要再進一步，應選一週（如第 8 週）做 SQLite＋權限的正式版升級。
- **一句話總結**：這是一套從「寫一個工具」開始，經歷「做一個系統、定義一個產品、部署一組服務、用三層測試守門、發布一個工具」，最後走到「理解推理迴圈與形式證明」的完整軌跡；深度不均勻（第 4、9、12、13 週屬概念／範例層級）是事實，但每一週的邊界都標示得清楚，可信度高於平均。

## 設計與效能說明

- 深色科技風：`#05070d` 深底、青色（`#22d3ee`）與紫色（`#a78bfa`）漸層、等寬字終端機風格。
- 背景為 Canvas 粒子網路，數量依畫面大小計算（上限 70 點），分頁切到背景時自動暫停，並尊重 `prefers-reduced-motion`。
- 動畫只使用 `transform` / `opacity`（卡片 hover、滾動淡入、頁面切換），不觸發版面重排。
- 無任何外部 CDN 字體或框架，離線或慢速網路也能完整呈現。
