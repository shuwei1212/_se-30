#!/usr/bin/env node
import { copyTemplate, listTemplateFiles } from "./index.mjs";

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const positional = args.filter((a) => !a.startsWith("--"));
const target = positional[0] || "cf-guestbook";
const force = flags.has("--force");
const showList = flags.has("--list");

if (flags.has("--help") || flags.has("-h")) {
  console.log(`create-cf-guestbook

Usage:
  npx create-cf-guestbook [target-dir] [--force]
  npx create-cf-guestbook --list

Creates a Cloudflare Workers + D1 guestbook project (template from se30/09).`);
  process.exit(0);
}

if (showList) {
  console.log("Template files:");
  for (const f of listTemplateFiles()) console.log(" - " + f);
  process.exit(0);
}

try {
  const dest = copyTemplate(target, { force });
  console.log(`Created Cloudflare guestbook project in: ${dest}`);
  console.log("");
  console.log("Next steps:");
  console.log(`  cd ${target}`);
  console.log("  npm install");
  console.log("  npx wrangler login");
  console.log("  npx wrangler d1 create guestbook-db");
  console.log("  # then set database_id in wrangler.jsonc");
  console.log("  npm run db:init:remote");
  console.log("  npm run deploy");
} catch (err) {
  if (err.code === "DEST_NOT_EMPTY") {
    console.error(err.message);
    console.error("Use --force to write into a non-empty directory.");
    process.exit(1);
  }
  console.error(err.message || String(err));
  process.exit(1);
}
