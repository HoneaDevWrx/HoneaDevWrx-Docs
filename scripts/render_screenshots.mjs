#!/usr/bin/env node
/**
 * Zero-dependency headless Edge screenshot renderer for HoneaDevWrx documentation & website.
 * Renders crisp 1600x1000 watermark-free PNGs for VibeGalaxy (12), Neural Studio (7),
 * CMakeVis (4), LedgerStudio (5), and PkgMan (4) — embedding authentic SkiaSharp canvas PNGs
 * and live SVG/PNG product icons.
 *
 * PackWrx (5 PNGs) are captured directly via PySide6 Qt6 offscreen (`packwrx preview`).
 *
 * Usage:
 *   node scripts/render_screenshots.mjs --staging <dir-with-ns-canvas-and-vg-canvas>
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "assets", "images");

const EDGE_PATHS = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];
const edgeBin = EDGE_PATHS.find((p) => fs.existsSync(p));
if (!edgeBin) {
  console.error("ERROR: Microsoft Edge binary not found.");
  process.exit(1);
}

const stagingIdx = process.argv.indexOf("--staging");
const rawStaging =
  stagingIdx >= 0 && process.argv[stagingIdx + 1]
    ? process.argv[stagingIdx + 1]
    : process.env.HDW_SCREENSHOT_STAGING;
if (!rawStaging) {
  console.error("ERROR: Missing required --staging <dir> argument (or HDW_SCREENSHOT_STAGING env var).");
  console.error("Usage: node scripts/render_screenshots.mjs --staging <dir-with-ns-canvas-and-vg-canvas>");
  process.exit(1);
}
const stagingDir = path.resolve(rawStaging);
const htmlDir = path.join(stagingDir, "html");
fs.mkdirSync(htmlDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

function dataUri(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required embedded asset: ${filePath}`);
  }
  const ext = path.extname(filePath).toLowerCase();
  const mime =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".jpg" || ext === ".jpeg"
        ? "image/jpeg"
        : "image/png";
  const b64 = fs.readFileSync(filePath).toString("base64");
  return `data:${mime};base64,${b64}`;
}

const assets = {
  vgOffice: dataUri(path.join(stagingDir, "vg-canvas", "office_scene.png")),
  nsL0: dataUri(path.join(stagingDir, "ns-canvas", "l0_dag.png")),
  nsL1: dataUri(path.join(stagingDir, "ns-canvas", "l1_macro.png")),
  nsL2: dataUri(path.join(stagingDir, "ns-canvas", "l2_block.png")),
  nsL4: dataUri(path.join(stagingDir, "ns-canvas", "l4_lineage.png")),
  vgIcon: dataUri(path.join(outDir, "vibegalaxy-icon.svg")),
  nsIcon: dataUri(path.join(outDir, "neuralstudio-icon.svg")),
  cmIcon: dataUri(path.join(outDir, "cmakevis-icon.svg")),
  pmIcon: dataUri(path.join(outDir, "pkgman-icon.svg")),
  lsIcon: dataUri(path.join(outDir, "ledgerstudio-icon.png")),
};

const baseReset = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1600px; height: 1000px; overflow: hidden;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
    color: #e6edf7;
  }
  code, pre, .mono { font-family: "Cascadia Code", "Consolas", ui-monospace, monospace; }
  .win-frame { display: flex; flex-direction: column; width: 1600px; height: 1000px; }
  .win-titlebar {
    height: 36px; display: flex; align-items: center; justify-content: space-between;
    padding: 0 14px; font-size: 12px; user-select: none; flex-shrink: 0;
  }
  .win-titlebar .left { display: flex; align-items: center; gap: 9px; font-weight: 600; }
  .win-titlebar .left img { width: 16px; height: 16px; border-radius: 4px; }
  .win-controls { display: flex; gap: 20px; font-size: 12px; opacity: 0.7; }
`;

function doc(styles, body) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8" /><style>${baseReset}\n${styles}</style></head><body>${body}</body></html>`;
}

// =============================================================================
// 1. VIBEGALAXY (12 PNGs)
// =============================================================================
const vgCss = `
  body { background: #070b15; color: #e6edf7; }
  .win-titlebar { background: #050810; border-bottom: 1px solid #1b2640; color: #94a3b8; }
  .vg-shell { flex: 1; display: flex; min-height: 0; }
  .vg-rail {
    width: 82px; background: #0b1120; border-right: 1px solid #1b2640;
    display: flex; flex-direction: column; align-items: center; padding: 14px 6px; gap: 8px; flex-shrink: 0;
  }
  .vg-rail-item {
    width: 68px; padding: 9px 4px; border-radius: 10px; text-align: center;
    font-size: 10.5px; color: #8fa3c4; border: 1px solid transparent; display: flex; flex-direction: column; gap: 4px; align-items: center;
  }
  .vg-rail-item .ico { font-size: 16px; line-height: 1; }
  .vg-rail-item.active { background: #10203a; border-color: #38bdf8; color: #e0f2fe; font-weight: 600; }
  .vg-main { flex: 1; display: flex; flex-direction: column; min-width: 0; padding: 16px 20px; gap: 14px; }
  .vg-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .vg-header h1 { font-size: 20px; font-weight: 700; color: #f8fafc; }
  .vg-sub { font-size: 12.5px; color: #94a3b8; margin-top: 2px; }
  .vg-actions { display: flex; gap: 8px; align-items: center; }
  .btn { padding: 7px 14px; border-radius: 9px; font-size: 12.5px; font-weight: 600; border: 1px solid transparent; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  .btn-em { background: #059669; color: #ecfdf5; border-color: #10b981; }
  .btn-sky { background: #0284c7; color: #f0f9ff; border-color: #38bdf8; }
  .btn-amb { background: #b45309; color: #fffbeb; border-color: #f59e0b; }
  .btn-red { background: #7f1d1d; color: #fee2e2; border-color: #ef4444; }
  .btn-ghost { background: #151f33; color: #cbd5e1; border-color: #293855; }
  .btn-light { background: #e2e8f0; color: #0f172a; }
  .pill-row { display: flex; gap: 8px; align-items: center; flex-wrap: nowrap; overflow: hidden; }
  .pill { padding: 5px 11px; border-radius: 999px; font-size: 11.5px; font-weight: 600; border: 1px solid #263553; background: #111a2c; color: #cbd5e1; white-space: nowrap; }
  .pill.em { background: rgba(16,185,129,.14); border-color: #10b981; color: #6ee7b7; }
  .pill.sky { background: rgba(56,189,248,.14); border-color: #38bdf8; color: #7dd3fc; }
  .pill.amb { background: rgba(245,158,11,.14); border-color: #f59e0b; color: #fcd34d; }
  .pill.vio { background: rgba(139,92,246,.16); border-color: #8b5cf6; color: #c4b5fd; }
  .card { background: #0f1729; border: 1px solid #1f2d49; border-radius: 14px; padding: 16px; }
  .card-title { font-size: 14.5px; font-weight: 700; color: #f1f5f9; margin-bottom: 8px; }
  .vg-footer {
    height: 36px; background: #0a1020; border-top: 1px solid #1b2640; padding: 0 18px;
    display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: #94a3b8; flex-shrink: 0;
  }
  .badge { padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 700; letter-spacing: .02em; }
  .b-em { background: rgba(16,185,129,.16); color: #6ee7b7; border: 1px solid rgba(16,185,129,.4); }
  .b-sky { background: rgba(56,189,248,.16); color: #7dd3fc; border: 1px solid rgba(56,189,248,.4); }
  .b-amb { background: rgba(245,158,11,.16); color: #fcd34d; border: 1px solid rgba(245,158,11,.4); }
  .b-vio { background: rgba(139,92,246,.16); color: #c4b5fd; border: 1px solid rgba(139,92,246,.4); }
  .b-slate { background: #1e293b; color: #cbd5e1; border: 1px solid #334155; }
`;

function vgShell(active, title, subtitle, actionsHtml, contentHtml, footerLeft, footerRight = "Profile: Office & Documents") {
  const nav = [
    ["menu", "☰", "Menu"],
    ["engines", "⚡", "Assistants"],
    ["teams", "👥", "Teams"],
    ["epics", "📁", "Folders"],
    ["studio", "🖥", "Office"],
    ["board", "▦", "Board"],
    ["chat", "💬", "Meetings"],
    ["review", "⇄", "Reviews"],
    ["models", "⚙", "Settings"],
  ];
  return doc(vgCss, `
  <div class="win-frame">
    <div class="win-titlebar">
      <div class="left"><img src="${assets.vgIcon}" alt="" /><span>VibeGalaxy Studio — Q4 Operations Handbook</span></div>
      <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
    </div>
    <div class="vg-shell">
      <aside class="vg-rail">
        ${nav.map(([k, i, l]) => `<div class="vg-rail-item ${k === active ? "active" : ""}"><span class="ico">${i}</span><span>${l}</span></div>`).join("")}
      </aside>
      <main class="vg-main">
        <div class="vg-header">
          <div><h1>${title}</h1>${subtitle ? `<div class="vg-sub">${subtitle}</div>` : ""}</div>
          <div class="vg-actions">${actionsHtml}</div>
        </div>
        ${contentHtml}
      </main>
    </div>
    <div class="vg-footer"><span>${footerLeft}</span><span style="color:#7dd3fc;font-weight:600">${footerRight}</span></div>
  </div>`);
}

function vgCliFrame(tabTitle, activeTab, bodyHtml, inputHint = "Check-In · Type message, @Name, or /command") {
  const tabs = [
    "1:Meetings", "2:Team", "3:Assistants", "4:Projects", "5:Reviews & Demos(1)", "6:Board",
  ];
  return doc(`
    body { background: #0d1321; color: #dbe7f5; font-family: "Cascadia Code", "Consolas", monospace; }
    .term-wrap { width: 1600px; height: 1000px; display: flex; flex-direction: column; background: #090e1a; }
    .term-bar {
      height: 44px; background: #111829; border-bottom: 1px solid #24324d;
      display: flex; align-items: center; justify-content: space-between; padding: 0 20px;
    }
    .dots { display: flex; gap: 9px; }
    .dot { width: 12px; height: 12px; border-radius: 50%; }
    .term-head { padding: 14px 24px 10px; border-bottom: 1px solid #1e2a44; background: #0b1120; }
    .term-meta { display: flex; align-items: center; justify-content: space-between; font-size: 16px; margin-bottom: 10px; }
    .term-tabs { display: flex; gap: 18px; font-size: 16px; }
    .term-tab { color: #8da2c0; padding: 4px 10px; border-radius: 4px; }
    .term-tab.active { background: #1e2f52; color: #f8fafc; font-weight: 700; }
    .term-body { flex: 1; padding: 18px 26px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; font-size: 16.5px; line-height: 1.5; }
    .term-input {
      border: 1.5px solid #10b981; border-radius: 8px; padding: 14px 18px; position: relative; background: #070b14; margin-top: 10px;
    }
    .term-input-label { position: absolute; top: -11px; left: 16px; background: #090e1a; padding: 0 8px; color: #34d399; font-size: 14px; }
    .term-foot { padding: 12px 26px 16px; color: #7e92b0; font-size: 14.5px; border-top: 1px solid #172238; }
    .t-pill { padding: 2px 9px; border-radius: 4px; font-size: 13.5px; font-weight: 700; margin-left: 8px; }
  `, `
  <div class="term-wrap">
    <div class="term-bar">
      <div class="dots"><span class="dot" style="background:#ef4444"></span><span class="dot" style="background:#f59e0b"></span><span class="dot" style="background:#10b981"></span></div>
      <div style="font-size:15px;font-weight:700;color:#e2e8f0">vibeglxy --demo — ${tabTitle}</div>
      <div style="font-size:13px;color:#64748b">Profile: Office &amp; Docs · Local Only</div>
    </div>
    <div class="term-head">
      <div class="term-meta">
        <div>
          <span style="color:#22d3ee;font-weight:700">&lt;✦&gt; VibeGalaxy</span>
          <span style="color:#475569"> | </span>
          <span style="color:#f1f5f9;font-weight:700">TaskPulse &amp; Handbook</span>
          <span style="color:#60a5fa"> [Q4 Operations]</span>
          <span class="t-pill" style="background:#78350f;color:#fde68a">DEMO</span>
        </div>
        <div>
          <span style="color:#38bdf8">Cycle #3 · 02:44:10</span>
          <span style="color:#94a3b8"> · Active Work </span>
          <span class="t-pill" style="background:#134e4a;color:#5eead4">Check-In</span>
          <span class="t-pill" style="background:#1e3a5f;color:#7dd3fc">AI:2/2</span>
          <span class="t-pill" style="background:#312e81;color:#c4b5fd">PRO</span>
        </div>
      </div>
      <div class="term-tabs">${tabs.map((t, i) => `<span class="term-tab ${i === activeTab ? "active" : ""}">${t}</span>`).join("")}</div>
    </div>
    <div class="term-body">
      <div>${bodyHtml}</div>
      <div class="term-input">
        <span class="term-input-label">${inputHint}</span>
        <div style="color:#e2e8f0">&gt; <span style="color:#6ee7b7">/</span><span style="display:inline-block;width:9px;height:18px;background:#34d399;vertical-align:middle;margin-left:2px"></span></div>
      </div>
    </div>
    <div class="term-foot">Shift+Tab: Switch Mode &nbsp;|&nbsp; Alt+1..6: Tabs &nbsp;|&nbsp; /settings profile &nbsp;|&nbsp; /epic create-folder &nbsp;|&nbsp; /demo: Preview &nbsp;|&nbsp; /help &nbsp;|&nbsp; /quit</div>
  </div>`);
}

// =============================================================================
// 2. NEURAL STUDIO (7 PNGs)
// =============================================================================
const nsCss = `
  body { background: #070b14; color: #e6edf7; }
  .win-titlebar { background: #04070e; border-bottom: 1px solid #1e293b; color: #94a3b8; }
  .ns-top {
    height: 58px; background: #0b1220; border-bottom: 1px solid #1f2b45;
    padding: 0 20px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
  }
  .ns-brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 16px; color: #f8fafc; }
  .ns-brand img { width: 26px; height: 26px; }
  .ns-seg { display: flex; background: #070c17; border: 1px solid #263552; border-radius: 10px; padding: 3px; gap: 3px; }
  .ns-seg span { padding: 6px 14px; border-radius: 7px; font-size: 12.5px; font-weight: 600; color: #94a3b8; }
  .ns-seg span.on-std { background: #059669; color: #ecfdf5; }
  .ns-seg span.on-lab { background: #7c3aed; color: #f5f3ff; }
  .ns-tabs { display: flex; gap: 4px; background: #070c17; border: 1px solid #1f2c47; border-radius: 9px; padding: 3px; }
  .ns-tabs span { padding: 6px 13px; border-radius: 6px; font-size: 12.5px; font-weight: 600; color: #94a3b8; }
  .ns-tabs span.active { background: #172542; color: #f8fafc; border: 1px solid #334e7c; }
  .ns-badges { display: flex; gap: 8px; align-items: center; }
  .ns-pill { padding: 5px 11px; border-radius: 999px; font-size: 11.5px; font-weight: 700; border: 1px solid #293855; background: #111b30; color: #cbd5e1; white-space: nowrap; }
  .ns-pill.airgap { background: rgba(16,185,129,.15); border-color: #10b981; color: #6ee7b7; }
  .ns-pill.perm { background: rgba(56,189,248,.13); border-color: #38bdf8; color: #7dd3fc; }
  .ns-pill.lab { background: rgba(139,92,246,.16); border-color: #8b5cf6; color: #c4b5fd; }
  .ns-body { flex: 1; padding: 16px 20px; display: flex; flex-direction: column; gap: 14px; min-height: 0; overflow: hidden; }
  .ns-card { background: #0e1627; border: 1px solid #21304f; border-radius: 14px; padding: 15px 18px; }
  .ns-foot {
    height: 32px; background: #050912; border-top: 1px solid #1e293b; padding: 0 20px;
    display: flex; align-items: center; justify-content: space-between; font-size: 11.5px; color: #7e93b3; flex-shrink: 0;
  }
  .btn { padding: 7px 13px; border-radius: 8px; font-size: 12px; font-weight: 600; border: 1px solid transparent; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  .btn-em { background: #059669; border-color: #10b981; color: #ecfdf5; }
  .btn-vio { background: #6d28d9; border-color: #8b5cf6; color: #f5f3ff; }
  .btn-sky { background: #0369a1; border-color: #38bdf8; color: #e0f2fe; }
  .btn-dark { background: #141f36; border-color: #2c3e61; color: #cbd5e1; }
`;

function nsLabFrame(activeLevel, title, subtitle, imgDataUri) {
  const levels = ["L0 Team Routing", "L1 Full Model", "L2 Layer Internals", "L3 Heatmap", "L4 Lineage"];
  return doc(nsCss, `
  <div class="win-frame">
    <div class="win-titlebar">
      <div class="left"><img src="${assets.nsIcon}" alt="" /><span>Neural Studio — Advanced Lab</span></div>
      <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
    </div>
    <div class="ns-top">
      <div class="ns-brand"><img src="${assets.nsIcon}" alt="" /><span>Neural Studio</span></div>
      <div class="ns-seg"><span>Standard</span><span class="on-lab">⚗ Advanced Lab</span></div>
      <div class="ns-badges">
        <span class="ns-pill airgap">● Air-Gap ON</span>
        <span class="ns-pill lab">SmolLM2-360M-Q8</span>
        <span class="ns-pill">183.7 tok/s</span>
        <span class="ns-pill">CPU + GPU Ready</span>
      </div>
    </div>
    <div style="height:44px;background:#0a101d;border-bottom:1px solid #1b2842;padding:0 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0">
      <div style="display:flex;gap:6px;align-items:center">
        ${levels.map((l, i) => `<span style="padding:5px 12px;border-radius:7px;font-size:12px;font-weight:600;${i === activeLevel ? "background:#221b47;border:1px solid #8b5cf6;color:#ddd6fe" : "background:#10192b;border:1px solid #223252;color:#94a3b8"}">${l}</span>`).join("")}
      </div>
      <div style="font-size:12px;color:#94a3b8"><strong style="color:#e2e8f0">${title}</strong> · ${subtitle}</div>
    </div>
    <div style="flex:1;background:#070c16;display:flex;align-items:center;justify-content:center;padding:10px;overflow:hidden;min-height:0">
      <img src="${imgDataUri}" alt="${title}" style="max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;border-radius:8px;border:1px solid #1f2d49" />
    </div>
    <div class="ns-foot">
      <span>Engine: native C++20 · Zero-reload mode switch active · Live SkiaSharp canvas render</span>
      <span>60.0 FPS · KV Hit 82% · Zero telemetry uploaded</span>
    </div>
  </div>`);
}

// =============================================================================
// 3. CMAKEVIS (4 PNGs)
// =============================================================================
const cmCss = `
  body { background: #0a101c; color: #e2e8f0; }
  .win-titlebar { background: #060a14; border-bottom: 1px solid #1e293b; color: #94a3b8; }
  .cm-ribbon {
    height: 46px; background: #101829; border-bottom: 1px solid #233252; padding: 0 16px;
    display: flex; align-items: center; justify-content: space-between; font-size: 12px; flex-shrink: 0;
  }
  .cm-actions {
    height: 54px; background: #0d1424; border-bottom: 1px solid #1e2a45; padding: 0 16px;
    display: flex; align-items: center; gap: 10px; flex-shrink: 0;
  }
  .cb { padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 700; color: #fff; border: 1px solid transparent; white-space: nowrap; }
  .cm-body { flex: 1; display: flex; min-height: 0; }
  .cm-side { width: 258px; background: #0c1220; border-right: 1px solid #1e2c48; padding: 12px; font-size: 11.5px; overflow: hidden; flex-shrink: 0; }
  .cm-center { flex: 1; display: flex; flex-direction: column; min-width: 0; padding: 12px; gap: 10px; }
  .cm-insp { width: 325px; background: #0c1220; border-left: 1px solid #1e2c48; padding: 14px; font-size: 12px; overflow: hidden; flex-shrink: 0; }
  .cm-console { height: 148px; background: #080d18; border-top: 1px solid #1e2c48; padding: 10px 16px; font-size: 12px; flex-shrink: 0; }
  .cm-tab { padding: 6px 13px; border-radius: 7px; font-size: 12px; font-weight: 600; color: #94a3b8; background: #121c30; border: 1px solid #21304f; }
  .cm-tab.active { background: #1d4ed8; color: #eff6ff; border-color: #60a5fa; }
  .cm-grid { background-color: #090e1a; background-image: linear-gradient(rgba(56,189,248,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.045) 1px, transparent 1px); background-size: 32px 32px; }
  .tree-h { font-size: 11px; font-weight: 700; color: #7dd3fc; margin: 10px 0 5px; letter-spacing: .02em; }
  .tree-i { padding: 4px 7px; border-radius: 6px; color: #cbd5e1; margin-bottom: 2px; line-height: 1.3; }
  .tree-i.sel { background: #172747; border: 1px solid #38bdf8; color: #f8fafc; font-weight: 600; }
`;

function cmShell(activeTab, mainHtml, consoleLines, rightPanelHtml = null) {
  return doc(cmCss, `
  <div class="win-frame">
    <div class="win-titlebar">
      <div class="left"><img src="${assets.cmIcon}" alt="" /><span>CMakeVis — SignalStudio</span></div>
      <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
    </div>
    <div class="cm-ribbon">
      <div style="display:flex;gap:8px;align-items:center">
        <span style="font-size:15px;font-weight:700;color:#f8fafc;margin-right:8px">CMakeVis — SignalStudio</span>
        <span class="cm-tab">Project</span>
        <span class="cm-tab active">Build &amp; Toolchain</span>
        <span class="cm-tab">Panels &amp; View</span>
      </div>
      <div class="mono" style="padding:6px 14px;border-radius:8px;background:#09101d;border:1px solid #26395c;color:#7dd3fc;font-size:11.5px">
        Preset: windows-clang-debug &nbsp;|&nbsp; Build: build/windows-clang-debug &nbsp;|&nbsp; Install: install/windows-clang-debug
      </div>
      <div style="display:flex;gap:8px"><span class="cm-tab">Maximize Graph</span><span class="cm-tab">Collapse</span></div>
    </div>
    <div class="cm-actions">
      <span class="cb" style="background:#0284c7">Configure</span>
      <span class="cb" style="background:#059669">Build</span>
      <span class="cb" style="background:#7c3aed">Install</span>
      <span class="cb" style="background:#2563eb">Run All</span>
      <span style="color:#94a3b8;font-size:12px;margin-left:8px">Configure Preset:</span>
      <span style="flex:1;max-width:440px;padding:8px 14px;border-radius:8px;background:#070c17;border:1px solid #283a5c;color:#f1f5f9;font-size:12.5px">Windows Clang-CL Debug (windows-clang-debug) — Ninja</span>
      <span class="cb" style="background:#6d28d9;margin-left:auto">Presets &amp; Inheritance…</span>
      <span class="cm-tab" style="padding:8px 14px">Save Presets</span>
    </div>
    <div class="cm-body">
      <aside class="cm-side">
        <div style="font-size:13px;font-weight:700;color:#f1f5f9;margin-bottom:8px">Explorer</div>
        <div style="display:flex;gap:5px;margin-bottom:8px">
          <span style="padding:4px 8px;border-radius:6px;background:#1e3a8a;color:#dbeafe;font-weight:600;font-size:10.5px">+ Subproj</span>
          <span style="padding:4px 8px;border-radius:6px;background:#0369a1;color:#e0f2fe;font-weight:600;font-size:10.5px">+ Exe</span>
          <span style="padding:4px 8px;border-radius:6px;background:#047857;color:#d1fae5;font-weight:600;font-size:10.5px">+ Lib</span>
        </div>
        <div class="tree-h">▾ Subprojects (5)</div>
        <div class="tree-i">/ (Root) <div style="font-size:10px;color:#64748b">CMakeLists.txt</div></div>
        <div class="tree-i">libs/core_math <div style="font-size:10px;color:#64748b">STATIC · C++20</div></div>
        <div class="tree-i">libs/dsp_engine <div style="font-size:10px;color:#64748b">SHARED · 1 obj lib</div></div>
        <div class="tree-i">apps/studio_gui <div style="font-size:10px;color:#64748b">EXE · Qt6 Widgets</div></div>
        <div class="tree-i">apps/cli_probe <div style="font-size:10px;color:#64748b">EXE · 1 warning</div></div>
        <div class="tree-h">▾ Executables (2)</div>
        <div class="tree-i ${activeTab === "graph" ? "sel" : ""}">studio_gui <div style="font-size:10px;color:#34d399">→ dsp_engine, Qt6</div></div>
        <div class="tree-i ${activeTab === "focus" ? "sel" : ""}">cli_probe <div style="font-size:10px;color:#fbbf24">→ dsp_engine, core_math</div></div>
        <div class="tree-h">▾ Libraries (2)</div>
        <div class="tree-i">dsp_engine <div style="font-size:10px;color:#38bdf8">SHARED · simd_kernels</div></div>
        <div class="tree-i">core_math <div style="font-size:10px;color:#a78bfa">STATIC · fmt::fmt</div></div>
        <div class="tree-h">▾ External Packages (4)</div>
        <div class="tree-i">Qt6::Core · <span style="color:#6ee7b7">vcpkg</span></div>
        <div class="tree-i">Qt6::Widgets · <span style="color:#6ee7b7">vcpkg</span></div>
        <div class="tree-i">fmt::fmt · <span style="color:#6ee7b7">vcpkg</span></div>
        <div class="tree-i">spdlog::spdlog · <span style="color:#c4b5fd">conan</span></div>
      </aside>
      <div class="cm-center">${mainHtml}</div>
      ${rightPanelHtml ?? ""}
    </div>
    <div class="cm-console">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div style="display:flex;gap:8px;align-items:center">
          <span class="cm-tab" style="padding:4px 10px">Diagnostics (${activeTab === "focus" ? "1" : "0"})</span>
          <span class="cm-tab active" style="padding:4px 10px">Build Console</span>
          <span style="color:#34d399;font-size:12px;font-weight:600;margin-left:8px">Ready — 12 targets loaded</span>
        </div>
        <div style="display:flex;gap:8px"><span class="cm-tab" style="padding:4px 10px">[x] Auto-scroll</span><span class="cm-tab" style="padding:4px 10px">Scroll to Bottom</span></div>
      </div>
      <div class="mono" style="font-size:12px;line-height:1.55;color:#bae6fd">${consoleLines}</div>
    </div>
  </div>`);
}

// =============================================================================
// 4. LEDGERSTUDIO (5 PNGs)
// =============================================================================
const lsCss = `
  body { background: #f2f5f8; color: #0f172a; }
  .win-titlebar { background: #e8edf2; border-bottom: 1px solid #d4dde6; color: #475569; }
  .ls-head { background: #f8fafc; padding: 14px 36px 0; border-bottom: 1px solid #dbe4ed; flex-shrink: 0; }
  .ls-title { font-size: 26px; font-weight: 800; color: #0b1929; margin-bottom: 12px; display:flex; align-items:center; gap:10px; }
  .ls-nav { display: flex; gap: 28px; }
  .ls-nav span { padding: 8px 2px 12px; font-size: 14px; font-weight: 600; color: #475569; border-bottom: 3px solid transparent; }
  .ls-nav span.active { color: #047857; border-bottom-color: #059669; font-weight: 700; }
  .ls-main { flex: 1; padding: 20px 36px; display: flex; flex-direction: column; gap: 16px; overflow: hidden; min-height: 0; }
  .ls-card { background: #ffffff; border: 1px solid #dce4ed; border-radius: 14px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(15,23,42,.04); }
  .ls-btn-em { padding: 9px 18px; border-radius: 10px; background: #10b981; color: #052e16; font-weight: 800; font-size: 13px; border: 0; }
  .ls-btn-dk { padding: 9px 18px; border-radius: 10px; background: #0f2538; color: #f8fafc; font-weight: 700; font-size: 13px; border: 1px solid #2b4760; }
  .ls-btn-line { padding: 8px 14px; border-radius: 9px; background: #fff; color: #0f172a; font-weight: 600; font-size: 12.5px; border: 1px solid #cbd5e1; }
  .ls-chip { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: .02em; }
`;

function lsShell(active, pageTitle, bodyHtml) {
  const tabs = [["dashboard", "Dashboard"], ["invoices", "Invoices"], ["fieldops", "Field Ops"], ["clients", "Clients"], ["vault", "Vault & Tax"]];
  return doc(lsCss, `
  <div class="win-frame">
    <div class="win-titlebar">
      <div class="left"><img src="${assets.lsIcon}" alt="" /><span>LedgerStudio — Offline Quotes, Invoices &amp; Tax Studio</span></div>
      <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
    </div>
    <div class="ls-head">
      <div class="ls-title"><img src="${assets.lsIcon}" alt="" style="width:28px;height:28px;border-radius:7px" /><span>${pageTitle}</span></div>
      <div class="ls-nav">${tabs.map(([k, l]) => `<span class="${k === active ? "active" : ""}">${l}</span>`).join("")}</div>
    </div>
    <div class="ls-main">${bodyHtml}</div>
  </div>`);
}

// =============================================================================
// 5. PKGMAN (4 PNGs)
// =============================================================================
const pmCss = `
  body { background: #0c0e1c; color: #e8ecf8; }
  .win-titlebar { background: #080a14; border-bottom: 1px solid #1e2240; color: #94a3b8; }
  .pm-wrap { flex: 1; display: flex; min-height: 0; }
  .pm-side {
    width: 392px; background: #101326; border-right: 1px solid #24294a; padding: 18px;
    display: flex; flex-direction: column; gap: 12px; flex-shrink: 0;
  }
  .pm-main { flex: 1; padding: 18px 24px; display: flex; flex-direction: column; gap: 14px; min-width: 0; overflow: hidden; }
  .pm-card { background: #161a33; border: 1px solid #282e54; border-radius: 14px; padding: 14px 16px; }
  .pm-card.sel { border-color: #a78bfa; background: #1a1f3d; box-shadow: 0 0 0 1px rgba(167,139,250,.3); }
  .pm-btn { padding: 7px 14px; border-radius: 9px; font-size: 12.5px; font-weight: 700; border: 1px solid transparent; display:inline-flex; align-items:center; gap:6px; white-space:nowrap; }
  .pm-btn-p { background: #8b5cf6; color: #fff; }
  .pm-btn-s { background: #22274a; color: #e2e8f0; border-color: #394170; }
  .pm-btn-r { background: #7f1d1d; color: #fee2e2; border-color: #ef4444; }
  .pm-btn-ok { background: #065f46; color: #a7f3d0; border-color: #10b981; }
  .pm-chip { padding: 3px 8px; border-radius: 6px; font-size: 10.5px; font-weight: 700; }
  .pm-tab { padding: 10px 18px; border-radius: 10px; font-size: 14px; font-weight: 700; color: #9aa5c4; background: #161a33; border: 1px solid #262c50; }
  .pm-tab.active { background: #242b52; color: #fff; border-color: #4f5b96; }
`;

function pmShell(selectedMgr, activeTab, bodyHtml, overlayHtml = "") {
  const mgrs = [
    ["pip", "PIP", "Python pip", "py -m pip", "CLI Ready (py)", "User / Scoped"],
    ["dotnet", "NUGET", "dotnet SDK", "dotnet", "CLI Ready (dotnet)", "User / Scoped"],
    ["vcpkg", "VCPKG", "Host vcpkg (VCPKG_ROOT)", "C:\\vcpkg\\vcpkg.exe", "CLI Ready (vcpkg.exe)", "System"],
    ["conan", "CONAN", "System Conan", "conan", "CLI Ready (conan.exe)", "Isolated"],
  ];
  return doc(pmCss, `
  <div class="win-frame" style="position:relative">
    <div class="win-titlebar">
      <div class="left"><img src="${assets.pmIcon}" alt="" /><span>PkgMan — Universal Package Manager</span></div>
      <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
    </div>
    <div class="pm-wrap">
      <aside class="pm-side">
        <div style="display:flex;align-items:center;gap:12px">
          <img src="${assets.pmIcon}" alt="" style="width:42px;height:42px;border-radius:11px" />
          <div>
            <div style="display:flex;align-items:center;gap:8px"><strong style="font-size:18px">PkgMan</strong><span class="pm-chip" style="border:1px solid #6366f1;color:#c7d2fe">DESKTOP</span></div>
            <div style="font-size:12.5px;color:#9aa5c4">Universal Package Manager</div>
          </div>
        </div>
        <div class="pm-card" style="display:flex;align-items:center;gap:14px">
          <div style="width:44px;height:44px;border-radius:50%;border:3px solid #6366f1;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px">4</div>
          <div><div style="font-weight:700;font-size:14px">Connected Managers</div><div style="font-size:12px;color:#9aa5c4">4/4 CLIs ready · 3 updates available</div></div>
        </div>
        <div class="pm-card" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12px">
          <span style="color:#9aa5c4">Auto-Check:</span>
          <span style="padding:4px 10px;border-radius:7px;background:#0e1224;border:1px solid #2b325c;color:#e2e8f0">Every 6 hours ▾</span>
        </div>
        ${mgrs.map(([k, badge, name, cmd, st, scope]) => `
          <div class="pm-card ${k === selectedMgr ? "sel" : ""}" style="padding:12px 14px">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
              <span class="pm-chip" style="background:#262e59;color:#a5b4fc;border:1px solid #4338ca">${badge}</span>
              <strong style="font-size:13.5px">${name}</strong>
            </div>
            <div class="mono" style="font-size:11px;color:#94a3b8;margin-bottom:6px">${cmd}</div>
            <div style="display:flex;gap:6px;margin-bottom:8px">
              <span class="pm-chip" style="background:rgba(16,185,129,.18);color:#6ee7b7">${st}</span>
              <span class="pm-chip" style="background:#242a4d;color:#cbd5e1">${scope}</span>
            </div>
            <div style="display:flex;gap:6px;justify-content:space-between">
              <div style="display:flex;gap:6px"><span class="pm-btn pm-btn-p" style="padding:4px 10px;font-size:11.5px">Open</span><span class="pm-btn pm-btn-s" style="padding:4px 10px;font-size:11.5px">Edit</span><span class="pm-btn pm-btn-s" style="padding:4px 10px;font-size:11.5px">Probe</span></div>
              <span class="pm-btn pm-btn-r" style="padding:4px 10px;font-size:11.5px">Remove</span>
            </div>
          </div>
        `).join("")}
        <div style="display:flex;gap:10px;margin-top:auto">
          <span class="pm-btn pm-btn-p" style="flex:1;justify-content:center;padding:11px">+ Add Manager</span>
          <span class="pm-btn pm-btn-s" style="padding:11px 16px">Check Now</span>
        </div>
      </aside>
      <main class="pm-main">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div style="display:flex;gap:10px">
            <span class="pm-tab ${activeTab === "installed" ? "active" : ""}">Installed &amp; Updates</span>
            <span class="pm-tab ${activeTab === "search" ? "active" : ""}">Search &amp; Install</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;font-size:12.5px;color:#9aa5c4">
            <span>PkgMan · Universal Package Manager</span>
            <span class="pm-btn pm-btn-s" style="padding:6px 12px;background:#241c4a;border-color:#7c3aed;color:#e9d5ff">Dark Mode</span>
            <span class="pm-btn pm-btn-s" style="padding:6px 12px">☀ Light Mode</span>
          </div>
        </div>
        ${bodyHtml}
      </main>
    </div>
    ${overlayHtml}
  </div>`);
}

// =============================================================================
// PAGE DEFINITIONS (32 PNGs)
// =============================================================================
const pages = [
  // ---- VibeGalaxy (12) ----
  {
    name: "vibegalaxy-studio.png",
    html: vgShell(
      "studio",
      "VibeGalaxy Studio — Virtual Office",
      "",
      `<span class="btn btn-em">💬 Desk Chat</span><span class="btn btn-amb">📋 Stand-up</span><span class="btn btn-ghost">Pause</span><span class="btn btn-red">✕ Cancel</span>`,
      `<div class="pill-row">
        <span class="pill em">● Active Work</span>
        <span class="pill sky">Cycle Day 2/4 (1h/day)</span>
        <span class="pill">Cycle #3 · 02h 44m left</span>
        <span class="pill amb">Next: Quick Check-In</span>
        <span class="pill vio">⚡ Neural Studio (local) · agy 97% wk · copilot 68%</span>
      </div>
      <div style="flex:1;display:grid;grid-template-columns:1fr 390px;gap:14px;min-height:0">
        <div class="card" style="padding:12px;display:flex;flex-direction:column;gap:8px;min-height:0">
          <div style="font-size:12px;color:#34d399;font-weight:600">● 3 active: Sarah &amp; Elena collaborating · John waiting for your Accept</div>
          <div style="flex:1;border-radius:10px;overflow:hidden;border:1px solid #243352;background:#0a0f1c;display:flex;align-items:center;justify-content:center;min-height:0">
            <img src="${assets.vgOffice}" alt="Live SkiaSharp 2D Office Canvas" style="width:100%;height:100%;object-fit:contain" />
          </div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:10px;overflow:hidden">
          <div class="card-title" style="margin:0">Active Tasks &amp; Reviews</div>
          <div style="padding:11px;border-radius:10px;background:#131f36;border:1px solid #233352">
            <div style="font-size:12.5px;font-weight:700;color:#f1f5f9">Update Q4 Operations Handbook (.docx)</div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:4px"><span style="color:#94a3b8">John · Peer Approved</span><span style="color:#34d399;font-weight:700">Ready to Accept</span></div>
          </div>
          <div style="padding:11px;border-radius:10px;background:#131f36;border:1px solid #233352">
            <div style="font-size:12.5px;font-weight:700;color:#f1f5f9">Remote Work Policy Summary &amp; FAQ</div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:4px"><span style="color:#94a3b8">Elena · Private workspace</span><span style="color:#7dd3fc;font-weight:700">In Progress</span></div>
          </div>
          <div style="padding:11px;border-radius:10px;background:#131f36;border:1px solid #233352">
            <div style="font-size:12.5px;font-weight:700;color:#f1f5f9">Onboarding Checklist Review</div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:4px"><span style="color:#94a3b8">Marcus · Oasis (quota wait)</span><span style="color:#fcd34d;font-weight:700">To Do</span></div>
          </div>
          <div style="font-size:12.5px;font-weight:700;color:#7dd3fc;margin-top:4px">Team Progress Feed</div>
          <div class="mono" style="font-size:11px;line-height:1.65;color:#9fb2cf">
            [10:14:08] John: Submitted Q4_Operations_Handbook.docx for review<br/>
            [10:13:42] Sarah: Verified section numbering &amp; policy citations<br/>
            [10:12:19] Elena: Editing remote-work-faq.md (private copy)<br/>
            [10:11:04] Studio: Auto-saved safety checkpoint (local folder)<br/>
            [10:09:50] Studio: Remote publishing stays OFF until you confirm
          </div>
          <div style="margin-top:auto;padding-top:10px;border-top:1px solid #1e2d48;display:flex;justify-content:space-between;align-items:center;font-size:12px">
            <span style="color:#cbd5e1;font-weight:600">Project Folders &amp; Epics</span><span style="color:#38bdf8;font-weight:600">Manage →</span>
          </div>
        </div>
      </div>`,
      "Elena (Document Specialist) · Updating Remote Work Policy summary in private workspace",
    ),
  },
  {
    name: "vibegalaxy-board.png",
    html: vgShell(
      "board",
      "Work Board",
      "Every task runs in its own private folder copy. Click Reassign anytime to move work.",
      `<span class="btn btn-sky">+ Add Task</span><span class="btn btn-ghost">Filter: All Teammates</span>`,
      `<div style="flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;min-height:0">
        ${[
          ["To Do", "2", "#64748b", [
            ["Onboarding Checklist Refresh", "Marcus", "docs/onboarding-v2", "b-slate", "Reassign"],
            ["Executive Slide Notes", "Priya", "docs/exec-notes", "b-slate", "Reassign"],
          ]],
          ["In Progress", "2", "#38bdf8", [
            ["Remote Work Policy FAQ", "Elena", "draft/elena/policy-faq", "b-sky", "Open Workspace"],
            ["Vendor Renewal Comparison", "Sarah", "draft/sarah/vendors", "b-sky", "Open Workspace"],
          ]],
          ["Peer Review", "1", "#8b5cf6", [
            ["Travel Expense Guidelines", "Elena", "draft/elena/travel-guide", "b-vio", "Sarah reviewing"],
          ]],
          ["Ready to Accept", "1", "#10b981", [
            ["Q4 Operations Handbook (.docx)", "John", "draft/john/handbook-q4", "b-em", "Compare & Accept"],
          ]],
          ["Accepted", "2", "#059669", [
            ["Starter Folder Setup", "Studio", "main · checkpoint #1", "b-em", "Saved locally"],
            ["Q3 Retrospective Notes", "Sarah", "main · checkpoint #2", "b-em", "Saved locally"],
          ]],
        ].map(([col, cnt, color, items]) => `
          <div class="card" style="padding:12px;display:flex;flex-direction:column;gap:10px;border-top:3px solid ${color}">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:13.5px">${col}</strong>
              <span class="badge b-slate">${cnt}</span>
            </div>
            ${items.map(([t, who, br, bCls, cta]) => `
              <div style="padding:12px;border-radius:11px;background:#131f36;border:1px solid #243556;display:flex;flex-direction:column;gap:7px">
                <div style="font-size:13px;font-weight:700;color:#f1f5f9;line-height:1.35">${t}</div>
                <div style="font-size:11.5px;color:#94a3b8">Owner: <strong style="color:#cbd5e1">${who}</strong></div>
                <div class="mono" style="font-size:10.5px;color:#7dd3fc;background:#0a1222;padding:4px 7px;border-radius:6px;border:1px solid #1e2d48">${br}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px">
                  <span class="badge ${bCls}">${cta}</span>
                  <span style="font-size:11px;color:#64748b">Details ›</span>
                </div>
              </div>
            `).join("")}
          </div>
        `).join("")}
      </div>`,
      "6 isolated workspace copies clean · No automatic remote pushes enabled",
    ),
  },
  {
    name: "vibegalaxy-review.png",
    html: vgShell(
      "review",
      "Reviews & Previews",
      "Inspect changes side by side — including Word (.docx) document text excerpts — before clicking Accept.",
      `<span class="btn btn-sky">Open Meeting</span><span class="btn btn-em">▶ Open Preview</span><span class="btn btn-light">↑ Publish Online (Manual)</span>`,
      `<div style="flex:1;display:grid;grid-template-columns:1.25fr 0.75fr;gap:14px;min-height:0">
        <div class="card" style="display:flex;flex-direction:column;gap:12px;overflow:hidden">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <div style="font-size:16px;font-weight:700;color:#f8fafc">Q4 Operations Handbook — Policy &amp; PTO Updates</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:3px">Prepared by John · Checked by Sarah (Quality Reviewer) · <span class="mono" style="color:#7dd3fc">draft/john/handbook-q4</span></div>
            </div>
            <span class="badge b-em" style="font-size:11.5px;padding:4px 10px">Peer Approved</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="btn btn-em">✓ Accept</span>
            <span class="btn btn-sky">Compare Changes</span>
            <span class="btn btn-amb">Request Changes</span>
            <span class="btn btn-ghost">Open Folder</span>
          </div>
          <div style="border-radius:11px;background:#0a1222;border:1px solid #24385c;padding:12px;display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:12.5px;color:#7dd3fc">📄 Binary Document Preview — Q4_Operations_Handbook.docx</strong>
              <span class="badge b-sky">Changed · 48.2 KB → 51.6 KB (+3.4 KB)</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.5px;line-height:1.5">
              <div style="padding:9px;border-radius:8px;background:#1a1016;border:1px solid #4c1d2f;color:#fecdd3">
                <div style="font-weight:700;color:#fda4af;margin-bottom:4px">Previous Version (main)</div>
                Section 4.2 — Remote Work Days: Up to 2 days per week with manager email approval 48 hours in advance.
              </div>
              <div style="padding:9px;border-radius:8px;background:#0d1f18;border:1px solid #14532d;color:#bbf7d0">
                <div style="font-weight:700;color:#6ee7b7;margin-bottom:4px">Proposed Version (draft)</div>
                Section 4.2 — Hybrid &amp; Remote Work: Up to 3 days per week; log schedule on the shared calendar by Thursday.
              </div>
            </div>
            <div style="font-size:11px;color:#94a3b8">Extracted safely via streaming XML reader (DTD disabled · Office lock files ignored automatically).</div>
          </div>
          <div style="border-radius:11px;background:#0a1222;border:1px solid #1e2d48;padding:12px;flex:1;overflow:hidden">
            <div style="font-size:12px;font-weight:700;color:#cbd5e1;margin-bottom:6px">Also Modified: release-notes.md (+14 / -3)</div>
            <div class="mono" style="font-size:11.5px;line-height:1.6">
              <div style="color:#fda4af;background:rgba(244,63,94,.12);padding:1px 6px">- Updated hybrid guideline note for Q3 review cycle</div>
              <div style="color:#6ee7b7;background:rgba(16,185,129,.12);padding:1px 6px">+ Updated Q4 hybrid work guideline (Section 4.2)</div>
              <div style="color:#6ee7b7;background:rgba(16,185,129,.12);padding:1px 6px">+ Added travel reimbursement FAQ table &amp; links</div>
              <div style="color:#94a3b8;padding:1px 6px">  Next review scheduled: January 15, 2027</div>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="card" style="display:flex;flex-direction:column;gap:10px">
            <div class="card-title" style="margin:0">Live Preview &amp; Check</div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.5">Try the finished document or app safely before accepting changes into your main project folder. For C++/.NET/web apps, VibeGalaxy automatically compiles inside the private workspace first.</div>
            <div class="mono" style="padding:9px 11px;border-radius:8px;background:#09101d;border:1px solid #223352;font-size:11.5px;color:#7dd3fc">Preview: Q4_Operations_Handbook.docx (read-only copy)</div>
            <span class="btn btn-em" style="justify-content:center;padding:10px">▶ Open Preview</span>
          </div>
          <div class="card" style="display:flex;flex-direction:column;gap:10px">
            <div class="card-title" style="margin:0">Safety &amp; Publishing Controls</div>
            <div style="font-size:12px;color:#cbd5e1">Project Folder: <span class="mono" style="color:#7dd3fc">D:\\Projects\\q4-operations-handbook</span></div>
            <div style="font-size:12px;color:#cbd5e1">Main Branch: <span class="badge b-slate">main</span></div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 11px;border-radius:9px;background:#10192b;border:1px solid #233352">
              <span style="font-size:12px;color:#e2e8f0">Auto-Publish Online</span>
              <span class="badge b-em">OFF (Protected)</span>
            </div>
            <div style="font-size:11.5px;color:#94a3b8">GitHub account publishing is planned for a future update. All changes remain local on your PC.</div>
          </div>
        </div>
      </div>`,
      "Ready to Accept: 1 peer-reviewed deliverable · Remote publishing locked OFF",
    ),
  },
  {
    name: "vibegalaxy-teams.png",
    html: vgShell(
      "teams",
      "Teams & Workspace Profiles",
      "Choose a workspace style to adapt all button names, roles, and starter teams to your domain.",
      `<span class="btn btn-em">+ Create Starter Team</span><span class="btn btn-ghost">+ Add Teammate</span>`,
      `<div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="card-title" style="margin:0">Active Workspace Profile</div>
          <span style="font-size:12px;color:#6ee7b7">Switching updates roles, buttons &amp; review words immediately</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
          ${[
            ["Software Development", "Code, build & test", false],
            ["Office & Documents", "Word, PDFs & policies", true],
            ["Research & Operations", "Briefs, citations & SOPs", false],
            ["General Workspace", "Simple plain-English setup", false],
          ].map(([t, d, on]) => `
            <div style="padding:11px 12px;border-radius:11px;border:1.5px solid ${on ? "#10b981" : "#243554"};background:${on ? "rgba(16,185,129,.12)" : "#121d33"}">
              <div style="font-size:12.5px;font-weight:700;color:${on ? "#a7f3d0" : "#e2e8f0"}">${on ? "✓ " : ""}${t}</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:3px">${d}</div>
            </div>
          `).join("")}
        </div>
      </div>
      <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:14px;min-height:0">
        <div class="card" style="display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div class="card-title" style="margin:0">Core Team — Office &amp; Documents (4 Active)</div>
            <span class="badge b-em">Complete Coverage</span>
          </div>
          ${[
            ["Sarah", "Lead Coordinator", "Senior", "Neural Studio · local", "94%"],
            ["Elena", "Document Specialist", "Mid", "Antigravity · agy", "88%"],
            ["John", "Research Analyst", "Senior", "Claude Code · claude", "91%"],
            ["Marcus", "Quality Reviewer", "Senior", "GitHub Copilot · copilot", "12% (Oasis)"],
          ].map(([n, r, lv, eng, vit]) => `
            <div style="padding:11px 13px;border-radius:10px;background:#121e35;border:1px solid #243556;display:flex;align-items:center;justify-content:space-between">
              <div>
                <div style="font-size:13.5px;font-weight:700;color:#f8fafc">${n} <span class="badge b-sky" style="margin-left:5px">${r}</span></div>
                <div style="font-size:11.5px;color:#94a3b8;margin-top:2px">${lv} · Assistant: <strong style="color:#cbd5e1">${eng}</strong></div>
              </div>
              <span class="badge ${vit.includes("Oasis") ? "b-amb" : "b-em"}">Limit: ${vit}</span>
            </div>
          `).join("")}
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:10px">
          <div class="card-title" style="margin:0">One-Click Starter Role Packs</div>
          <div style="font-size:12px;color:#94a3b8">Add a balanced team matched to your chosen Workspace Profile in one click (BASIC keeps up to 4 active teammates).</div>
          ${[
            ["Office & Documents Pack", "Lead Coordinator + Document Specialist + Analyst + Reviewer", true],
            ["Research & Operations Pack", "Coordinator + Research Analyst + Operations Writer + QA Reviewer", false],
            ["General Workspace Pack", "Plain-English Coordinator + Writer + Helper + Reviewer", false],
          ].map(([t, d, on]) => `
            <div style="padding:13px;border-radius:11px;background:#121e35;border:1px solid ${on ? "#38bdf8" : "#243556"};display:flex;justify-content:space-between;align-items:center;gap:12px">
              <div><div style="font-size:13px;font-weight:700;color:#f1f5f9">${t}</div><div style="font-size:11.5px;color:#94a3b8;margin-top:3px">${d}</div></div>
              <span class="btn ${on ? "btn-em" : "btn-ghost"}">${on ? "Active Pack" : "Apply Pack"}</span>
            </div>
          `).join("")}
          <div style="margin-top:auto;padding:10px 12px;border-radius:9px;background:#0a1324;border:1px solid #1e3a5f;font-size:11.5px;color:#7dd3fc">
            Tip: Switching Workspace Profiles automatically updates built-in role titles without erasing custom teammate notes or history.
          </div>
        </div>
      </div>`,
      "Core Team coverage OK: 1 Coordinator, 2 Builders for peer review, 1 Quality Reviewer",
    ),
  },
  {
    name: "vibegalaxy-chat.png",
    html: vgShell(
      "chat",
      "Team Meetings & Desk Chat",
      "Talk directly to teammates with @Name or @all. Explanations automatically match your preferred detail level.",
      `<span class="btn btn-sky">Planning Meeting</span><span class="btn btn-amb">Quick Check-In</span><span class="btn btn-em">Final Review</span>`,
      `<div style="flex:1;display:grid;grid-template-columns:1fr 340px;gap:14px;min-height:0">
        <div class="card" style="display:flex;flex-direction:column;gap:12px;min-height:0">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #1e2d48">
            <strong style="font-size:14px">Meeting Room — Q4 Handbook Check-In</strong>
            <div style="display:flex;gap:6px;align-items:center;font-size:11.5px">
              <span style="color:#94a3b8">Detail Level:</span>
              <span class="badge b-em">Plain English</span>
              <span class="badge b-slate">Small</span>
              <span class="badge b-slate">Medium</span>
              <span class="badge b-slate">High</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;flex:1;overflow:hidden">
            ${[
              ["You", "#38bdf8", "10:10", "@all Please summarize what is ready to review in Q4_Operations_Handbook.docx before I click Accept."],
              ["Sarah · Lead Coordinator", "#10b981", "10:11", "John finished the Section 4.2 hybrid work update and I completed the peer review. All formatting and links checked out cleanly."],
              ["John · Research Analyst", "#a78bfa", "10:12", "Only one document changed (48.2 KB → 51.6 KB). The old and new paragraphs are side by side under Reviews & Previews — nothing touches your main folder until you click Accept."],
              ["Elena · Document Specialist", "#f59e0b", "10:13", "My separate Remote Work FAQ draft is still in progress in its own private workspace so it won't interfere with your review."],
            ].map(([who, col, ts, msg]) => `
              <div style="padding:12px 14px;border-radius:11px;background:#121d33;border-left:3.5px solid ${col}">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                  <strong style="color:${col}">${who}</strong><span style="color:#64748b">${ts}</span>
                </div>
                <div style="font-size:13px;color:#e2e8f0;line-height:1.45">${msg}</div>
              </div>
            `).join("")}
          </div>
          <div style="display:flex;gap:10px;padding-top:10px;border-top:1px solid #1e2d48">
            <div style="flex:1;padding:11px 14px;border-radius:10px;background:#09101d;border:1px solid #2b3f66;color:#94a3b8;font-size:13px">Message @Sarah, @Elena, @John, or @all…</div>
            <span class="btn btn-sky" style="padding:0 20px">Send</span>
          </div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:11px">
          <div class="card-title" style="margin:0">Plain-Language Summary</div>
          <div style="padding:12px;border-radius:10px;background:#0c1c17;border:1px solid #14532d;font-size:12.5px;color:#bbf7d0;line-height:1.5">
            <strong>Ready for you:</strong> 1 document update<br/>
            <strong>Still working:</strong> 1 FAQ draft<br/>
            <strong>Blockers:</strong> None<br/>
            <strong>Main folder safe?</strong> Yes — waiting on your Accept click.
          </div>
          <div style="font-size:12.5px;font-weight:700;color:#cbd5e1">Saved Meeting Notes</div>
          <div style="font-size:12px;color:#94a3b8;line-height:1.6">
            • 10:00 — Planning Meeting (4 notes)<br/>
            • 10:10 — Quick Check-In (Live)<br/>
            • All transcripts stored locally only
          </div>
          <span class="btn btn-ghost" style="margin-top:auto;justify-content:center">Export Meeting Notes (.md)</span>
        </div>
      </div>`,
      "Adaptive language: Plain English (no Git or programming jargon shown)",
    ),
  },
  {
    name: "vibegalaxy-epics.png",
    html: vgShell(
      "epics",
      "Projects & Epics",
      "Create a version-controlled project folder in one click, attach reference files, and define your goals.",
      `<span class="btn btn-em" style="font-size:13px;padding:9px 16px">+ Create Project Folder</span><span class="btn btn-sky">+ New Goal / Epic</span>`,
      `<div style="flex:1;display:grid;grid-template-columns:1.1fr 0.9fr;gap:14px;min-height:0">
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div class="card-title" style="margin:0">Active Project Folders</div>
            <span class="badge b-em">Auto-Versioned Locally</span>
          </div>
          <div style="padding:14px;border-radius:12px;background:#12203a;border:1.5px solid #10b981;display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:14.5px;color:#f8fafc">📁 q4-operations-handbook</strong>
              <span class="badge b-em">Linked · Active</span>
            </div>
            <div class="mono" style="font-size:12px;color:#7dd3fc">D:\\Projects\\q4-operations-handbook</div>
            <div style="font-size:12px;color:#cbd5e1">Version history initialized automatically · Office lock files ignored (<code>~$*.docx</code>) · Protected main branch: <code>main</code></div>
            <div style="display:flex;gap:8px"><span class="btn btn-ghost" style="padding:5px 10px;font-size:11.5px">Open Folder</span><span class="btn btn-ghost" style="padding:5px 10px;font-size:11.5px">Attach Files</span></div>
          </div>
          <div style="padding:14px;border-radius:12px;background:#111c30;border:1px solid #243554;display:flex;flex-direction:column;gap:6px">
            <strong style="font-size:14px;color:#f1f5f9">📁 customer-faq-refresh</strong>
            <div class="mono" style="font-size:11.5px;color:#94a3b8">D:\\Projects\\customer-faq-refresh</div>
            <div style="font-size:11.5px;color:#94a3b8">Created in 1 click · Starter README.md &amp; initial safety checkpoint ready</div>
          </div>
          <div style="margin-top:auto;padding:12px 14px;border-radius:10px;background:#0b1526;border:1px dashed #38bdf8;font-size:12px;color:#bae6fd;line-height:1.5">
            <strong>1-Click Folder Safety:</strong> If a folder name already exists, VibeGalaxy safely creates <code>name-2</code> and checks branch names before writing anything. Windows reserved names are blocked automatically.
          </div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div class="card-title" style="margin:0">Selected Epic — Q4 Operations Handbook</div>
          <div>
            <div style="font-size:11.5px;color:#94a3b8;margin-bottom:4px">Goal Description</div>
            <div style="padding:11px;border-radius:9px;background:#0a1222;border:1px solid #243556;font-size:12.5px;color:#e2e8f0;line-height:1.5">
              Refresh the hybrid remote work policy, update onboarding checklists, and produce a clean Word (.docx) review draft for leadership sign-off.
            </div>
          </div>
          <div>
            <div style="font-size:11.5px;color:#94a3b8;margin-bottom:6px">Attached Reference Files (3)</div>
            ${[
              ["Q3_Handbook_Final.docx", "Word Doc · 48.2 KB"],
              ["leadership-notes-nov.md", "Markdown Notes · 6.1 KB"],
              ["org-chart-2027.png", "Image Reference · 184 KB"],
            ].map(([f, m]) => `
              <div style="padding:9px 12px;border-radius:8px;background:#121d33;border:1px solid #233352;display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <strong style="color:#f1f5f9">${f}</strong><span style="color:#94a3b8">${m}</span>
              </div>
            `).join("")}
          </div>
          <div style="font-size:11.5px;color:#6ee7b7;margin-top:auto">✓ Ready for Planning Meeting · 3 linked files readable inside private workspaces</div>
        </div>
      </div>`,
      "Default projects folder: D:\\Projects · GitHub publishing coming in a future update",
    ),
  },
  {
    name: "vibegalaxy-ai-engines.png",
    html: vgShell(
      "engines",
      "Connected AI Assistants",
      "Use the AI tools you already own — or connect private offline models free through Neural Studio.",
      `<span class="btn btn-sky">↻ Rescan Tools</span><span class="btn btn-ghost">Mode: Multi-Assistant (PRO)</span>`,
      `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;flex:1;align-content:start">
        ${[
          ["Neural Studio", "neural", "Ready · Local Offline", "b-em", "#10b981", "Zero per-token fee · Runs locally on your PC (Air-Gap ON)", "ACP v2 · Auto-discovered"],
          ["Antigravity", "agy", "Ready · Signed In", "b-em", "#38bdf8", "Uses your own account / subscription · No markup", "ACP v2 · Built-in"],
          ["Claude Code", "claude", "Ready · Signed In", "b-em", "#a78bfa", "Billed directly by Anthropic · claude-agent-acp", "ACP v2 · Connected"],
          ["GitHub Copilot", "copilot", "Ready · 68% Quota", "b-sky", "#60a5fa", "Billed directly by GitHub · Built-in ACP stdio", "ACP v2 · Connected"],
          ["OpenAI Codex", "codex", "Ready · 84% Window", "b-sky", "#34d399", "Billed directly by OpenAI · codex-acp", "ACP v1/v2 · Connected"],
          ["Gemini CLI", "gemini", "Available · Sign In", "b-amb", "#f59e0b", "Billed directly by Google · In-app sign-in ready", "ACP v1 · Click Sign In"],
        ].map(([name, cmd, status, bCls, accent, note, proto]) => `
          <div class="card" style="display:flex;flex-direction:column;gap:10px;border-top:3px solid ${accent}">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div><strong style="font-size:16px;color:#f8fafc">${name}</strong><div class="mono" style="font-size:11.5px;color:#7dd3fc">${cmd}</div></div>
              <span class="badge ${bCls}">${status}</span>
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.45">${note}</div>
            <div style="font-size:11px;color:#94a3b8">${proto}</div>
            <div style="display:flex;gap:8px;margin-top:4px">
              <span class="btn btn-ghost" style="padding:5px 11px;font-size:11.5px">${status.includes("Sign In") ? "Sign In" : "Check Quota"}</span>
              <span class="btn btn-ghost" style="padding:5px 11px;font-size:11.5px">Details</span>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="card" style="padding:12px 16px;font-size:12px;color:#94a3b8;display:flex;justify-content:space-between;align-items:center">
        <span><strong style="color:#f1f5f9">Billing disclosure:</strong> External AI subscriptions are billed separately by each provider. VibeGalaxy charges zero token markup.</span>
        <span class="badge b-em">5 / 6 Ready</span>
      </div>`,
      "Scanning verifies readiness without sending any paid prompts",
    ),
  },
  {
    name: "vibegalaxy-models.png",
    html: vgShell(
      "models",
      "AI Model Settings & Style Matching",
      "Automatic model selection for every role — plus optional manual overrides and reference style scanning (Ultra & Commercial).",
      `<span class="btn btn-sky">↻ Rebalance Auto Brains</span><span class="btn btn-ghost">Broken-Model Recovery: ON</span>`,
      `<div style="flex:1;display:grid;grid-template-columns:1.1fr 0.9fr;gap:14px;min-height:0">
        <div class="card" style="display:flex;flex-direction:column;gap:10px">
          <div class="card-title" style="margin:0">Experience-Tier Model Mapping</div>
          ${[
            ["Principal / Lead", "neural · qwen25-coder-7b / claude-sonnet", "Deep reasoning, architecture & final reviews"],
            ["Senior", "agy · gemini-pro / copilot-default", "Complex tasks & peer review checks"],
            ["Mid", "codex · gpt-5-codex / neural · llama32-3b", "Daily drafts, updates & focused edits"],
            ["Junior / Fast", "neural · olmoe-1b-7b (38.6 tok/s CPU)", "Quick summaries, checklists & formatting"],
          ].map(([tier, model, desc]) => `
            <div style="padding:12px 14px;border-radius:10px;background:#121e35;border:1px solid #243556">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-size:13.5px;color:#f8fafc">${tier}</strong>
                <span class="mono" style="font-size:11.5px;color:#6ee7b7">${model}</span>
              </div>
              <div style="font-size:11.5px;color:#94a3b8;margin-top:4px">${desc}</div>
            </div>
          `).join("")}
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:11px">
          <div class="card-title" style="margin:0">Optional Style &amp; Writing Fingerprint</div>
          <div style="font-size:12px;color:#cbd5e1;line-height:1.5">Point a teammate at a past project folder to match commit tone, document formatting, or coding conventions automatically.</div>
          <div class="mono" style="padding:10px 12px;border-radius:9px;background:#0a1222;border:1px solid #243556;font-size:11.5px;color:#7dd3fc">Style Source: D:\\Archive\\company-handbook-2026</div>
          <div style="padding:12px;border-radius:10px;background:#121e35;border:1px solid #243556;font-size:12px;color:#cbd5e1;line-height:1.6">
            • Tone: Concise plain English, active voice<br/>
            • Headings: Sentence case, numbered sections<br/>
            • Safety: No silent overwrites or external pushes
          </div>
          <div style="margin-top:auto;padding:10px 12px;border-radius:9px;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.35);font-size:11.5px;color:#6ee7b7">
            ✓ Automatic broken-model recovery is included free on all tiers (including BASIC).
          </div>
        </div>
      </div>`,
      "License: PRO / Ultra Preview · Local workspace database synced with CLI",
    ),
  },
  {
    name: "vibegalaxy-cli-ceremony.png",
    html: vgCliFrame(
      "Meetings & Slash Commands",
      0,
      `<div class="mono" style="line-height:1.15;font-size:15px;margin:4px 0 14px;background:linear-gradient(90deg,#22d3ee,#818cf8,#c084fc);-webkit-background-clip:text;color:transparent;font-weight:900;white-space:pre">   ╔══════╗   ██╗   ██╗██╗██████╗ ███████╗ ██████╗  █████╗ ██╗      █████╗ ██╗  ██╗██╗   ██╗
 &lt; ║  ✦✦  ║ &gt; ██║   ██║██║██╔══██╗██╔════╝██╔════╝ ██╔══██╗██║     ██╔══██╗╚██╗██╔╝╚██╗ ██╔╝
   ╚══════╝   ╚██╗ ██╔╝██║██████╔╝█████╗  ██║  ███╗███████║██║     ███████║ ╚███╔╝  ╚████╔╝
     ✦  ✦      ╚████╔╝ ██║██╔══██╗██╔══╝  ██║   ██║██╔══██║██║     ██╔══██║ ██╔██╗   ╚██╔╝
                ╚═══╝  ╚═╝██████╔╝███████╗╚██████╔╝██║  ██║███████╗██║  ██║██╔╝ ██╗   ██║</div>
      <div style="color:#94a3b8;font-size:14.5px;margin-bottom:14px">AI Team &amp; Project Studio · Terminal Companion (<code>vibeglxy</code>) · One license unlocks Desktop + CLI</div>
      <div style="color:#cbd5e1;margin-bottom:12px">
        <span style="color:#34d399;font-weight:700">[10:12] [Sarah · Lead Coordinator]</span><br/>
        │ Welcome! Your workspace is set to <strong>Office &amp; Documents</strong> with <strong>Plain English</strong> updates.<br/>
        │ John's update to <strong>Q4_Operations_Handbook.docx</strong> passed peer review and is ready for <strong>Accept</strong>.
      </div>
      <div style="border:1px solid #4f6491;border-radius:8px;padding:12px 16px;background:#0f172b;width:1180px">
        <div style="color:#7dd3fc;font-weight:700;margin-bottom:6px">Slash Commands (Tab complete · Enter run · ↑/↓ select)</div>
        ${[
          ["▸ /epic create-folder", "Create a safe, version-controlled project folder in one step", true],
          ["  /settings profile", "Switch Workspace Profile (Software, Office & Docs, Research & Ops, General)", false],
          ["  /prs", "Open Reviews & Previews tab (.docx excerpts & live previews)", false],
          ["  /demo", "Launch a safe preview before accepting changes", false],
          ["  /team role-pack", "Apply starter role packs matched to your Workspace Profile", false],
          ["  /engines", "Check connected AI assistants (including local Neural Studio)", false],
          ["  /help", "Show all keyboard shortcuts and slash commands", false],
        ].map(([c, d, sel]) => `<div style="display:flex;gap:28px;${sel ? "color:#6ee7b7;font-weight:700" : "color:#cbd5e1"}"><span style="width:260px">${c}</span><span style="color:${sel ? "#a7f3d0" : "#94a3b8"}">${d}</span></div>`).join("")}
      </div>`,
    ),
  },
  {
    name: "vibegalaxy-cli-board.png",
    html: vgCliFrame(
      "Work Board & OS Alerts",
      5,
      `<div style="color:#7dd3fc;font-weight:700;margin-bottom:10px">WORK BOARD — Profile: Office &amp; Documents (Main folder protected)</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:16px">
        <div style="border:1px solid #2b3c60;border-radius:8px;padding:12px 16px;background:#0f172b">
          <div style="color:#6ee7b7;font-weight:700;margin-bottom:6px">● Ready to Accept (1)</div>
          <div>  #14 Q4_Operations_Handbook.docx</div>
          <div style="color:#94a3b8;font-size:14.5px">      John → Peer checked by Sarah · draft/john/handbook-q4</div>
        </div>
        <div style="border:1px solid #2b3c60;border-radius:8px;padding:12px 16px;background:#0f172b">
          <div style="color:#7dd3fc;font-weight:700;margin-bottom:6px">● In Progress (2)</div>
          <div>  #15 Remote Work Policy FAQ (Elena)</div>
          <div>  #16 Vendor Renewal Comparison (Sarah)</div>
        </div>
      </div>
      <div style="border:1px solid #2b3c60;border-radius:8px;padding:12px 16px;background:#0c1426;margin-bottom:14px">
        <div style="color:#fcd34d;font-weight:700;margin-bottom:6px">Recent OS Notifications</div>
        <div>  [10:14] ✓ Peer review approved for Q4 Operations Handbook</div>
        <div>  [10:08] ⚠ Marcus paused in Vacation Oasis (assistant limit reached — will resume automatically)</div>
        <div>  [09:55] ✓ Safety checkpoint saved locally on main</div>
      </div>
      <div style="color:#94a3b8;font-size:15px">Keys: [r] Reassign task &nbsp;·&nbsp; [a] Accept ready item &nbsp;·&nbsp; [p] Open preview &nbsp;·&nbsp; [b] View blockers</div>`,
      "Board · Press Enter to inspect selected task or type /command",
    ),
  },
  {
    name: "vibegalaxy-cli-engines.png",
    html: vgCliFrame(
      "Connected AI Assistants",
      2,
      `<div style="color:#7dd3fc;font-weight:700;margin-bottom:12px">CONNECTED AI ASSISTANTS — Auto-discovered (Zero token markup)</div>
      <div style="border:1px solid #2b3c60;border-radius:8px;padding:14px 18px;background:#0f172b;display:grid;grid-template-columns:220px 230px 140px 1fr;row-gap:10px;column-gap:18px;align-items:center">
        <div style="color:#94a3b8;border-bottom:1px solid #243554;padding-bottom:6px;grid-column:1 / -1;display:grid;grid-template-columns:220px 230px 140px 1fr;column-gap:18px;font-weight:700"><span>ASSISTANT</span><span>STATUS</span><span>PROTOCOL</span><span>VITALITY / LIMIT</span></div>
        <span style="color:#34d399;font-weight:700">neural (local)</span><span style="color:#6ee7b7">● Ready (Offline)</span><span>ACP v2</span><span><span style="color:#34d399">██████████</span> Unlimited local</span>
        <span style="color:#38bdf8;font-weight:700">agy</span><span style="color:#6ee7b7">● Signed In</span><span>ACP v2</span><span><span style="color:#38bdf8">█████████░</span> 97% wk / 93% 5h</span>
        <span style="color:#c4b5fd;font-weight:700">claude</span><span style="color:#6ee7b7">● Signed In</span><span>ACP v2</span><span style="color:#94a3b8">Check /usage inside Claude</span>
        <span style="color:#60a5fa;font-weight:700">copilot</span><span style="color:#6ee7b7">● Signed In</span><span>ACP v2</span><span><span style="color:#60a5fa">███████░░░</span> 68% premium</span>
        <span style="color:#6ee7b7;font-weight:700">codex</span><span style="color:#6ee7b7">● Signed In</span><span>ACP v1/v2</span><span><span style="color:#6ee7b7">████████░░</span> 84% window</span>
        <span style="color:#fcd34d;font-weight:700">gemini</span><span style="color:#fcd34d">○ Sign In Needed</span><span>ACP v1</span><span style="color:#64748b">Run /engine signin gemini</span>
      </div>
      <div style="margin-top:16px;color:#cbd5e1">Local Neural Studio models are detected automatically with zero outbound network access required.</div>`,
      "Assistants · Press [s] to rescan · [l] to sign in",
    ),
  },
  {
    name: "vibegalaxy-cli-prs.png",
    html: vgCliFrame(
      "Reviews & Runnable Previews",
      4,
      `<div style="color:#7dd3fc;font-weight:700;margin-bottom:12px">REVIEWS &amp; PREVIEWS — Peer-checked before touching your main folder</div>
      <div style="border:1.5px solid #10b981;border-radius:8px;padding:14px 18px;background:#0f172b;margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px">
          <strong style="color:#f8fafc">▸ [READY] Q4 Operations Handbook (.docx) — by John (checked by Sarah)</strong>
          <span style="color:#6ee7b7;font-weight:700">Peer Approved</span>
        </div>
        <div style="color:#94a3b8;font-size:15px">Branch: draft/john/handbook-q4 · Remote publish: LOCKED OFF</div>
        <div style="margin-top:8px;color:#cbd5e1;font-size:15px">Binary Document Preview: Q4_Operations_Handbook.docx (48.2 KB → 51.6 KB)</div>
        <div style="color:#fda4af;font-size:14.5px">- Section 4.2: Up to 2 remote days per week with 48h email approval.</div>
        <div style="color:#6ee7b7;font-size:14.5px">+ Section 4.2: Up to 3 remote days per week logged on shared calendar.</div>
      </div>
      <div style="border:1px solid #2b3c60;border-radius:8px;padding:14px 18px;background:#0c1426">
        <div style="color:#7dd3fc;font-weight:700;margin-bottom:4px">Built-in Live Preview Launcher</div>
        <div style="color:#cbd5e1;font-size:15px">• Document projects: opens read-only preview excerpt safely without lock conflicts.</div>
        <div style="color:#cbd5e1;font-size:15px">• C++ / .NET / Web apps: automatically compiles inside the private workspace before launching!</div>
      </div>
      <div style="margin-top:14px;color:#6ee7b7">Actions: [a] Accept &amp; Save to Main &nbsp;·&nbsp; [d] Compare Changes &nbsp;·&nbsp; [p] Launch Preview &nbsp;·&nbsp; [r] Request Changes</div>`,
      "Reviews · Press [p] to preview or [a] to Accept",
    ),
  },

  // ---- Neural Studio (7: 3 NEW + 4 full-frame live SkiaSharp renders) ----
  {
    name: "neuralstudio-standard-chat.png",
    html: doc(nsCss, `
    <div class="win-frame">
      <div class="win-titlebar">
        <div class="left"><img src="${assets.nsIcon}" alt="" /><span>Neural Studio — Private Local AI</span></div>
        <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
      </div>
      <div class="ns-top">
        <div class="ns-brand"><img src="${assets.nsIcon}" alt="" /><span>Neural Studio</span></div>
        <div class="ns-tabs"><span class="active">Chat</span><span>Model Hub</span><span>Orchestration</span><span>Training</span></div>
        <div class="ns-seg"><span class="on-std">Standard</span><span>⚗ Advanced Lab</span></div>
        <div class="ns-badges"><span class="ns-pill airgap">● Air-Gap ON</span></div>
      </div>
      <div class="ns-body">
        <div style="display:flex;align-items:center;justify-content:space-between;background:#0d1526;border:1px solid #1f2e4c;border-radius:12px;padding:10px 16px">
          <div style="display:flex;gap:10px;align-items:center">
            <span style="font-size:12.5px;color:#94a3b8">Active Model:</span>
            <strong style="font-size:13.5px;color:#f8fafc">Qwen2.5-Coder-7B (Balanced)</strong>
            <span class="ns-pill" style="font-size:11px">Processor Only · Auto-Tuned</span>
            <span class="ns-pill" style="font-size:11px;color:#6ee7b7">Offline · No data leaves PC</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="ns-pill perm">Permissions: Balanced ▾</span>
            <span class="btn btn-dark">↶ Undo Edit</span>
            <span class="btn btn-dark">Switch Model</span>
          </div>
        </div>
        <div style="flex:1;display:grid;grid-template-columns:1fr 310px;gap:14px;min-height:0">
          <div class="ns-card" style="display:flex;flex-direction:column;gap:14px;min-height:0">
            <div style="display:flex;flex-direction:column;gap:14px;flex:1;overflow:hidden">
              <div style="align-self:flex-end;max-width:70%;padding:13px 16px;border-radius:14px 14px 4px 14px;background:#163056;border:1px solid #2b548a;font-size:13.5px;line-height:1.5;color:#f1f5f9">
                Review the attached <strong>Vendor_Policy_Draft.pdf</strong> and list any missing renewal dates or approval steps in plain bullets. Keep everything offline.
              </div>
              <div style="align-self:flex-start;max-width:82%;padding:15px 18px;border-radius:14px 14px 14px 4px;background:#111c32;border:1px solid #243658;font-size:13.5px;line-height:1.6;color:#e2e8f0">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:12px;color:#6ee7b7;font-weight:700">
                  <span>● Local Reply (Air-Gap ON · 0 bytes sent online)</span>
                  <span style="color:#64748b">· Referenced 1 attached file</span>
                </div>
                Here are the 3 items missing from <strong>Vendor_Policy_Draft.pdf</strong>:
                <ul style="margin:8px 0 10px 20px">
                  <li><strong>Auto-renewal notice window (Section 2):</strong> No cancellation deadline is listed before annual billing renews.</li>
                  <li><strong>Finance sign-off threshold (Section 4):</strong> Contracts above $5,000 do not specify who approves them.</li>
                  <li><strong>Data retention clause (Section 6):</strong> Missing timeline for deleting vendor copies after termination.</li>
                </ul>
                <div style="font-size:12px;color:#7dd3fc">Want me to save a clean summary note to <code>review-notes.md</code>? You will be asked to approve first.</div>
              </div>
              <div style="align-self:flex-start;padding:10px 14px;border-radius:10px;background:#0d1f18;border:1px solid #14532d;font-size:12px;color:#a7f3d0;display:flex;align-items:center;gap:10px">
                <span>✓ Safe Mode: Edit permission prompt paused before writing <code>review-notes.md</code></span>
                <span class="btn btn-em" style="padding:4px 10px;font-size:11px">Approve Once</span>
                <span class="btn btn-dark" style="padding:4px 10px;font-size:11px">Skip</span>
              </div>
            </div>
            <div style="display:flex;gap:10px;align-items:center;padding-top:12px;border-top:1px solid #1e2d48">
              <span class="btn btn-dark">+ Attach File (1/5)</span>
              <div style="flex:1;padding:12px 15px;border-radius:10px;background:#080e1a;border:1px solid #2b3f66;color:#94a3b8;font-size:13px">Ask a question or describe a task… (runs privately on your computer)</div>
              <span class="btn btn-em" style="padding:11px 22px">Send</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="ns-card" style="display:flex;flex-direction:column;gap:9px">
              <div style="font-size:13px;font-weight:700;color:#f8fafc">Attached Local Files</div>
              <div style="padding:9px 11px;border-radius:9px;background:#121e36;border:1px solid #233558;font-size:12px">
                <strong style="color:#f1f5f9">Vendor_Policy_Draft.pdf</strong>
                <div style="color:#94a3b8;margin-top:2px">14 pages · Read offline only</div>
              </div>
              <div style="font-size:11px;color:#94a3b8">Free Basic includes up to 5 files. Pro unlocks unlimited folders.</div>
            </div>
            <div class="ns-card" style="display:flex;flex-direction:column;gap:8px">
              <div style="font-size:13px;font-weight:700;color:#f8fafc">Improve This Reply</div>
              <div style="font-size:11.5px;color:#94a3b8;line-height:1.45">Rate helpful answers to build a private, local style helper on your PC.</div>
              <div style="display:flex;gap:8px"><span class="btn btn-em" style="flex:1;justify-content:center">👍 Helpful</span><span class="btn btn-dark" style="flex:1;justify-content:center">👎 Adjust</span></div>
            </div>
            <div class="ns-card" style="margin-top:auto;background:#15122b;border-color:#4c1d95">
              <div style="font-size:12.5px;font-weight:700;color:#ddd6fe;margin-bottom:4px">Need Layer Charts or Tuning?</div>
              <div style="font-size:11.5px;color:#a5b4fc;line-height:1.45">Click <strong>Advanced Lab</strong> above anytime — zero model reload required.</div>
            </div>
          </div>
        </div>
      </div>
      <div class="ns-foot">
        <span>Standard Mode — Zero live graph overhead · Local workspace private on your PC · Encrypted SecretVault</span>
        <span>Plan: Basic (Free) · Shared with neural / nstudio CLI</span>
      </div>
    </div>`),
  },
  {
    name: "neuralstudio-model-hub.png",
    html: doc(nsCss, `
    <div class="win-frame">
      <div class="win-titlebar">
        <div class="left"><img src="${assets.nsIcon}" alt="" /><span>Neural Studio — Model Hub &amp; Quick-Add Helpers</span></div>
        <div class="win-controls"><span>—</span><span>□</span><span>✕</span></div>
      </div>
      <div class="ns-top">
        <div class="ns-brand"><img src="${assets.nsIcon}" alt="" /><span>Neural Studio</span></div>
        <div class="ns-tabs"><span>Chat</span><span class="active">Model Hub</span><span>Orchestration</span><span>Training</span></div>
        <div class="ns-seg"><span class="on-std">Standard</span><span>⚗ Advanced Lab</span></div>
        <div class="ns-badges"><span class="ns-pill airgap">● Air-Gap ON</span></div>
      </div>
      <div class="ns-body">
        <div class="ns-card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
          <div style="display:flex;gap:14px;align-items:center;font-size:12.5px">
            <strong style="color:#7dd3fc">Your PC:</strong>
            <span>No dedicated GPU (CPU mode) · <strong>16.0 GiB RAM</strong> · 8 CPU threads</span>
            <span class="ns-pill" style="color:#6ee7b7">💾 142.8 GB Free Disk</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="ns-pill airgap">✓ Fits My PC Only</span>
            <span class="btn btn-sky">Scan Ollama / LM Studio</span>
            <span class="btn btn-dark">Search Hugging Face</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
          ${[
            ["Llama 3.2 3B", "1.9 GB · Balanced (Recommended)", "Fits Comfortably", "rgba(16,185,129,.16)", "#6ee7b7", "Llama Community", "Fast everyday chat, emails, summaries & business notes."],
            ["Qwen2.5-Coder 7B", "4.4 GB · Balanced (Recommended)", "Processor Only (Slower)", "rgba(56,189,248,.16)", "#7dd3fc", "Apache 2.0", "Best all-around coding, scripts, SQL & local agent helper."],
            ["OLMoE-1B-7B (MoE)", "4.0 GB · Balanced (Recommended)", "SSD Streaming (MoE)", "rgba(139,92,246,.2)", "#c4b5fd", "Apache 2.0", "Dynamic expert streaming keeps only ~297 MB core resident in RAM."],
            ["SmolLM2 360M", "256 MB · Ultra Light", "Fits Comfortably", "rgba(16,185,129,.16)", "#6ee7b7", "Apache 2.0", "Fast compact CPU helper — ideal for instant everyday replies & testing."],
          ].map(([name, size, fit, fbg, fcol, lic, desc]) => `
            <div class="ns-card" style="display:flex;flex-direction:column;gap:9px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                <strong style="font-size:15px;color:#f8fafc">${name}</strong>
                <span style="padding:3px 8px;border-radius:999px;font-size:10px;font-weight:700;background:${fbg};color:${fcol};white-space:nowrap">${fit}</span>
              </div>
              <div style="font-size:11.5px;color:#94a3b8">${size}</div>
              <div style="font-size:12.5px;color:#cbd5e1;line-height:1.45;flex:1">${desc}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
                <span style="padding:2px 8px;border-radius:6px;font-size:10.5px;background:#17223a;color:#cbd5e1;border:1px solid #2b3f66">License: ${lic}</span>
                <span class="btn btn-em" style="padding:5px 12px;font-size:11.5px">${name.includes("Qwen") ? "Use Model" : "Download"}</span>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="ns-card" style="display:flex;flex-direction:column;gap:12px;flex:1">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <strong style="font-size:15px;color:#f8fafc">Quick-Add Helpers (1-Click Setup)</strong>
              <div style="font-size:12px;color:#94a3b8;margin-top:2px">Add ready-made specialists sized automatically for your PC — or connect external assistants like <code>agy</code>.</div>
            </div>
            <span class="ns-pill">Zero Python required</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:11px">
            ${[
              ["🧭 Smart Router", "Routes each prompt automatically to the best local helper.", "btn-sky", "+ Add Router"],
              ["⚡ Antigravity (agy)", "Connect your local agy CLI assistant into hybrid teams.", "btn-vio", "+ Add agy"],
              ["💻 Coding Helper", "Code edits, tests & safe undo checkpoints offline.", "btn-em", "+ Add Coder"],
              ["📋 Business Ops", "SOPs, checklists, meeting recaps & policy drafts.", "btn-em", "+ Add Ops"],
              ["📄 Medical & Policy Doc Review*", "Private paperwork summarization offline (non-diagnostic).", "btn-em", "+ Add Reviewer"],
            ].map(([t, d, bc, cta]) => `
              <div style="padding:13px;border-radius:11px;background:#111c33;border:1px solid #243658;display:flex;flex-direction:column;gap:8px">
                <strong style="font-size:13px;color:#f8fafc">${t}</strong>
                <div style="font-size:11.5px;color:#94a3b8;line-height:1.45;flex:1">${d}</div>
                <span class="btn ${bc}" style="justify-content:center;padding:6px 10px;font-size:11.5px">${cta}</span>
              </div>
            `).join("")}
          </div>
          <div style="font-size:11px;color:#7e93b3;margin-top:auto">
            *Medical &amp; Policy Document Review helper is strictly for private paperwork review and drafting assistance — not medical diagnosis or clinical advice. Models download separately under each publisher's license.
          </div>
        </div>
      </div>
      <div class="ns-foot">
        <span>Zero-copy import supported for Ollama &amp; LM Studio .gguf files · Disk check active</span>
        <span>Models folder: %LOCALAPPDATA%\\NeuralStudio\\models</span>
      </div>
    </div>`),
  },
  {
    name: "neuralstudio-cli.png",
    html: doc(`
    body { background: #0a0f1c; color: #dbe7f5; font-family: "Cascadia Code", "Consolas", monospace; }
    .term-wrap { width: 1600px; height: 1000px; display: flex; flex-direction: column; background: #070c16; }
    .term-bar { height: 44px; background: #101728; border-bottom: 1px solid #23304c; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; }
    .dots { display: flex; gap: 9px; }
    .dot { width: 12px; height: 12px; border-radius: 50%; }
    .t-head { padding: 14px 24px; background: #0b1120; border-bottom: 1px solid #1e2c48; display:flex; justify-content:space-between; align-items:center; font-size:15.5px; }
    .t-pill { padding: 2px 9px; border-radius: 4px; font-size: 13px; font-weight: 700; margin-left: 8px; }
    .t-body { flex: 1; padding: 20px 26px; display: flex; flex-direction: column; justify-content: space-between; font-size: 16px; line-height: 1.5; }
    .t-in { border: 1.5px solid #8b5cf6; border-radius: 8px; padding: 14px 18px; position: relative; background: #050912; }
    .t-in-lbl { position: absolute; top: -11px; left: 16px; background: #070c16; padding: 0 8px; color: #c4b5fd; font-size: 14px; }
    .t-foot { padding: 12px 26px 16px; color: #7e92b0; font-size: 14.5px; border-top: 1px solid #172238; }
    `, `
    <div class="term-wrap">
      <div class="term-bar">
        <div class="dots"><span class="dot" style="background:#ef4444"></span><span class="dot" style="background:#f59e0b"></span><span class="dot" style="background:#10b981"></span></div>
        <div style="font-size:15px;font-weight:700;color:#e2e8f0">neural — Interactive Local AI Terminal (nstudio)</div>
        <div style="font-size:13px;color:#64748b">Shared license with Desktop</div>
      </div>
      <div class="t-head">
        <div>
          <span style="color:#a78bfa;font-weight:700">◆ Neural Studio CLI</span>
          <span class="t-pill" style="background:#064e3b;color:#6ee7b7">● Air-Gap ON</span>
          <span class="t-pill" style="background:#1e3a5f;color:#7dd3fc">CPU-Only + Low-RAM</span>
          <span class="t-pill" style="background:#312e81;color:#c4b5fd">PRO</span>
        </div>
        <div>
          <span style="color:#34d399;font-weight:700">38.6 tok/s</span>
          <span style="color:#94a3b8"> · OLMoE-1B-7B-Q4_K_M · Cache 512 MB cap</span>
        </div>
      </div>
      <div class="t-body">
        <div>
          <div style="line-height:1.18;font-size:14.5px;margin-bottom:14px;background:linear-gradient(90deg,#34d399,#38bdf8,#a78bfa);-webkit-background-clip:text;color:transparent;font-weight:900;white-space:pre"> ███╗   ██╗███████╗██╗   ██╗██████╗  █████╗ ██╗         ██████╗██╗     ██╗
 ████╗  ██║██╔════╝██║   ██║██╔══██╗██╔══██╗██║        ██╔════╝██║     ██║
 ██╔██╗ ██║█████╗  ██║   ██║██████╔╝███████║██║        ██║     ██║     ██║
 ██║╚██╗██║██╔══╝  ██║   ██║██╔══██╗██╔══██║██║        ██║     ██║     ██║
 ██║ ╚████║███████╗╚██████╔╝██║  ██║██║  ██║███████╗   ╚██████╗███████╗██║</div>
          <div style="border:1px solid #243658;border-radius:8px;padding:12px 16px;background:#0d1425;margin-bottom:14px;font-size:15px">
            <span style="color:#6ee7b7;font-weight:700">Engine:</span> C++20 native · <span style="color:#7dd3fc">Resident Core:</span> 296.6 MB (7.4%) · <span style="color:#c4b5fd">StreamingWeightCache:</span> 3.01–3.28 GB/s NVMe · <span style="color:#fcd34d">GEMV:</span> 8/8 verified<br/>
            <span style="color:#94a3b8">Sparkline: ▁▂▃▄▆▇█▇▆▅▇█▇▆▄▃▅▆▇█ &nbsp;|&nbsp; Permissions: Balanced &nbsp;|&nbsp; Undo checkpoints: 3 saved</span>
          </div>
          <div style="border:1px solid #4f46e5;border-radius:8px;padding:12px 16px;background:#0f162b;width:980px">
            <div style="color:#c4b5fd;font-weight:700;margin-bottom:6px">Slash Commands (Tab complete · Enter run)</div>
            ${[
              ["▸ /setup", "Hardware-fitted Starter Setup wizard (no GPU needed)", true],
              ["  /models", "List local models & zero-copy Ollama / LM Studio imports", false],
              ["  /recommend <task>", "Pick the best local model sized for your hardware & goal", false],
              ["  /agent", "Run sandboxed local agent with approval prompts", false],
              ["  /verify", "Build & Test validation loop (write → test → fix)", false],
              ["  /undo", "Roll back file edits from the last agent turn", false],
              ["  /airgap", "Toggle offline safety lock (ON by default)", false],
              ["  /team", "Run saved hybrid Model Teams (local + agy + BYOK cloud)", false],
            ].map(([c, d, sel]) => `<div style="display:flex;gap:28px;${sel ? "color:#a7f3d0;font-weight:700" : "color:#cbd5e1"}"><span style="width:200px">${c}</span><span style="color:${sel ? "#6ee7b7" : "#94a3b8"}">${d}</span></div>`).join("")}
          </div>
        </div>
        <div class="t-in">
          <span class="t-in-lbl">Offline Agent · Air-Gap ON · Type message, @file, or /command</span>
          <div>&gt; <span style="color:#c4b5fd">/</span><span style="display:inline-block;width:9px;height:18px;background:#a78bfa;vertical-align:middle;margin-left:2px"></span></div>
        </div>
      </div>
      <div class="t-foot">neural --capabilities &nbsp;|&nbsp; neural setup &nbsp;|&nbsp; neural fit &lt;id&gt; &nbsp;|&nbsp; neural acp (VibeGalaxy bridge) &nbsp;|&nbsp; /help &nbsp;|&nbsp; /quit</div>
    </div>`),
  },
  { name: "neuralstudio-l0-dag.png", html: nsLabFrame(0, "Multi-Model Routing Graph", "Router, specialists, emerald custom wire edges & live node telemetry", assets.nsL0) },
  { name: "neuralstudio-l1-macro.png", html: nsLabFrame(1, "Full Model Overview", "Live VRAM/RAM layer grid, energy bars & 60 FPS sparkline", assets.nsL1) },
  { name: "neuralstudio-l2-block.png", html: nsLabFrame(2, "Layer Internals", "Q/K/V/O attention blocks & 8-expert MoE routing grid", assets.nsL2) },
  { name: "neuralstudio-l4-lineage.png", html: nsLabFrame(4, "Model Lineage Tree", "Parent → child compressed models & dashed violet LoRA add-ons", assets.nsL4) },

  // ---- CMakeVis (4) ----
  {
    name: "cmakevis-workspace-graph.png",
    html: cmShell(
      "graph",
      `<div style="display:flex;gap:7px;align-items:center;flex-wrap:nowrap">
        <span class="cm-tab active">Graph</span><span class="cm-tab">Variables &amp; Options</span><span class="cm-tab">Install Preview</span>
        <span class="cm-tab">Packages &amp; External</span><span class="cm-tab">Environment &amp; Toolchain</span><span class="cm-tab">CMake Source</span>
      </div>
      <div style="display:flex;gap:7px;align-items:center">
        <span class="cm-tab active">Pointer</span><span class="cm-tab">Hand Pan</span><span class="cm-tab">Connect Targets</span>
        <span style="padding:5px 10px;border-radius:6px;background:#065f46;color:#a7f3d0;font-size:11.5px;font-weight:700">PRIVATE</span>
        <span class="cm-tab" style="background:#0369a1;color:#fff">+ Executable</span>
        <span class="cm-tab" style="background:#047857;color:#fff">+ Library</span>
        <span class="cm-tab" style="background:#6d28d9;color:#fff">+ Package / Ext</span>
      </div>
      <div class="cm-grid" style="flex:1;border-radius:12px;border:1px solid #1f2e4c;position:relative;overflow:hidden">
        <svg viewBox="0 0 920 560" style="width:100%;height:100%">
          <rect x="64" y="88" width="276" height="360" rx="14" fill="rgba(17,28,50,.6)" stroke="#2e4a7d" stroke-width="1.5"/>
          <text x="82" y="114" fill="#7dd3fc" font-size="14" font-weight="700">SignalStudio</text>
          <path d="M 294 220 C 370 220, 220 355, 110 355" fill="none" stroke="#34d399" stroke-width="3" opacity=".55"/>
          <path d="M 294 220 C 420 220, 420 352, 540 352" fill="none" stroke="#34d399" stroke-width="3.2"/>
          <path d="M 294 220 C 430 220, 430 432, 540 432" fill="none" stroke="#34d399" stroke-width="3.2"/>
          <path d="M 294 358 C 390 358, 390 128, 540 128" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="6 5" opacity=".5"/>
          <path d="M 294 358 C 400 358, 400 245, 540 245" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="6 5" opacity=".5"/>
          <rect x="108" y="138" width="186" height="54" rx="10" fill="#101c33" stroke="#334b70" stroke-width="1.5" opacity=".55"/>
          <text x="128" y="162" fill="#94a3b8" font-size="14" font-weight="700">cli_probe</text><text x="128" y="180" fill="#64748b" font-size="11">EXE</text>
          <rect x="108" y="206" width="186" height="58" rx="10" fill="#10294a" stroke="#facc15" stroke-width="2.6"/>
          <text x="128" y="232" fill="#f8fafc" font-size="15" font-weight="800">studio_gui</text><text x="128" y="250" fill="#7dd3fc" font-size="11">EXECUTABLE · SELECTED</text>
          <rect x="108" y="278" width="186" height="52" rx="10" fill="#0d2224" stroke="#2f665f" stroke-width="1.5" opacity=".55"/>
          <text x="128" y="302" fill="#94a3b8" font-size="14" font-weight="700">core_math</text><text x="128" y="319" fill="#64748b" font-size="11">STATIC</text>
          <rect x="108" y="344" width="186" height="56" rx="10" fill="#0f2c33" stroke="#2dd4bf" stroke-width="2"/>
          <text x="128" y="369" fill="#f8fafc" font-size="14.5" font-weight="700">dsp_engine</text><text x="128" y="387" fill="#5eead4" font-size="11">SHARED · 1 obj lib</text>
          <rect x="540" y="102" width="210" height="50" rx="10" fill="#1a1430" stroke="#4b386b" stroke-width="1.5" stroke-dasharray="6 4" opacity=".55"/>
          <text x="560" y="126" fill="#94a3b8" font-size="13.5" font-weight="700">fmt::fmt</text><text x="560" y="142" fill="#64748b" font-size="10.5">VCPKG IMPORTED</text>
          <rect x="540" y="220" width="210" height="50" rx="10" fill="#231426" stroke="#63355c" stroke-width="1.5" stroke-dasharray="6 4" opacity=".55"/>
          <text x="560" y="244" fill="#94a3b8" font-size="13.5" font-weight="700">spdlog::spdlog</text><text x="560" y="260" fill="#64748b" font-size="10.5">CONAN IMPORTED</text>
          <rect x="540" y="326" width="210" height="54" rx="10" fill="#1d1842" stroke="#facc15" stroke-width="2.2" stroke-dasharray="8 4"/>
          <text x="560" y="350" fill="#f8fafc" font-size="14" font-weight="700">Qt6::Core</text><text x="560" y="368" fill="#c4b5fd" font-size="10.5">IMPORTED · vcpkg</text>
          <rect x="540" y="404" width="210" height="54" rx="10" fill="#1d1842" stroke="#facc15" stroke-width="2.2" stroke-dasharray="8 4"/>
          <text x="560" y="428" fill="#f8fafc" font-size="14" font-weight="700">Qt6::Widgets</text><text x="560" y="446" fill="#c4b5fd" font-size="10.5">IMPORTED · vcpkg</text>
          <rect x="380" y="278" width="44" height="20" rx="6" fill="#065f46" stroke="#34d399"/><text x="390" y="292" fill="#d1fae5" font-size="10" font-weight="700">PRIV</text>
          <rect x="380" y="330" width="44" height="20" rx="6" fill="#065f46" stroke="#34d399"/><text x="390" y="344" fill="#d1fae5" font-size="10" font-weight="700">PRIV</text>
        </svg>
        <div style="position:absolute;bottom:14px;left:16px;display:flex;gap:14px;font-size:11px;color:#94a3b8;background:#090f1d;padding:6px 12px;border-radius:8px;border:1px solid #1e2c48">
          <span><b style="color:#38bdf8">■</b> Executable</span><span><b style="color:#10b981">■</b> Library</span>
          <span><b style="color:#f59e0b">■</b> Object Lib</span><span><b style="color:#8b5cf6">■</b> Imported</span><span><b style="color:#ef4444">■</b> Diagnostic</span>
        </div>
      </div>`,
      `&gt; cmake -S C:/Projects/SignalStudio --preset windows-clang-debug<br/>-- Preset 'windows-clang-debug' resolved: Generator=Ninja, Toolchain=vcpkg + conan_toolchain.cmake<br/>-- Configuring done (1.3s) · Generating done (0.4s) · File-API reply enriched 5 targets<br/><span style="color:#34d399">[4/4] Linking CXX executable bin/studio_gui.exe — Build succeeded.</span>`,
      `<aside class="cm-insp">
        <div style="font-size:11px;font-weight:700;color:#94a3b8;letter-spacing:.05em">TARGET INFORMATION</div>
        <div style="display:flex;align-items:center;gap:8px;margin:8px 0"><strong style="font-size:20px;color:#f8fafc">studio_gui</strong><span style="padding:2px 8px;border-radius:6px;background:#0369a1;color:#e0f2fe;font-size:10.5px;font-weight:700">EXECUTABLE</span></div>
        <div style="font-size:11.5px;color:#94a3b8;line-height:1.5;margin-bottom:10px">File: apps/studio_gui/CMakeLists.txt<br/>Subproject: studio_gui · C++20</div>
        <div style="display:flex;gap:8px;margin-bottom:14px"><span class="cb" style="background:#2563eb;flex:1;text-align:center;font-size:12px">Edit Properties &amp; Files…</span><span class="cm-tab" style="font-size:12px">Reset</span></div>
        <div class="tree-h">▾ Effective &amp; Inherited Config</div>
        <div style="font-size:11.5px;color:#cbd5e1;line-height:1.65">Standard: C++20 (Inherited)<br/>Config: Debug · Ninja<br/>Flags: <span class="mono">/DWIN32 /W3 /GR /EHsc /MDd</span></div>
        <div class="tree-h">▾ Linked Dependencies (3)</div>
        <div style="font-size:11.5px;color:#cbd5e1;line-height:1.65">[PRI] dsp_engine (SHARED)<br/>[PRI] Qt6::Core (vcpkg)<br/>[PRI] Qt6::Widgets (vcpkg)</div>
        <div class="tree-h">▾ Include Directories (2)</div>
        <div style="font-size:11.5px;color:#cbd5e1;line-height:1.65">[PUB] libs/core_math/include<br/>[PRI] apps/studio_gui/include</div>
      </aside>`,
    ),
  },
  {
    name: "cmakevis-graph-focus.png",
    html: cmShell(
      "focus",
      `<div style="display:flex;gap:7px;align-items:center">
        <span class="cm-tab active">Graph · Layered Flow Focus</span>
        <span class="cm-tab">Selected: cli_probe</span>
        <span style="margin-left:auto;padding:5px 10px;border-radius:6px;background:rgba(239,68,68,.18);border:1px solid #ef4444;color:#fca5a5;font-size:11.5px;font-weight:700">1 Build Diagnostic: C2065</span>
      </div>
      <div class="cm-grid" style="flex:1;border-radius:12px;border:1px solid #1f2e4c;overflow:hidden">
        <svg viewBox="0 0 1160 590" style="width:100%;height:100%">
          <path d="M 270 210 C 340 210, 340 210, 410 210" fill="none" stroke="#fb7185" stroke-width="3.6"/>
          <path d="M 600 210 C 660 210, 660 210, 720 210" fill="none" stroke="#fb7185" stroke-width="3.6"/>
          <path d="M 900 210 C 940 210, 940 135, 975 135" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="7 5"/>
          <path d="M 600 225 C 760 225, 760 390, 975 390" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="7 5"/>
          <rect x="74" y="176" width="196" height="68" rx="11" fill="#182236" stroke="#ef4444" stroke-width="3"/>
          <text x="96" y="206" fill="#f8fafc" font-size="16" font-weight="800">cli_probe</text>
          <text x="96" y="226" fill="#fca5a5" font-size="12">EXE · TRANSITIVE FOCUS</text>
          <circle cx="250" cy="196" r="10" fill="#ef4444"/><text x="247" y="201" fill="#fff" font-size="12" font-weight="900">!</text>
          <rect x="74" y="252" width="215" height="32" rx="7" fill="#7f1d1d" stroke="#ef4444"/>
          <text x="86" y="273" fill="#fee2e2" font-size="12" font-weight="700">[C2065] 'fft_plan_t': undeclared</text>
          <rect x="410" y="176" width="190" height="68" rx="11" fill="#0f2c33" stroke="#2dd4bf" stroke-width="2.5"/>
          <text x="432" y="206" fill="#f8fafc" font-size="16" font-weight="800">dsp_engine</text>
          <text x="432" y="226" fill="#5eead4" font-size="12">SHARED · 1 obj lib</text>
          <rect x="720" y="176" width="180" height="68" rx="11" fill="#0d2a22" stroke="#34d399" stroke-width="2.5"/>
          <text x="742" y="206" fill="#f8fafc" font-size="16" font-weight="800">core_math</text>
          <text x="742" y="226" fill="#6ee7b7" font-size="12">STATIC · C++20</text>
          <rect x="975" y="106" width="155" height="58" rx="10" fill="#211842" stroke="#a78bfa" stroke-width="2.2" stroke-dasharray="8 4"/>
          <text x="994" y="132" fill="#f8fafc" font-size="14.5" font-weight="700">fmt::fmt</text>
          <text x="994" y="150" fill="#c4b5fd" font-size="11">VCPKG IMPORTED</text>
          <rect x="975" y="360" width="155" height="58" rx="10" fill="#2b1730" stroke="#e879f9" stroke-width="2.2" stroke-dasharray="8 4"/>
          <text x="994" y="386" fill="#f8fafc" font-size="14" font-weight="700">spdlog</text>
          <text x="994" y="404" fill="#f5d0fe" font-size="11">CONAN IMPORTED</text>
          <rect x="318" y="198" width="44" height="22" rx="6" fill="#7f1d1d" stroke="#fb7185"/><text x="328" y="213" fill="#ffe4e6" font-size="10.5" font-weight="700">PRIV</text>
          <rect x="638" y="198" width="40" height="22" rx="6" fill="#065f46" stroke="#34d399"/><text x="647" y="213" fill="#d1fae5" font-size="10.5" font-weight="700">PUB</text>
          <rect x="914" y="132" width="40" height="22" rx="6" fill="#0369a1" stroke="#38bdf8"/><text x="923" y="147" fill="#e0f2fe" font-size="10.5" font-weight="700">PUB</text>
        </svg>
      </div>`,
      `&gt; cmake --build build/windows-clang-debug --target cli_probe<br/><span style="color:#fca5a5">apps/cli_probe/src/main.cpp(42): error C2065: 'fft_plan_t': undeclared identifier</span><br/>-- Click the red badge on cli_probe to open source line &amp; inspect transitive include paths.`,
    ),
  },
  {
    name: "cmakevis-presets-designer.png",
    html: cmShell(
      "presets",
      `<div style="display:flex;gap:7px;align-items:center">
        <span class="cm-tab">Graph</span><span class="cm-tab active">Presets &amp; Inheritance Designer</span><span class="cm-tab">Packages &amp; External</span>
      </div>
      <div style="flex:1;display:grid;grid-template-columns:340px 1fr;gap:12px;min-height:0">
        <div style="background:#0d1527;border:1px solid #223352;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:9px">
          <div style="font-size:13.5px;font-weight:700;color:#f8fafc">Preset Inheritance Hierarchy</div>
          <div style="padding:10px 12px;border-radius:9px;background:#121e35;border:1px solid #2a3e63">
            <strong style="font-size:12.5px;color:#cbd5e1">base-ninja</strong> <span style="font-size:10.5px;color:#94a3b8">(hidden)</span>
            <div style="font-size:11px;color:#64748b">Generator: Ninja · Export compile_commands</div>
          </div>
          <div style="margin-left:18px;padding:10px 12px;border-radius:9px;background:#172546;border:1.5px solid #8b5cf6">
            <strong style="font-size:13px;color:#f8fafc">windows-clang-debug</strong>
            <div style="font-size:11px;color:#c4b5fd">inherits: base-ninja, vcpkg-base, conan-base</div>
          </div>
          <div style="margin-left:18px;padding:10px 12px;border-radius:9px;background:#121e35;border:1px solid #2a3e63">
            <strong style="font-size:12.5px;color:#cbd5e1">windows-msvc-release</strong>
            <div style="font-size:11px;color:#64748b">inherits: base-ninja, vcpkg-base</div>
          </div>
          <div style="margin-left:18px;padding:10px 12px;border-radius:9px;background:#121e35;border:1px solid #2a3e63">
            <strong style="font-size:12.5px;color:#cbd5e1">linux-gcc-asan</strong>
            <div style="font-size:11px;color:#64748b">inherits: base-ninja, conan-base</div>
          </div>
        </div>
        <div style="background:#0d1527;border:1px solid #223352;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:16px;color:#f8fafc">Resolved Configuration &amp; Provenance — windows-clang-debug</strong>
            <span class="cm-tab active">Write CMakePresets.json</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div style="padding:11px;border-radius:9px;background:#0a1222;border:1px solid #1f3352">
              <div style="font-size:11px;color:#6ee7b7;font-weight:700">✓ Chained vcpkg Toolchain</div>
              <div class="mono" style="font-size:11.5px;color:#cbd5e1;margin-top:4px">VCPKG_ROOT/scripts/buildsystems/vcpkg.cmake</div>
            </div>
            <div style="padding:11px;border-radius:9px;background:#0a1222;border:1px solid #3c2663">
              <div style="font-size:11px;color:#c4b5fd;font-weight:700">✓ Chained Conan Toolchain</div>
              <div class="mono" style="font-size:11.5px;color:#cbd5e1;margin-top:4px">build/conan/conan_toolchain.cmake</div>
            </div>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:12px">
            <tr style="border-bottom:1px solid #243554;color:#7dd3fc;text-align:left"><th style="padding:7px">Cache Variable</th><th style="padding:7px">Resolved Value</th><th style="padding:7px">Inherited From</th></tr>
            <tr style="border-bottom:1px solid #1a2740"><td class="mono" style="padding:8px">CMAKE_BUILD_TYPE</td><td class="mono" style="padding:8px;color:#6ee7b7">Debug</td><td style="padding:8px;color:#c4b5fd">windows-clang-debug</td></tr>
            <tr style="border-bottom:1px solid #1a2740"><td class="mono" style="padding:8px">CMAKE_CXX_STANDARD</td><td class="mono" style="padding:8px;color:#6ee7b7">20</td><td style="padding:8px;color:#94a3b8">base-ninja</td></tr>
            <tr style="border-bottom:1px solid #1a2740"><td class="mono" style="padding:8px">CMAKE_EXPORT_COMPILE_COMMANDS</td><td class="mono" style="padding:8px;color:#6ee7b7">ON</td><td style="padding:8px;color:#94a3b8">base-ninja</td></tr>
            <tr><td class="mono" style="padding:8px">SIGNALSTUDIO_ENABLE_SIMD</td><td class="mono" style="padding:8px;color:#6ee7b7">ON</td><td style="padding:8px;color:#c4b5fd">windows-clang-debug</td></tr>
          </table>
        </div>
      </div>`,
      `&gt; Validating CMakePresets.json schema v8 — 0 errors, 0 cyclic inherits<br/><span style="color:#34d399">Chained toolchain wrapper generated: vcpkg + Conan active simultaneously.</span>`,
    ),
  },
  {
    name: "cmakevis-install-flags.png",
    html: cmShell(
      "install",
      `<div style="display:flex;gap:7px;align-items:center">
        <span class="cm-tab">Graph</span><span class="cm-tab active">Install Preview &amp; Flags</span><span class="cm-tab">CMake Source</span>
      </div>
      <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12px;min-height:0">
        <div style="background:#0d1527;border:1px solid #223352;border-radius:12px;padding:15px;display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:14.5px;color:#f8fafc">Pre-Flight Install Tree</strong>
            <span style="display:flex;gap:8px;align-items:center"><span style="padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;background:rgba(245,158,11,.18);color:#fcd34d;border:1px solid rgba(245,158,11,.45)">PLANNED</span><span style="font-size:11px;color:#6ee7b7;font-weight:700">install/windows-clang-debug</span></span>
          </div>
          <div class="mono" style="font-size:12.5px;line-height:1.95;color:#cbd5e1;background:#080e1a;border:1px solid #1e2d48;border-radius:9px;padding:12px 14px;flex:1">
            <div>▾ <span style="color:#7dd3fc">bin/</span></div>
            <div>&nbsp;&nbsp;├─ <span style="color:#6ee7b7">studio_gui.exe</span> <span style="color:#64748b">(4.8 MB · runtime)</span></div>
            <div>&nbsp;&nbsp;├─ <span style="color:#6ee7b7">cli_probe.exe</span> <span style="color:#64748b">(1.2 MB · runtime)</span></div>
            <div>&nbsp;&nbsp;└─ <span style="color:#38bdf8">dsp_engine.dll</span> <span style="color:#64748b">(2.1 MB · shared)</span></div>
            <div>▾ <span style="color:#7dd3fc">lib/</span></div>
            <div>&nbsp;&nbsp;├─ dsp_engine.lib <span style="color:#64748b">(import lib)</span></div>
            <div>&nbsp;&nbsp;└─ cmake/SignalStudio/SignalStudioConfig.cmake</div>
            <div>▾ <span style="color:#7dd3fc">include/core_math/</span></div>
            <div>&nbsp;&nbsp;└─ fft.hpp, matrix.hpp</div>
          </div>
        </div>
        <div style="background:#0d1527;border:1px solid #223352;border-radius:12px;padding:15px;display:flex;flex-direction:column;gap:12px">
          <strong style="font-size:14.5px;color:#f8fafc">Token-Level Compiler &amp; Linker Flags</strong>
          <div>
            <div style="font-size:11.5px;color:#94a3b8;margin-bottom:6px">Compiler Flags (dsp_engine)</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px">
              ${["/W4", "/WX", "/EHsc", "/permissive-", "/mavx2", "/Zi", "/Od"].map((f) => `<span class="mono" style="padding:5px 10px;border-radius:999px;background:#172a4a;border:1px solid #38bdf8;color:#bae6fd;font-size:12px">${f} ×</span>`).join("")}
              <span style="padding:5px 10px;border-radius:999px;background:#0f1d33;border:1px dashed #475569;color:#94a3b8;font-size:12px">+ Add Flag</span>
            </div>
          </div>
          <div>
            <div style="font-size:11.5px;color:#94a3b8;margin-bottom:6px">Linker Flags</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px">
              ${["/DEBUG:FULL", "/INCREMENTAL:NO", "/SUBSYSTEM:CONSOLE"].map((f) => `<span class="mono" style="padding:5px 10px;border-radius:999px;background:#231842;border:1px solid #8b5cf6;color:#ddd6fe;font-size:12px">${f} ×</span>`).join("")}
            </div>
          </div>
          <div>
            <div style="font-size:11.5px;color:#94a3b8;margin-bottom:6px">Preprocessor Definitions</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px">
              ${["WIN32_LEAN_AND_MEAN", "NOMINMAX", "SIGNALSTUDIO_USE_AVX2=1"].map((f) => `<span class="mono" style="padding:5px 10px;border-radius:999px;background:#0d2c24;border:1px solid #10b981;color:#a7f3d0;font-size:12px">-D${f}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>`,
      `&gt; Install preview dry-run complete — 8 artifacts verified, 0 path collisions.<br/><span style="color:#34d399">Compiler flags serialized cleanly into apps/CMakeLists.txt (comments preserved).</span>`,
    ),
  },

  // ---- LedgerStudio (5) ----
  {
    name: "ledgerstudio-dashboard.png",
    html: lsShell(
      "dashboard",
      "Dashboard",
      `<div style="background:#0a1c2d;color:#fff;border-radius:16px;padding:22px 26px;display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-size:11.5px;font-weight:700;color:#2dd4bf;letter-spacing:.06em;margin-bottom:4px">100% OFFLINE STUDIO</div>
          <div style="font-size:24px;font-weight:800">Northstar Craft &amp; Field LLC</div>
          <div style="font-size:12.5px;color:#cbd5e1;margin:4px 0 14px">Private SQLite vault on this device · Zero cloud account required</div>
          <div style="display:flex;gap:10px"><span class="ls-btn-em">+ New Invoice</span><span class="ls-btn-dk">+ New Quote</span></div>
        </div>
        <span class="ls-chip" style="background:rgba(16,185,129,.22);color:#6ee7b7;border:1px solid #10b981;font-size:12px;padding:6px 14px">STARTER TIER</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
        ${[
          ["COLLECTED MTD", "$1,840.00", "#059669", "Cash received this month"],
          ["NET PROFIT YTD", "$6,420.58", "#0f172a", "Est. tax reserve: $1,605.15"],
          ["OPEN RECEIVABLES", "$2,215.16", "#d97706", "1 invoice past due"],
          ["UNBILLED TIME", "$580.00", "#0284c7", "5.5 unbilled hrs logged"],
        ].map(([k, v, c, s]) => `
          <div class="ls-card">
            <div style="font-size:11.5px;font-weight:700;color:#64748b">${k}</div>
            <div style="font-size:26px;font-weight:800;color:${c};margin:6px 0">${v}</div>
            <div style="font-size:12.5px;color:${s.includes("past") ? "#dc2626" : "#64748b"}">${s}</div>
          </div>
        `).join("")}
      </div>
      <div style="flex:1;display:grid;grid-template-columns:1.55fr 1fr;gap:14px;min-height:0">
        <div class="ls-card" style="display:flex;flex-direction:column">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px"><strong style="font-size:15.5px">6-Month Cashflow &amp; Net Profit</strong><span style="font-size:11.5px;color:#64748b">● Revenue &nbsp;<b style="color:#f59e0b">●</b> Costs &nbsp;<b style="color:#065f46">●</b> Profit</span></div>
          <svg viewBox="0 0 640 210" style="width:100%;flex:1">
            ${[40, 85, 130, 175].map((y) => `<line x1="40" y1="${y}" x2="620" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`).join("")}
            <text x="8" y="45" font-size="11" fill="#64748b">$3.3k</text><text x="8" y="90" font-size="11" fill="#64748b">$2.2k</text><text x="8" y="135" font-size="11" fill="#64748b">$1.1k</text><text x="20" y="180" font-size="11" fill="#64748b">$0</text>
            ${[["Jul",115,38],["Aug",150,24],["Sep",132,34],["Oct",80,22],["Nov",112,26],["Dec",138,28]].map(([m,r,c],i)=>{
              const x=82+i*90;
              return `<rect x="${x}" y="${175-r}" width="22" height="${r}" rx="4" fill="#059669"/><rect x="${x+25}" y="${175-c}" width="16" height="${c}" rx="4" fill="#f59e0b"/><text x="${x+6}" y="196" font-size="11" fill="#475569">${m}</text>`;
            }).join("")}
            <polyline points="93,98 183,49 273,77 363,117 453,89 543,65" fill="none" stroke="#065f46" stroke-width="2.6"/>
            ${[[93,98],[183,49],[273,77],[363,117],[453,89],[543,65]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#065f46"/>`).join("")}
          </svg>
        </div>
        <div class="ls-card" style="display:flex;flex-direction:column;align-items:center;justify-content:space-between">
          <strong style="font-size:15.5px;align-self:flex-start">Receivables Health</strong>
          <svg viewBox="0 0 220 200" style="width:210px;height:185px">
            <circle cx="110" cy="100" r="68" fill="none" stroke="#e2e8f0" stroke-width="22"/>
            <circle cx="110" cy="100" r="68" fill="none" stroke="#059669" stroke-width="22" stroke-dasharray="310 427" transform="rotate(-90 110 100)"/>
            <circle cx="110" cy="100" r="68" fill="none" stroke="#0284c7" stroke-width="22" stroke-dasharray="72 427" stroke-dashoffset="-310" transform="rotate(-90 110 100)"/>
            <circle cx="110" cy="100" r="68" fill="none" stroke="#ef4444" stroke-width="22" stroke-dasharray="45 427" stroke-dashoffset="-382" transform="rotate(-90 110 100)"/>
            <text x="110" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">$9.4k</text>
            <text x="110" y="114" text-anchor="middle" font-size="10" fill="#64748b">INVOICE VOL</text>
          </svg>
          <div style="display:flex;gap:18px;font-size:12px;font-weight:700"><span style="color:#059669">● Paid</span><span style="color:#0284c7">● Open</span><span style="color:#ef4444">● Overdue</span></div>
        </div>
      </div>
      <div class="ls-card" style="padding:14px 20px;display:flex;justify-content:space-between;align-items:center">
        <div><strong>EST-1001</strong> <span class="ls-chip" style="background:#e0f2fe;color:#0369a1;margin-left:6px">SENT</span><div style="font-size:12.5px;color:#64748b;margin-top:2px">Elena Vance · Vance Architecture Group</div></div>
        <div style="text-align:right"><strong style="font-size:15px">$3,270.23</strong><div style="font-size:12px;color:#64748b">Quote</div></div>
      </div>`,
    ),
  },
  {
    name: "ledgerstudio-invoices.png",
    html: lsShell(
      "invoices",
      "Quotes & Invoices",
      `<div style="display:flex;justify-content:space-between;align-items:center">
        <div><strong style="font-size:20px">Quotes &amp; Invoices</strong><div style="font-size:13px;color:#64748b">Local SQLite history · Instant PDF export &amp; offline sharing</div></div>
        <div style="display:flex;gap:10px"><span class="ls-btn-line" style="background:#ccfbf1;color:#065f46;border-color:#5eead4">+ Quote</span><span class="ls-btn-em" style="background:#047857;color:#fff">+ Invoice</span></div>
      </div>
      <div style="background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:12px 16px;color:#64748b;font-size:13.5px">Search by number, client, or project…</div>
      <div style="display:flex;gap:8px">
        ${[["All",true],["Invoices",false],["Quotes",false],["Overdue",false],["Paid",false]].map(([l,on])=>`<span style="padding:7px 16px;border-radius:999px;font-size:12.5px;font-weight:700;${on?"background:#047857;color:#fff":"background:#fff;border:1px solid #cbd5e1;color:#334155"}">${l}</span>`).join("")}
      </div>
      <div style="display:flex;flex-direction:column;gap:11px;flex:1">
        ${[
          ["EST-1001","QUOTE","SENT","#e0f2fe","#0369a1","Elena Vance · Vance Architecture Group","Phase 2 Gallery Architectural Controls","$3,270.23","Valid Jan 15, 2027"],
          ["INV-1004","INVOICE","OVERDUE","#fee2e2","#b91c1c","Marcus Holloway · Holloway Hospitality","Emergency Rooftop HVAC Disconnect","$1,041.91","Due Nov 10, 2026"],
          ["INV-1003","INVOICE","PARTIALLY PAID","#fef3c7","#b45309","Priya Nair · Summit Dental Studio","Operatory Backup Power Conditioning","$2,273.25","Balance: $1,173.25"],
          ["INV-1002","INVOICE","PAID","#d1fae5","#047857","Marcus Holloway · Holloway Hospitality","Boutique Courtyard EV & Panel Service","$2,749.55","Paid in full"],
          ["INV-1001","INVOICE","PAID","#d1fae5","#047857","Elena Vance · Vance Architecture Group","Studio Track Lighting Retrofit","$2,868.63","Paid in full"],
        ].map(([id,k,st,bg,fg,cl,p,amt,sub])=>`
          <div class="ls-card" style="display:flex;justify-content:space-between;align-items:center;padding:16px 22px">
            <div>
              <div style="display:flex;align-items:center;gap:8px"><strong style="font-size:15.5px">${id}</strong><span class="ls-chip" style="background:#f1f5f9;color:#334155">${k}</span><span class="ls-chip" style="background:${bg};color:${fg}">${st}</span></div>
              <div style="font-size:13px;font-weight:600;color:#1e293b;margin-top:4px">${cl}</div>
              <div style="font-size:12.5px;color:#64748b">${p}</div>
            </div>
            <div style="text-align:right"><strong style="font-size:16.5px">${amt}</strong><div style="font-size:12.5px;color:#64748b;margin-top:3px">${sub}</div></div>
          </div>
        `).join("")}
      </div>`,
    ),
  },
  {
    name: "ledgerstudio-fieldops.png",
    html: lsShell(
      "fieldops",
      "Field Ops & Time Tracking",
      `<div style="display:grid;grid-template-columns:1fr 1.2fr;gap:18px;flex:1;min-height:0">
        <div class="ls-card" style="display:flex;flex-direction:column;gap:16px">
          <div style="font-size:12px;font-weight:700;color:#059669;letter-spacing:.05em">LIVE JOB STOPWATCH</div>
          <div class="mono" style="font-size:52px;font-weight:800;color:#0b1929;text-align:center;padding:24px;background:#f1f5f9;border-radius:14px;border:1px solid #dbe4ed">01:42:18</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px">
            <div style="padding:11px;border-radius:10px;border:1px solid #cbd5e1">Client: <strong>Summit Dental</strong></div>
            <div style="padding:11px;border-radius:10px;border:1px solid #cbd5e1">Rate: <strong>$110.00 / hr</strong></div>
          </div>
          <div style="display:flex;gap:10px">
            <span class="ls-btn-em" style="flex:1;text-align:center;padding:12px">Pause Timer</span>
            <span class="ls-btn-dk" style="flex:1;text-align:center;padding:12px">Save &amp; Stop</span>
          </div>
          <div style="border-top:1px solid #e2e8f0;padding-top:14px;margin-top:auto">
            <strong style="font-size:14px">Quick Manual Entry</strong>
            <div style="font-size:12.5px;color:#64748b;margin-top:4px">Log mileage, materials, or completed hours offline and roll directly into an invoice with one click.</div>
          </div>
        </div>
        <div class="ls-card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:16px">Unbilled Time Logs ($580.00 ready)</strong>
            <span class="ls-btn-em">Convert All to Invoice</span>
          </div>
          ${[
            ["Dec 24 · Panel Inspection", "Summit Dental Studio", "2.5 hrs", "$275.00"],
            ["Dec 22 · Track Lighting Layout", "Vance Architecture Group", "1.5 hrs", "$165.00"],
            ["Dec 20 · Emergency Callout Check", "Holloway Hospitality", "1.5 hrs", "$140.00"],
          ].map(([t,c,h,a])=>`
            <div style="padding:15px 18px;border-radius:12px;border:1px solid #dbe4ed;background:#f8fafc;display:flex;justify-content:space-between;align-items:center">
              <div><strong style="font-size:14px">${t}</strong><div style="font-size:12.5px;color:#64748b;margin-top:3px">${c} · ${h}</div></div>
              <strong style="font-size:16px;color:#047857">${a}</strong>
            </div>
          `).join("")}
        </div>
      </div>`,
    ),
  },
  {
    name: "ledgerstudio-clients.png",
    html: lsShell(
      "clients",
      "Clients & Service Catalog",
      `<div style="display:grid;grid-template-columns:380px 1fr;gap:18px;flex:1;min-height:0">
        <div class="ls-card" style="display:flex;flex-direction:column;gap:12px">
          <strong style="font-size:16px">Add / Edit Client</strong>
          ${[["Company / Client","Vance Architecture Group"],["Primary Contact","Elena Vance"],["Email","elena@vancearch.example"],["Billing Terms","Net 30 · Tax Exempt"]].map(([l,v])=>`
            <div><div style="font-size:11.5px;font-weight:700;color:#64748b;margin-bottom:4px">${l}</div><div style="padding:10px 12px;border-radius:9px;border:1px solid #cbd5e1;font-size:13px">${v}</div></div>
          `).join("")}
          <span class="ls-btn-em" style="text-align:center;margin-top:6px;padding:11px">Save Client Locally</span>
        </div>
        <div class="ls-card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:16px">Saved Client Roster (3 Active)</strong><span class="ls-btn-line">Manage Service Items</span></div>
          ${[
            ["Vance Architecture Group","Elena Vance · Portland, OR","$6,138.86","2 Paid · 1 Open Quote"],
            ["Holloway Hospitality","Marcus Holloway · Austin, TX","$3,791.46","1 Paid · 1 Overdue"],
            ["Summit Dental Studio","Priya Nair · Denver, CO","$2,273.25","Partial Payment Active"],
          ].map(([co,ct,tot,st])=>`
            <div style="padding:16px 18px;border-radius:12px;border:1px solid #dbe4ed;display:flex;justify-content:space-between;align-items:center">
              <div><strong style="font-size:15px">${co}</strong><div style="font-size:12.5px;color:#64748b;margin-top:3px">${ct}</div></div>
              <div style="text-align:right"><strong style="font-size:16px;color:#0f172a">${tot}</strong><div style="font-size:12px;color:#059669;font-weight:600">${st}</div></div>
            </div>
          `).join("")}
        </div>
      </div>`,
    ),
  },
  {
    name: "ledgerstudio-vault.png",
    html: lsShell(
      "vault",
      "Vault & Tax Readiness",
      `<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;min-height:0">
        <div class="ls-card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:16px">2026 Schedule C Tax Summary</strong>
            <span class="ls-chip" style="background:#e0f2fe;color:#0369a1">Period: 2026 YTD ▾</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div style="padding:14px;border-radius:11px;background:#f1f5f9"><div style="font-size:11.5px;color:#64748b;font-weight:700">GROSS REVENUE</div><div style="font-size:24px;font-weight:800;margin-top:4px">$9,405.22</div></div>
            <div style="padding:14px;border-radius:11px;background:#ecfdf5"><div style="font-size:11.5px;color:#065f46;font-weight:700">EST. TAX RESERVE</div><div style="font-size:24px;font-weight:800;color:#047857;margin-top:4px">$1,605.15</div></div>
          </div>
          ${[
            ["Supplies & Hardware","$1,420.14","14 receipts attached"],
            ["Vehicle & Mileage","$864.50","1,290 business miles"],
            ["Software & Local Tools","$412.00","6 receipts attached"],
            ["Contract Labor","$288.00","2 logs recorded"],
          ].map(([cat,amt,note])=>`
            <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #e2e8f0;font-size:13.5px">
              <div><strong>${cat}</strong><div style="font-size:11.5px;color:#64748b">${note}</div></div><strong>${amt}</strong>
            </div>
          `).join("")}
        </div>
        <div class="ls-card" style="display:flex;flex-direction:column;gap:14px">
          <strong style="font-size:16px">Encrypted Backup &amp; Export Vault</strong>
          <div style="padding:14px;border-radius:12px;background:#0a1c2d;color:#e2e8f0;font-size:13px;line-height:1.55">
            All invoices, receipts, time logs, and tax categories stay strictly inside your local SQLite vault. Zero cloud sync required.
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <span class="ls-btn-em" style="text-align:center;padding:12px">Export Encrypted Backup (.lsvault)</span>
            <span class="ls-btn-line" style="text-align:center;padding:11px">Export P&amp;L Tax PDF (2026 YTD)</span>
            <span class="ls-btn-line" style="text-align:center;padding:11px">Export Accountant CSV Packet (2026)</span>
            <span class="ls-btn-line" style="text-align:center;padding:11px">Verify Vault Integrity</span>
          </div>
          <div style="font-size:12px;color:#64748b;margin-top:auto">Last local backup: Dec 25, 2026 · 14.2 MB encrypted archive verified OK.</div>
        </div>
      </div>`,
    ),
  },

  // ---- PkgMan (4 — ZERO watermark) ----
  {
    name: "pkgman-search.png",
    html: pmShell(
      "vcpkg",
      "search",
      `<div><strong style="font-size:24px">Search &amp; Install Packages</strong><div style="font-size:13px;color:#9aa5c4;margin-top:2px">Searching C/C++ vcpkg registry for 'Host vcpkg (VCPKG_ROOT)'</div></div>
      <div style="padding:11px 16px;border-radius:10px;background:#064e3b;border:1px solid #10b981;color:#a7f3d0;font-size:13px;display:flex;justify-content:space-between;align-items:center">
        <span>Found 5 result(s) for 'ffmpeg'.</span><span class="pm-btn pm-btn-s" style="padding:3px 10px">OK</span>
      </div>
      <div style="display:flex;gap:10px">
        <div style="flex:1;padding:11px 14px;border-radius:10px;background:#090c1a;border:1px solid #353d6e;font-size:14px">ffmpeg</div>
        <div style="width:280px;padding:11px 14px;border-radius:10px;background:#090c1a;border:1px solid #2b325c;font-size:14px;color:#64748b">Target version (optional)</div>
        <span class="pm-btn pm-btn-p" style="padding:11px 22px">Search</span>
        <span class="pm-btn pm-btn-s" style="padding:11px 18px">Clear</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:11px;flex:1">
        ${[
          ["audioengine","v1.3","","AudioEngine created using C++ and FFmpeg for media pipelines","Quick Install"],
          ["avcpp","v3.0.1","","Modern C++ wrapper simplifying FFmpeg demuxing and encoding","Quick Install"],
          ["dav1d","v1.5.4","","Fast open-source AV1 software decoder by VideoLAN","Quick Install"],
          ["ffmpeg","v9.0.2#2","Installed · x64-windows","Decode, encode, transcode, mux, stream, and filter multimedia","Install Default"],
          ["ffnvcodec","v13.1.15.0","","FFmpeg version of NVIDIA Codec SDK headers","Quick Install"],
        ].map(([n,v,st,d,cta])=>`
          <div class="pm-card" style="display:flex;justify-content:space-between;align-items:center;gap:16px">
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:8px"><strong style="font-size:15.5px">${n}</strong><span class="pm-chip" style="background:#242a4d;color:#cbd5e1">${v}</span>${st?`<span class="pm-chip" style="background:rgba(16,185,129,.2);color:#6ee7b7">${st}</span>`:""}</div>
              <div style="font-size:13px;color:#9aa5c4;margin-top:4px">${d}</div>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0">
              <span class="pm-btn pm-btn-s">+ Export</span>
              <span class="pm-btn pm-btn-s">Configure Variant…</span>
              <span class="pm-btn pm-btn-p">${cta}</span>
            </div>
          </div>
        `).join("")}
      </div>`,
    ),
  },
  {
    name: "pkgman-export.png",
    html: pmShell(
      "vcpkg",
      "installed",
      `<div style="opacity:.35"><strong style="font-size:24px">Installed &amp; Updates</strong></div>`,
      `<div style="position:absolute;inset:0;background:rgba(5,7,16,.72);display:flex;align-items:center;justify-content:center">
        <div style="width:820px;background:#151933;border:1.5px solid #6366f1;border-radius:16px;padding:24px 28px;box-shadow:0 24px 70px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong style="font-size:20px">Export Cross-Manager Manifest</strong><div style="font-size:12.5px;color:#9aa5c4;margin-top:2px">Preview CMake toolchain, vcpkg.json, Conan &amp; pip lockfiles before writing</div></div>
            <span class="pm-btn pm-btn-s">✕</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#9aa5c4">
            <span>Toolchain filter: <strong style="color:#e2e8f0">All (x64-windows) ▾</strong></span>
            <span style="padding:3px 10px;border-radius:999px;background:#1e294b;border:1px solid #6366f1;color:#c7d2fe">✓ Selected only</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
            <div class="pm-card sel" style="padding:11px"><strong>✓ vcpkg.json</strong><div style="font-size:11.5px;color:#9aa5c4">+ vcpkg-configuration.json</div></div>
            <div class="pm-card sel" style="padding:11px"><strong>✓ CMakePresets.json</strong><div style="font-size:11.5px;color:#9aa5c4">Configure &amp; toolchain</div></div>
            <div class="pm-card sel" style="padding:11px"><strong>✓ conanfile.txt</strong><div style="font-size:11.5px;color:#9aa5c4">spdlog/1.15.0</div></div>
          </div>
          <div class="mono" style="background:#0a0d1c;border:1px solid #2b325c;border-radius:10px;padding:14px;font-size:12.5px;color:#c7d2fe;line-height:1.6">
            { "name": "signal-studio", "dependencies": [<br/>
            &nbsp;&nbsp;{ "name": "ffmpeg", "features": ["avcodec", "avformat"] },<br/>
            &nbsp;&nbsp;"fmt", "qtbase"<br/>
            ] }
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <span class="pm-btn pm-btn-s">Cancel</span>
            <span class="pm-btn pm-btn-p">Write Selected Files…</span>
          </div>
        </div>
      </div>`,
    ),
  },
  {
    name: "pkgman-pip.png",
    html: pmShell(
      "pip",
      "installed",
      `<div style="display:flex;justify-content:space-between;align-items:center">
        <div><strong style="font-size:24px">Installed Packages — Python pip</strong><div style="font-size:13px;color:#9aa5c4;margin-top:2px">User-scoped environment · 3 updates available</div></div>
        <span class="pm-btn pm-btn-p">Update All (3)</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:11px;flex:1">
        ${[
          ["numpy","2.2.1","2.2.4","Fundamental package for array computing in Python"],
          ["PySide6","6.11.0","6.12.1","Official Python bindings for Qt6 GUI applications"],
          ["pytest","8.3.4","8.3.5","Simple powerful testing with Python"],
          ["pyyaml","6.0.2","","YAML parser and emitter for Python (up to date)"],
          ["rich","13.9.4","","Rich text and beautiful formatting in the terminal (up to date)"],
        ].map(([n,v,nv,d])=>`
          <div class="pm-card" style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="display:flex;align-items:center;gap:8px">
                <strong style="font-size:15.5px">${n}</strong>
                <span class="pm-chip" style="background:#242a4d;color:#cbd5e1">${v}</span>
                ${nv?`<span class="pm-chip" style="background:rgba(245,158,11,.2);color:#fcd34d">→ ${nv}</span>`:`<span class="pm-chip" style="background:rgba(16,185,129,.18);color:#6ee7b7">Up to date</span>`}
              </div>
              <div style="font-size:13px;color:#9aa5c4;margin-top:4px">${d}</div>
            </div>
            <div style="display:flex;gap:8px">
              <span class="pm-btn pm-btn-s">Pin</span>
              ${nv?`<span class="pm-btn pm-btn-p">Update</span>`:`<span class="pm-btn pm-btn-s">Inspect</span>`}
            </div>
          </div>
        `).join("")}
      </div>`,
    ),
  },
  {
    name: "pkgman-add-manager.png",
    html: pmShell(
      "vcpkg",
      "installed",
      `<div style="opacity:.35"><strong style="font-size:24px">Installed &amp; Updates</strong></div>`,
      `<div style="position:absolute;inset:0;background:rgba(5,7,16,.72);display:flex;align-items:center;justify-content:center">
        <div style="width:820px;background:#151933;border:1.5px solid #8b5cf6;border-radius:16px;padding:24px 28px;box-shadow:0 24px 70px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong style="font-size:20px">Add Package Manager</strong><div style="font-size:12.5px;color:#9aa5c4;margin-top:2px">Connect an existing host tool or bootstrap an isolated app-managed toolchain</div></div>
            <span class="pm-btn pm-btn-s">✕</span>
          </div>
          <div style="font-size:11.5px;color:#9aa5c4;font-weight:700;letter-spacing:.04em">SUPPORTED PROVIDERS (7)</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
            ${[["vcpkg","Connected",true],["Conan","Connected",false],["pip","Connected",false],["NuGet","Detected",false],["winget","Detected",false],["apt","Linux only",false],["yum/dnf","Linux only",false]].map(([m,s,on])=>`
              <div class="pm-card ${on?"sel":""}" style="padding:11px;text-align:center">
                <strong style="font-size:14px">${m}</strong>
                <div style="font-size:11px;color:${s==="Detected"||s==="Connected"?"#6ee7b7":"#9aa5c4"};margin-top:3px">${s}</div>
              </div>
            `).join("")}
          </div>
          <div style="font-size:11.5px;color:#9aa5c4;font-weight:700;letter-spacing:.04em">ONBOARDING MODE</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-size:12px">
            <div class="pm-card sel" style="padding:10px 12px"><strong>✓ Existing Global</strong><div style="font-size:11px;color:#9aa5c4;margin-top:2px">Reuse installed host tool</div></div>
            <div class="pm-card" style="padding:10px 12px"><strong>○ Custom Path</strong><div style="font-size:11px;color:#9aa5c4;margin-top:2px">Point to a custom root</div></div>
            <div class="pm-card" style="padding:10px 12px"><strong>○ App-Managed Dir</strong><div style="font-size:11px;color:#9aa5c4;margin-top:2px">Isolated local install</div></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px">
            <span class="pm-btn pm-btn-s">Cancel</span>
            <span class="pm-btn pm-btn-p">Connect Selected Manager</span>
          </div>
        </div>
      </div>`,
    ),
  },
];

function renderOne(page) {
  return new Promise((resolve, reject) => {
    const htmlPath = path.join(htmlDir, page.name.replace(/\.png$/i, ".html"));
    const pngPath = path.join(outDir, page.name);
    fs.writeFileSync(htmlPath, page.html, "utf8");
    const fileUrl = pathToFileURL(htmlPath).href;
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      `--screenshot=${pngPath}`,
      "--window-size=1600,1000",
      "--force-device-scale-factor=1",
      "--hide-scrollbars",
      "--virtual-time-budget=2000",
      fileUrl,
    ];
    execFile(edgeBin, args, { timeout: 30000 }, (err) => {
      if (err) return reject(new Error(`${page.name}: ${err.message}`));
      if (!fs.existsSync(pngPath)) return reject(new Error(`${page.name}: PNG not written`));
      const size = fs.statSync(pngPath).size;
      if (size < 20000) return reject(new Error(`${page.name}: suspiciously small (${size} bytes)`));
      resolve({ name: page.name, size });
    });
  });
}

async function main() {
  const onlyIdx = process.argv.indexOf("--only");
  const onlySet = onlyIdx >= 0 && process.argv[onlyIdx + 1]
    ? new Set(process.argv[onlyIdx + 1].split(",").map((s) => s.trim()))
    : null;
  const targetPages = onlySet ? pages.filter((p) => onlySet.has(p.name)) : pages;
  if (targetPages.length === 0) {
    throw new Error(`No matching page(s) for --only`);
  }
  console.log(`Rendering ${targetPages.length} screenshot(s) via headless Edge -> ${outDir}`);
  const batchSize = 4;
  const results = [];
  for (let i = 0; i < targetPages.length; i += batchSize) {
    const chunk = targetPages.slice(i, i + batchSize);
    const done = await Promise.all(chunk.map(renderOne));
    for (const r of done) {
      console.log(`  OK ${r.name} (${(r.size / 1024).toFixed(1)} KB)`);
      results.push(r);
    }
  }
  console.log(`Done: ${results.length}/${targetPages.length} watermark-free PNGs rendered.`);
}

main().catch((err) => {
  console.error("RENDER FAILED:", err.message);
  process.exit(1);
});
