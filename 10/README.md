# 10 - create-cf-guestbook（可發布套件）

把 `09/` 的 Cloudflare Workers + D1 留言板包成可公開發布的套件/腳手架。

- npm 套件名：`create-cf-guestbook`
- JSR 套件名：`@se30/create-cf-guestbook`（備援）
- 功能：一個指令產生可部署到 Cloudflare 的 guestbook 專案（Workers + D1 + static assets）

## 使用方式（發布後）

```bash
npx create-cf-guestbook my-app
cd my-app
npm install
npx wrangler login
npx wrangler d1 create guestbook-db
# 將 database_id 填入 wrangler.jsonc
npm run db:init:remote
npm run deploy
```

本機直接執行（未發布時）：

```bash
node 10/src/cli.mjs my-app
```

## 套件內容

```text
10/
├─ src/
│  ├─ cli.mjs      # CLI 入口
│  └─ index.mjs    # 複製 template 的 API
├─ template/       # 09 的 Cloudflare app（自包含）
├─ package.json    # npm 發布設定
├─ jsr.json        # JSR 發布設定（備援）
└─ README.md
```

## 發布到 npm（公開）

> 需要 npm 帳號。若 npm 要求 2FA 驗證不過，可改用下方 JSR。

```bash
cd 10
npm login
npm publish --access public
```

發布前檢查：

```bash
cd 10
npm run test
npm pack --dry-run
```

## 備援：發布到 JSR（需要 Deno）

JSR 是公開套件庫，可用 Deno 發布。先安裝 Deno：https://deno.com/

```bash
cd 10
deno publish --dry-run
deno publish
```

（JSR 會引導你登入/授權；實際套件 scope/name 請依你的 JSR 帳號調整 `jsr.json` 的 `name`。）

## 說明

- `template/` 內含 09 的完整 Cloudflare app（Worker、D1 schema、前端頁面）。
- 產生出的專案需自行設定 D1 `database_id`，不包含任何 secret。
