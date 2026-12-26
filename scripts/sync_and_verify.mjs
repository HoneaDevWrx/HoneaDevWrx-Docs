#!/usr/bin/env node
/**
 * Zero-dependency maintenance & verification script for HoneaDevWrx-Docs.
 * Checks:
 *  1. Every local href/src points to an existing file on disk.
 *  2. Every #anchor in local HTML links matches an id="..." in the target HTML.
 *  3. Every HTML page links to glossary.html (or ../glossary.html).
 *  4. Every ledgerstudio/*.html page places Support before Privacy Policy in topbar.
 *
 * Usage: node scripts/sync_and_verify.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "scripts") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.name.toLowerCase().endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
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

const htmlFiles = walkHtml(rootDir).sort();
const fileContents = new Map();
const fileIds = new Map();
for (const f of htmlFiles) {
  const text = fs.readFileSync(f, "utf8");
  fileContents.set(f, text);
  fileIds.set(f, collectIds(text));
}

const errors = [];
let checkedRefs = 0;

const attrRe = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
const ignoredSchemes = /^(?:https?:|mailto:|tel:|data:|javascript:)/i;

for (const file of htmlFiles) {
  const rel = path.relative(rootDir, file).replace(/\\/g, "/");
  const html = fileContents.get(file);
  const dir = path.dirname(file);

  // Strip HTML comments before checking links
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
    const targetFile = cleanPath ? path.resolve(dir, cleanPath) : file;
    checkedRefs++;

    if (!fs.existsSync(targetFile)) {
      errors.push(`${rel}: missing target "${raw}" -> ${path.relative(rootDir, targetFile).replace(/\\/g, "/")}`);
      continue;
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

  // Check consistent topbar nav order for ledgerstudio/*.html (Support before Privacy Policy)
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

console.log(`Checked ${htmlFiles.length} HTML files and ${checkedRefs} local href/src references.`);
if (errors.length > 0) {
  console.error(`\nFound ${errors.length} issue(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("OK: 0 broken links, 0 missing anchors, consistent Glossary navigation & topbar ordering.");
