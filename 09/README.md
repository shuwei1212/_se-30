# 09 - Cloudflare Guestbook（留言板）

一個可部署到 Cloudflare 的最小全端網站範例，放在 `09/`。

- 前端：靜態頁面（`public/`，由 Workers Assets 提供）
- 後端：Cloudflare Worker API（`src/worker.js`）
- 資料庫：Cloudflare D1（SQLite）

功能：新增留言、列出最新留言（`/api/messages`）。

## 參考

- https://github.com/ccc-cloudflare/test-apps/
- https://github.com/cccbook/cccbook2026/blob/main/%E9%9B%BB%E8%85%A6/%E7%B6%B2%E7%AB%99%E8%A8%AD%E8%A8%88/%E7%94%A8Cloudflare%E6%9E%B6%E8%A8%AD%E7%B6%B2%E7%AB%99/README.md

## 專案結構

```text
09/
├─ public/          # 靜態前端
│  ├─ index.html
│  ├─ style.css
│  └─ app.js
├─ src/
│  └─ worker.js     # API + 路由
├─ schema.sql       # D1 資料表
├─ wrangler.jsonc   # Cloudflare 設定
└─ package.json
```

## 部署到 Cloudflare（步驟）

> 需求：Node.js、npm、Cloudflare 帳號。

1. 安裝套件

```bash
cd 09
npm install
```

2. 登入 Cloudflare

```bash
npx wrangler login
```

3. 建立 D1 資料庫（第一次才需要）

```bash
npx wrangler d1 create guestbook-db
```

把指令輸出的 `database_id` 貼回 `wrangler.jsonc` 的 `database_id` 欄位（取代 `REPLACE_WITH_YOUR_D1_DATABASE_ID`）。

4. 建立資料表

```bash
# 套用到遠端 D1（正式）
npm run db:init:remote
```

5. 本機開發（可選）

```bash
# 先初始化本機 D1
npm run db:init
npm run dev
```

6. 部署

```bash
npm run deploy
```

部署完成後 Wrangler 會顯示 `*.workers.dev` 網址，即可開啟網站。

## API

- `GET /api/messages`：取得最新 50 筆留言
- `POST /api/messages`：新增留言，JSON body：`{ "name": "...", "message": "..." }`
- `GET /api/health`：健康檢查

## 安全/設定說明

- 此範例沒有使用 secret；若未來要接外部 API 金鑰，請用 `npx wrangler secret put <NAME>`，不要寫進 repo。
- D1 `database_id` 不是機密，但屬於你的帳號資源識別碼；本 repo 先放 placeholder，部署前請換成自己的。
