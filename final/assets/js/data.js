/* ============================================================
   作品集資料（獨立管理）
   ------------------------------------------------------------
   新增一份作業：複製 ASSIGNMENTS 裡任一物件，改欄位即可，
   不需改 app.js，卡片、篩選、統計、詳細頁會自動產生。

   欄位總覽
   - id            作業編號（URL 用，例如 #/work/01）
   - week          週次（顯示 + 排序用）
   - title         作業名稱（取自各作業 README 標題）
   - subtitle      一句話副標
   - type          作業類型（篩選用，新增新字串即可）
   - status        完成狀態
   - summary       卡片摘要（依 README 第一句改寫）
   - headline      詳細頁短句標題（例如「寫一個 curl」）
   - overview      詳細頁概述段落
   - body          詳細頁重點條列陣列（每字串一項，支援 **粗體** 與 `code` 標記）
   - tech          使用技術（篩選 + 統計用）
   - tools         開發工具（統計用）
   - folder        該作業在 repo 根目錄的資料夾名（連結 GitHub 用）

   所有文字依各作業 README 與實際檔案撰寫，未提供的內容不捏造。
   ============================================================ */

const SITE_INFO = {
  name: "董書瑋",
  department: "資訊工程學系",
  school: "金門大學",
  course: "現代軟體工程",
  teacher: "陳鍾誠",
  semester: "115 學年上學期",
  repoUrl: "https://github.com/shuwei1212/_se-30", /* 依根目錄 / midterm README */
  intro:
    "資訊工程學系學生，透過「現代軟體工程」課程實作一系列小型系統：從 HTTP 命令列工具、校務系統、報價工作台，到 Docker 多容器、網站測試、Cloudflare 部署、LLM Agent 與 Lean 證明。",
};

