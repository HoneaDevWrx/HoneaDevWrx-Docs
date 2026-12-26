#!/usr/bin/env node
/**
 * Zero-dependency maintenance, asset sync & verification script for HoneaDevWrx-Docs.
 * Checks:
 *  1. Every local href/src in Docs HTML points to an existing file on disk.
 *  2. Every #anchor in local HTML links matches an id="..." in the target HTML.
 *  3. Every HTML page links to glossary.html (or ../glossary.html).
 *  4. Every ledgerstudio/*.html page places Support before Privacy Policy in topbar.
 *  5. (When ../honeadevwrx-site exists)
 *     - Optionally copies assets/images/* -> ../honeadevwrx-site/public/images/* (--sync-site).
 *     - Verifies every /images/* reference in ../honeadevwrx-site/src/**\/*.{ts,tsx} exists
 *       in ../honeadevwrx-site/public/images/ AND matches SHA-256 of Docs assets/images/.
 *     - Reports any orphaned image file in assets/images/ not referenced by Docs or Site.
 *
 * Usage:
 *   node scripts/sync_and_verify.mjs
 *   node scripts/sync_and_verify.mjs --sync-site
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const docsImagesDir = path.join(rootDir, "assets", "images");
const siteDir = path.resolve(rootDir, "..", "honeadevwrx-site");
const sitePublicImagesDir = path.join(siteDir, "public", "images");
const siteSrcDir = path.join(siteDir, "src");
const syncSite = process.argv.includes("--sync-site");

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === ".next" || entry.name === "scripts") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some((e) => entry.name.toLowerCase().endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function collectIds(html) {
  const ids = new Set();
  const re = /\bid\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    ids.add(m[1]);
  }
  return ids;
}

const errors = [];
let copiedCount = 0;

if (syncSite && fs.existsSync(siteDir)) {
  fs.mkdirSync(sitePublicImagesDir, { recursive: true });
  for (const entry of fs.readdirSync(docsImagesDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const src = path.join(docsImagesDir, entry.name);
    const dst = path.join(sitePublicImagesDir, entry.name);
    if (!fs.existsSync(dst) || sha256(src) !== sha256(dst)) {
      fs.copyFileSync(src, dst);
      copiedCount++;
    }
  }
  console.log(`Synced ${copiedCount} updated/new asset(s) from Docs assets/images -> honeadevwrx-site/public/images.`);
}

const htmlFiles = walkFiles(rootDir, [".html"]).sort();
const fileContents = new Map();
const fileIds = new Map();
for (const f of htmlFiles) {
  const text = fs.readFileSync(f, "utf8");
  fileContents.set(f, text);
  fileIds.set(f, collectIds(text));
}

const referencedImages = new Set();
let checkedRefs = 0;
const attrRe = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
const ignoredSchemes = /^(?:https?:|mailto:|tel:|data:|javascript:)/i;

for (const file of htmlFiles) {
  const rel = path.relative(rootDir, file).replace(/\\/g, "/");
  const html = fileContents.get(file);
  const dir = path.dirname(file);
  const cleanHtml = html.replace(/<!--[\s\S]*?-->/g, "");

  let hasGlossaryLink = false;
  let m;
  while ((m = attrRe.exec(cleanHtml)) !== null) {
    const raw = m[1].trim();
    if (!raw || ignoredSchemes.test(raw)) continue;

    if (/(?:^|\/)glossary\.html(?:#.*)?$/i.test(raw)) {
      hasGlossaryLink = true;
    }

    const hashIdx = raw.indexOf("#");
    const pathPart = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
    const anchorPart = hashIdx >= 0 ? raw.slice(hashIdx + 1) : "";

    const cleanPath = decodeURIComponent(pathPart.split("?")[0]);
    const targetFile = cleanPath
      ? (cleanPath.startsWith("/") ? path.join(rootDir, cleanPath.slice(1)) : path.resolve(dir, cleanPath))
      : file;
    checkedRefs++;

    if (!fs.existsSync(targetFile)) {
      errors.push(`${rel}: missing target "${raw}" -> ${path.relative(rootDir, targetFile).replace(/\\/g, "/")}`);
      continue;
    }

    if (targetFile.startsWith(docsImagesDir + path.sep)) {
      referencedImages.add(path.basename(targetFile));
    }

    if (anchorPart && targetFile.toLowerCase().endsWith(".html")) {
      const targetIds = fileIds.get(targetFile) ?? collectIds(fs.readFileSync(targetFile, "utf8"));
      if (!targetIds.has(anchorPart)) {
        errors.push(`${rel}: missing anchor "#${anchorPart}" in ${path.relative(rootDir, targetFile).replace(/\\/g, "/")}`);
      }
    }
  }

  if (!hasGlossaryLink && rel !== "glossary.html") {
    errors.push(`${rel}: missing link to glossary.html`);
  }

  if (rel.startsWith("ledgerstudio/")) {
    const navMatch = cleanHtml.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
    if (navMatch) {
      const nav = navMatch[1];
      const supIdx = nav.indexOf('href="support.html"');
      const privIdx = nav.indexOf('href="privacy-policy.html"');
      if (supIdx >= 0 && privIdx >= 0 && supIdx > privIdx) {
        errors.push(`${rel}: topbar puts Privacy Policy before Support (should be Support before Privacy Policy)`);
      }
    }
  }
}

let checkedSiteRefs = 0;
let checkedHashes = 0;
if (fs.existsSync(siteSrcDir)) {
  const siteFiles = walkFiles(siteSrcDir, [".ts", ".tsx"]).sort();
  const imgRe = /\/images\/([A-Za-z0-9._-]+)/g;
  const siteImageRefs = new Set();

  for (const sf of siteFiles) {
    const rel = path.relative(siteDir, sf).replace(/\\/g, "/");
    const content = fs.readFileSync(sf, "utf8");
    let m;
    while ((m = imgRe.exec(content)) !== null) {
      const name = m[1];
      siteImageRefs.add(name);
      referencedImages.add(name);
      checkedSiteRefs++;
      const sitePath = path.join(sitePublicImagesDir, name);
      if (!fs.existsSync(sitePath)) {
        errors.push(`site/${rel}: missing image "/images/${name}"`);
      }
    }
  }

  for (const entry of fs.readdirSync(docsImagesDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const docsPath = path.join(docsImagesDir, entry.name);
    const sitePath = path.join(sitePublicImagesDir, entry.name);
    if (!fs.existsSync(sitePath)) {
      errors.push(`site sync: missing "${entry.name}" in honeadevwrx-site/public/images (run with --sync-site)`);
    } else {
      checkedHashes++;
      if (sha256(docsPath) !== sha256(sitePath)) {
        errors.push(`site sync: SHA-256 mismatch for "${entry.name}" between Docs and Site (run with --sync-site)`);
      }
    }
  }

  // Reverse-orphan check: every file in site public/images must exist in Docs assets/images
  if (fs.existsSync(sitePublicImagesDir)) {
    for (const entry of fs.readdirSync(sitePublicImagesDir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const docsPath = path.join(docsImagesDir, entry.name);
      if (!fs.existsSync(docsPath)) {
        errors.push(`reverse orphan: honeadevwrx-site/public/images/${entry.name} does not exist in Docs assets/images`);
      }
    }
  }

  // Internal site #anchor check + JSX hygiene check (literal backticks and escaped \$)
  const productAnchorRe = /href=["']\/products\/([a-z0-9-]+)#([a-z0-9_-]+)["']/gi;
  const escapedDollarRe = /\\\$/g;
  const jsxBacktickRe = /\(`[^`${}\r\n]+`\)/g;
  for (const sf of siteFiles) {
    const rel = path.relative(siteDir, sf).replace(/\\/g, "/");
    const content = fs.readFileSync(sf, "utf8");
    let am;
    while ((am = productAnchorRe.exec(content)) !== null) {
      const [, slug, anchor] = am;
      const targetPage = path.join(siteSrcDir, "app", "products", slug, "page.tsx");
      if (!fs.existsSync(targetPage)) {
        errors.push(`site/${rel}: anchor link "/products/${slug}#${anchor}" targets missing page`);
        continue;
      }
      const targetHtml = fs.readFileSync(targetPage, "utf8");
      const idRe = new RegExp(`\\bid=["']${anchor}["']`);
      if (!idRe.test(targetHtml)) {
        errors.push(`site/${rel}: missing anchor "#${anchor}" in src/app/products/${slug}/page.tsx`);
      }
    }
    if (sf.endsWith(".tsx")) {
      if (escapedDollarRe.test(content)) {
        errors.push(`site/${rel}: contains literal escaped "\\$" in JSX/TSX`);
      }
      escapedDollarRe.lastIndex = 0;
      if (jsxBacktickRe.test(content)) {
        errors.push(`site/${rel}: contains raw Markdown backtick token inside JSX text`);
      }
      jsxBacktickRe.lastIndex = 0;
    }
  }
}

// Check Docs scripts/ for hardcoded C:\Users\ paths
const scriptsDir = path.join(rootDir, "scripts");
if (fs.existsSync(scriptsDir)) {
  const localPathRe = /C:\\{1,2}Users\\{1,2}/i;
  for (const entry of fs.readdirSync(scriptsDir, { withFileTypes: true })) {
    if (!entry.isFile() || entry.name === "sync_and_verify.mjs") continue;
    if (!/\.(mjs|js|ps1|py)$/i.test(entry.name)) continue;
    const text = fs.readFileSync(path.join(scriptsDir, entry.name), "utf8");
    if (localPathRe.test(text)) {
      errors.push(`scripts/${entry.name}: contains hardcoded local C:\\Users\\ path`);
    }
  }
}

const orphaned = [];
for (const entry of fs.readdirSync(docsImagesDir, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (!referencedImages.has(entry.name)) {
    orphaned.push(entry.name);
    errors.push(`orphan asset: assets/images/${entry.name} is not referenced in Docs HTML or Site src`);
  }
}

console.log(`Checked ${htmlFiles.length} HTML files, ${checkedRefs} Docs refs, ${checkedSiteRefs} Site /images/ refs, ${checkedHashes} SHA-256 pairs.`);
if (errors.length > 0) {
  console.error(`\nFound ${errors.length} issue(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("OK: 0 broken links, 0 missing anchors, 0 missing site images, 0 SHA-256 mismatches, 0 orphaned assets.");
