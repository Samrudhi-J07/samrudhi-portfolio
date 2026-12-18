import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_PATH = "/samrudhi-portfolio/";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function collectFilesCaseExact(dir, baseDir = dir, out = new Set()) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      collectFilesCaseExact(full, baseDir, out);
    } else {
      out.add(path.relative(baseDir, full).replace(/\\/g, "/"));
    }
  }
  return out;
}

function verifyBuiltAssets(distDir) {
  const distFiles = collectFilesCaseExact(distDir);
  const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const missing = [];

  if (!indexHtml.includes(`<base href="${BASE_PATH}" />`)) {
    throw new Error(`Missing expected <base href="${BASE_PATH}" /> in dist/index.html`);
  }

  for (const m of indexHtml.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const raw = m[1];
    if (raw === BASE_PATH || /^(https?:|mailto:|tel:|#|javascript:|data:)/i.test(raw)) continue;
    const clean = decodeURIComponent(raw.split("?")[0].split("#")[0]).replace(/^\//, "");
    if (!distFiles.has(clean)) {
      missing.push(`index.html -> ${raw}`);
    }
  }

  for (const relFile of distFiles) {
    if (!relFile.startsWith("assets/js/") || !relFile.endsWith(".js")) continue;
    const jsText = fs.readFileSync(path.join(distDir, relFile), "utf8");
    for (const m of jsText.matchAll(/["'](assets\/[^"']+)["']/g)) {
      const clean = decodeURIComponent(m[1].split("?")[0].split("#")[0]);
      if (!distFiles.has(clean)) {
        missing.push(`${relFile} -> ${m[1]}`);
      }
    }
  }

  if (missing.length > 0) {
    throw new Error(`Broken asset references in dist:\n${missing.join("\n")}`);
  }
  return distFiles.size;
}

function build() {
  if (!fs.existsSync(path.join(ROOT_DIR, "index.html"))) {
    throw new Error("Source index.html not found.");
  }

  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  // Copy assets without touching source files
  copyRecursive(path.join(ROOT_DIR, "assets"), path.join(DIST_DIR, "assets"));

  // Build index.html with GitHub Pages base path (/samrudhi-portfolio/)
  let html = fs.readFileSync(path.join(ROOT_DIR, "index.html"), "utf8");
  html = html.replace(/<base\s+href="[^"]*"\s*\/?>\s*/i, "");
  html = html.replace(
    /<head>\s*/i,
    `<head>\n    <base href="${BASE_PATH}" />\n`
  );

  fs.writeFileSync(path.join(DIST_DIR, "index.html"), html, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), html, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

  const fileCount = verifyBuiltAssets(DIST_DIR);
  console.log(`Built GitHub Pages bundle cleanly -> ${DIST_DIR}`);
  console.log(`Base path: ${BASE_PATH}`);
  console.log(`Verified ${fileCount} files with 0 broken local asset references.`);
}

build();