const ASSIGNMENTS = [
  {
    id: "01",
    week: 1,
    title: "mycurl",
    subtitle: "類似 curl 的 HTTP 命令列工具",
    type: "CLI 工具",
    status: "已完成",
    summary: "只用 Node.js 內建模組實作 HTTP 命令列工具，支援多種 HTTP 方法、自訂標頭、表單與 JSON、上傳與下載，跟隨重新導向並自動解壓縮回應。",
    headline: "寫一個 curl",
    overview: "一個類似 curl 的 HTTP 命令列工具，只使用 Node.js 內建模組實作，沒有任何第三方依賴。",
    body: [
      "**四種以上 HTTP 方法與自訂請求**：支援 `GET`、`POST`、`PUT`、`DELETE`、`PATCH`、`HEAD`，並提供自訂標頭（`-H`）、表單資料（`-d`）、JSON（`--json`）與 multipart 上傳（`-F`），也能把上傳資料附加到查詢字串（`-G`）。",
      "**重新導向、解壓縮與輸出**：跟隨重新導向（`-L`）並限制最大次數，自動解壓縮 `gzip`、`deflate`、`br` 回應；可將結果輸出到檔案（`-o`）、以遠端檔名儲存（`-O`），或顯示回應標頭（`-i`、`-I`）。",
      "**零依賴與測試**：核心邏輯放在 `src/cli.js` 與 `src/request.js`，只用 Node.js 內建模組，直接以 `node src/cli.js` 執行，並附 `cli` 與 `request` 兩組單元測試（`test/`）驗證行為。",
    ],
    tech: ["JavaScript", "Node.js", "HTTP"],
    tools: ["npm", "Node.js 測試"],
    folder: "01",
  },
  {
    id: "02",
    week: 2,
    title: "金門大學校務系統 Demo",
    subtitle: "學生、教師與管理員三角色校務系統",
    type: "Web 系統",
    status: "已完成",
    summary: "類似金門大學校務系統的教學示範專案，含登入、選課、課表、成績、課程管理與公告，資料以 JSON 檔案保存。",
    headline: "校務系統三角色",
    overview: "一個類似金門大學校務系統的教學示範專案，提供學生、教師與管理員三種角色，包含登入、選課、課表、成績、課程管理與公告等功能。",
    body: [
      "**三角色儀表板**：學生端提供選課數、學分數、GPA 與待評分課程等儀表板資訊；教師端負責授課與評分介面，管理員端負責課程管理與公告管理，三種角色用示範帳號登入（見 README）後看到不同的功能。",
      "**選課與衝堂檢查**：學生可搜尋課程、選課與退選，並即時看到額滿狀態與衝堂檢查結果；課表以週一到週五、第 1–8 節呈現本學期課程，不需要另外匯出。",
      "**Node.js 內建伺服器與 JSON 資料層**：主要程式在 `src/server.js`、`src/views.js`、`src/db.js`，資料存在 `data/db.json`，以 `npm start` 啟動即可操作，並附 `app` 單元測試。",
    ],
    tech: ["JavaScript", "Node.js", "HTML", "CSS"],
    tools: ["npm", "Node.js 測試"],
    folder: "02",
  },
  {
    id: "03",
    week: 3,
    title: "報價工坊 QuoteDesk",
    subtitle: "報價單 + 定價試算工作台",
    type: "Web 系統",
    status: "已完成",
    summary: "給自由工作者與小型工作室的「報價單 + 定價試算」工作台：先算出不虧本的價格，再產出專業、可列印的報價單。",
    headline: "先算價格，再做報價單",
    overview: "給自由工作者與小型工作室的「報價單 + 定價試算」工作台：先算出不虧本的價格，再產出專業、可列印的報價單。",
    body: [
      "**先試算，再報價**：幫你在報價前先知道「這個價格會不會做白工」——把稅金、管理成本、來回修改次數與設備折舊納入試算，避免憑感覺報價導致虧錢。",
      "**試算結果變成正式報價單**：產出專業、可列印的報價單並可追蹤，不只是把數字排漂亮；給自由工作者與小型工作室使用。",
      "**local-first 與零依賴**：只用 Node.js 內建模組實作（`src/server.js` 與 `public/` 前端），README 標示 21 項測試通過，定價邏輯由測試固定下來。",
    ],
    tech: ["JavaScript", "Node.js", "HTML", "CSS"],
    tools: ["npm", "Node.js 測試"],
    folder: "03",
  },
  {
    id: "04",
    week: 4,
    title: "Git 分支與合併示範",
    subtitle: "git-examples 示範紀錄",
    type: "版本控制",
    status: "已完成",
    summary: "以母／子專案實際操作 git remote、branch、checkout、commit、push 與 merge，並留下完整指令紀錄。",
    headline: "分支建立、推送與合併",
    overview: "以母專案與子專案實際操作 Git，從建立分支、提交推送到合併回主分支，並留下完整的指令紀錄。",
    body: [
      "**分支工作流程**：以 `git checkout -b developGitBranch` 建立分支，`git branch` 確認狀態，`git add` 與 `git commit` 暫存提交，再以 `git push origin developGitBranch` 推送到 GitHub。",
      "**合併回主線**：切回 `main` 並以 `git merge developGitBranch` 合併，示範從開發分支到主線的完整路徑；同時操作母專案（`git-examples`）與子專案兩個遠端，包含 `git remote -v` 的查看。",
      "**完整紀錄**：所有指令與結果紀錄在 `04/README.md`，之後遇到分支或遠端問題時可以回來對照查詢。",
    ],
    tech: ["Git", "Markdown"],
    tools: ["GitHub"],
    folder: "04",
  },
  {
    id: "06",
    week: 6,
    title: "DockerBoard：多容器服務觀測站",
    subtitle: "nginx + Node.js + Python + PostgreSQL",
    type: "容器部署",
    status: "已完成",
    summary: "用 Docker Compose 串起 nginx 反向代理、Node.js 網站、Python stats 服務與 PostgreSQL 的多容器儀表板系統。",
    headline: "多容器服務觀測站",
    overview: "用一個可以實際操作的小型系統，示範如何把網站拆成多個容器，並用 Docker Compose 串起建置、網路、資料持久化、健康檢查與反向代理。",
    body: [
      "**四服務分工**：`nginx` 是唯一對外入口（容器內 `:80`，對外只開放 `${APP_PORT:-8080}`），把 `/` 轉給 `web`、`/api/stats` 轉給 `stats`；Node.js `web` 產生 HTML、處理表單並查詢 PostgreSQL；Python `stats` 獨立回報版本、`hostname`、`uptime` 與請求次數。",
      "**資料持久化**：PostgreSQL（`postgres:16-alpine`）資料放在 `pgdata` named volume，啟動時以 `db/init.sql` 初始化，儲存部署筆記與瀏覽次數，容器重啟後資料仍保留。",
      "**即時觀測儀表板**：DockerBoard 會即時讀取容器狀態，呈現服務狀態、架構圖、資料庫指標與指令速查；控制集中在 `docker-compose.yml`，於 `http://localhost:8080` 操作。",
    ],
    tech: ["Docker", "Docker Compose", "JavaScript", "Node.js", "Python", "PostgreSQL", "HTML", "CSS"],
    tools: ["nginx", "GitHub"],
    folder: "06",
  },
  {
    id: "07",
    week: 7,
    title: "TaskLane · 網站測試",
    subtitle: "單元／系統／E2E 三層測試示範",
    type: "測試",
    status: "已完成",
    summary: "小型任務看板，用單元測試、系統測試與 Playwright E2E 測試守住同一個網站應用。",
    headline: "三層測試守住同一個網站",
    overview: "TaskLane 是一個小型任務看板，示範同一個網站應用如何被三層測試守住：單元測試、系統測試與 E2E 測試。",
    body: [
      "**三層測試分工**：單元測試直接測輸入驗證與 JSON store；系統測試啟動真正的 HTTP server 以 `fetch` 測 API；E2E 以 Playwright 操作無頭 Chrome，從使用者角度測完整流程；三層可分別以 `npm run test:unit`、`test:system`、`test:e2e` 執行。",
      "**任務看板功能**：新增任務（標題 1–80 字與優先順序）、完成切換、篩選（全部／進行中／已完成）、即時統計與刪除；資料寫入本機 JSON 檔，每次異動都會寫入，重新整理後仍保存。",
      "**零框架與安全細節**：伺服器只用 Node.js 內建模組（`src/server.js`），並加上 `CSP` 等基本安全標頭、64 KiB 請求上限，以及用 promise chain 串行化寫檔避免競態覆蓋。",
    ],
    tech: ["JavaScript", "Node.js", "HTML", "CSS", "Playwright"],
    tools: ["Playwright", "npm"],
    folder: "07",
  },
  {
    id: "08",
    week: 8,
    title: "報價工坊 QuoteDesk Studio",
    subtitle: "報價、毛利、追蹤、收款工作台",
    type: "Web 系統",
    status: "已完成",
    summary: "以 03 的 QuoteDesk 為基礎，加深為可追蹤的接案流程：算成本與毛利、產生報價、追蹤、成交、收款，最後用數據回看案件。",
    headline: "從報價到收款的接案流程",
    overview: "給自由工作者與小型工作室的「報價、毛利、追蹤、收款」工作台：不只知道報價多少，還知道這張報價划不划算、什麼時候該追、錢收到哪裡了。",
    body: [
      "**從報價到收款的流程**：先算成本與毛利，判斷報價划不划算，再產生報價單，接著追蹤、成交後記錄收款，最後用數據回看哪些案件值得接——不只知道報價多少，也知道該不該追、錢收到哪裡。",
      "**站在 03 上加深**：保留 QuoteDesk 的 local-first、零依賴與可列印報價單，只用 Node.js 內建模組實作，邏輯分在 `src/`（`app.js`、`db.js`、`domain.js`、`seed.js`、`views.js`）與 `public/` 前端。",
      "**測試一起加深**：README 標示 33 項測試通過，並有 `app`／`db`／`domain` 三組測試，功能擴充時重構有安全網。",
    ],
    tech: ["JavaScript", "Node.js", "HTML", "CSS"],
    tools: ["npm", "Node.js 測試"],
    folder: "08",
  },
  {
    id: "09",
    week: 9,
    title: "Cloudflare Guestbook（留言板）",
    subtitle: "Workers + D1 最小全端範例",
    type: "雲端部署",
    status: "已完成",
    summary: "可部署到 Cloudflare 的最小全端網站：靜態前端、Worker API 與 D1（SQLite）資料庫，功能為新增與列出留言。",
    headline: "最小全端留言板",
    overview: "一個可部署到 Cloudflare 的最小全端網站範例：靜態前端、Worker API 與 D1（SQLite）資料庫，功能是新增留言與列出最新留言。",
    body: [
      "**Workers Assets 前端**：靜態頁面放在 `public/`（`index.html`、`style.css`、`app.js`），由 Workers Assets 提供。",
      "**Worker API 與 D1**：後端在 `src/worker.js`，負責新增留言與列出最新留言（`/api/messages`）；資料表定義在 `schema.sql`（Cloudflare D1／SQLite），設定寫在 `wrangler.jsonc`。",
      "**極小規模的全端**：整個專案只有幾個檔案，讓前端、API 與資料庫如何組合起來一目了然，部署細節見 `09/README.md`。",
    ],
    tech: ["JavaScript", "Cloudflare Workers", "D1 / SQLite", "HTML", "CSS"],
    tools: ["Wrangler", "Cloudflare"],
    folder: "09",
  },
  {
    id: "10",
    week: 10,
    title: "create-cf-guestbook（可發布套件）",
    subtitle: "一個指令產生 Cloudflare 留言板專案",
    type: "雲端部署",
    status: "已完成",
    summary: "把 09 的 Cloudflare Workers + D1 留言板包成可公開發布的套件／腳手架，npm 名稱為 create-cf-guestbook，JSR 為備援。",
    headline: "一個指令產生雲端留言板",
    overview: "把 09 的 Cloudflare Workers + D1 留言板包成可公開發布的套件／腳手架，一個指令就能產生可部署到 Cloudflare 的專案。",
    body: [
      "**一個指令產生專案**：發布後執行 `npx create-cf-guestbook my-app`，再依 README 以 Wrangler 登入、建立 `guestbook-db`、填入 `database_id` 並部署；npm 名為 `create-cf-guestbook`，JSR 備援為 `@se30/create-cf-guestbook`。",
      "**範本驅動**：產生的專案包含 `public/` 前端、`src/worker.js`、`schema.sql` 與 `wrangler.jsonc`，範本統一放在 `template/` 目錄，由 `src/cli.mjs` 複製產生。",
      "**本機先驗證**：套件尚未正式發布時，可直接執行 `node 10/src/cli.mjs my-app` 在本機驗證；正式發布連結待補充。",
    ],
    tech: ["JavaScript", "Node.js", "Cloudflare Workers", "D1 / SQLite"],
    tools: ["npm", "JSR", "Wrangler"],
    folder: "10",
  },
  {
    id: "12",
    week: 12,
    title: "從 LLM API 到 Agent（自學筆記）",
    subtitle: "自學筆記與 agent-demo.mjs",
    type: "AI / Agent",
    status: "已完成",
    summary: "用「自己動手 + AI 輔助」理解 Agent 如何從 LLM API 一步步長出來：單次呼叫、多輪對話、Tool Use，再到推理迴圈。",
    headline: "從 LLM API 到 Agent",
    overview: "用「自己動手 + AI 輔助」理解一個 Agent 系統是怎麼從最基本的 LLM API 一步步長出來的，並留下完整的自學筆記。",
    body: [
      "**建構階梯**：從單次 LLM API 呼叫（`prompt`、`messages`、`temperature`、`max tokens`、`streaming`）開始，到多輪對話（記憶就是把歷史訊息重送），再到 Tool Use／Function Calling（模型能要求呼叫工具並給參數），最後長成 Agent。",
      "**Agent 推理迴圈**：模型依 `plan`、context 與 `tool_results` 推理；回最終文字就結束，回 `tool_call` 就執行工具並把觀察結果加回上下文，再繼續推理，直到任務完成——這個迴圈就是 Agent 的核心。",
      "**筆記與 demo 對照**：完整階梯整理在 `12/README.md`，並附可執行的 `agent-demo.mjs`，用程式對照每一個層次。",
    ],
    tech: ["JavaScript", "LLM API", "Markdown"],
    tools: ["AI 輔助工具"],
    folder: "12",
  },
  {
    id: "13",
    week: 13,
    title: "用 AI 和 minilib 學 Lean 數學證明",
    subtitle: "Minilib.lean 極小自然數庫",
    type: "形式化證明",
    status: "已完成",
    summary: "用 AI 輔助自製極小 minilib：從零定義自然數 MyNat 與加法 add，並以歸納法證明加法交換律等定理。",
    headline: "用 minilib 學 Lean 證明",
    overview: "沒有找到現成的 minilib 套件，就用 AI 輔助自己做一個極小的 minilib：從零定義自然數與加法，並完成證明。",
    body: [
      "**從零定義自然數**：以歸納型別 `MyNat`（`zero`／`succ` 兩個建構子）表示自然數，並對第二個參數遞迴定義 `add`：`add n zero = n`、`add n (succ m) = succ (add n m)`。",
      "**歸納證明加法交換律**：依序證明 `add_zero`、`add_succ`（`rfl`）、`zero_add`、`succ_add`（歸納），再重用引理證明 `add_comm`，並以 `and_swap` 體會「命題即型別、證明即值」。",
      "**可攜式的極小函式庫**：`Minilib.lean` 無 `import`、可直接放進 Lean 4 環境檢查；當時機器未安裝 `lean`／`lake`，改以教學範例對照檢查證明結構（見 README）。",
    ],
    tech: ["Lean 4", "Markdown"],
    tools: ["AI 輔助工具"],
    folder: "13",
  },
  {
    id: "final",
    week: 15,
    title: "現代軟體工程課程作品集",
    subtitle: "本網站（原生 HTML / CSS / JavaScript）",
    type: "作品集網站",
    status: "進行中",
    summary: "彙整本學期各週作業的靜態作品集網站：卡片總覽、依類型與技術篩選、詳細介紹頁與技術統計，部署於 GitHub Pages。",
    headline: "彙整成一個作品集網站",
    overview: "本站本身就是期末成品：把分散在各週資料夾的作業彙整為可瀏覽、可篩選、可統計的作品集。",
    body: [
      "**資料驅動的單頁網站**：Hash 路由切換首頁、作業總覽、詳細頁與技術統計；卡片、雙重篩選與統計圖表都由 `assets/js/data.js` 這一份資料自動產生，新增作業只補一個物件。",
      "**原生前端與相對路徑**：只用 HTML／CSS／JavaScript、沒有框架與後端，全部相對路徑，部署到 GitHub Pages 子路徑也能正常運作；入口為 `index.html`。",
      "**效能與可讀性**：動畫只動 `transform`／`opacity`、背景粒子於分頁切至背景時暫停，並尊重 `prefers-reduced-motion`；正式網址待部署後補充。",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    tools: ["GitHub Pages", "Git"],
    folder: "final",
  },
];

/* 讓 app.js 在瀏覽器以全域讀取（不使用 module，GitHub Pages 直接開啟最穩定）*/
window.SITE_INFO = SITE_INFO;
window.ASSIGNMENTS = ASSIGNMENTS;
