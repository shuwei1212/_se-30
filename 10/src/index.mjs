import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const TEMPLATE_DIR = path.resolve(__dirname, "../template");

function shouldSkip(name) {
  return name === "node_modules" || name === ".wrangler" || name === ".dev.vars";
}

function targetName(name) {
  return name === "_gitignore" ? ".gitignore" : name;
}

export function copyTemplate(targetDir, { force = false } = {}) {
  const dest = path.resolve(targetDir);
  fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(dest);
  if (entries.length > 0 && !force) {
    const err = new Error(`Target directory is not empty: ${dest}`);
    err.code = "DEST_NOT_EMPTY";
    throw err;
  }

  copyDir(TEMPLATE_DIR, dest);
  return dest;
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (shouldSkip(entry.name)) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, targetName(entry.name));
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export function listTemplateFiles() {
  const out = [];
  walk(TEMPLATE_DIR, TEMPLATE_DIR, out);
  return out.sort();
}

function walk(root, dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (shouldSkip(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(root, full, out);
    else {
      const rel = path.relative(root, dir);
      const name = targetName(entry.name);
      out.push(path.join(rel, name).split(path.sep).join("/"));
    }
  }
}
