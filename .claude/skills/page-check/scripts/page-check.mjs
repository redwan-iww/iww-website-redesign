// Page check: render a page and compare it with its approved mock PNGs.
//
// Usage (from the project root, dev server running):
//   node .claude/skills/page-check/scripts/page-check.mjs \
//     --url http://localhost:3000/ \
//     --desktop "docs/v2/pages/01-homepage/Homepage — desktop.png" \
//     --mobile  "docs/v2/pages/01-homepage/Homepage — mobile.png" \
//     --out .page-check/01-homepage
//
// Writes to --out:
//   render-1280.png, render-390.png        full-page screenshots
//   desktop-N.png, mobile-N.png            side by side: MOCK (left) | RENDER (right), in chunks
//   report.json                            widths, overflow, H1, alt text, links
//
// Optional: --preview <draft-mode enable URL> opens it first, so unpublished Sanity drafts are
// checked (the draft cookie is also sent with the link checks).
// Prints a short summary. Needs Microsoft Edge or Google Chrome, and sharp (installed with Next.js).

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const require = createRequire(join(process.cwd(), "package.json"));
const sharp = require("sharp");

// ---------- args ----------
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, v, i, a) => (v.startsWith("--") ? [...acc, [v.slice(2), a[i + 1]]] : acc), []),
);
const url = args.url;
const out = resolve(args.out ?? ".page-check/page");
const mocks = { 1280: args.desktop, 390: args.mobile };
const widths = (args.widths ?? "360,390,767,768,1024,1280,1440").split(",").map(Number);
if (!url) {
  console.error("Missing --url");
  process.exit(1);
}
mkdirSync(out, { recursive: true });

// ---------- browser (Chrome DevTools Protocol over WebSocket) ----------
const browserPath = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => existsSync(p));
if (!browserPath) {
  console.error("No Edge/Chrome found");
  process.exit(1);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9400 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), "page-check-"));
const proc = spawn(
  browserPath,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"],
  { stdio: "ignore" },
);
let target;
for (let i = 0; i < 60 && !target; i++) {
  try {
    target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
  } catch {}
  if (!target) await sleep(250);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let msgId = 0;
const pending = {};
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending[m.id]) {
    pending[m.id](m);
    delete pending[m.id];
  }
};
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++msgId;
    pending[i] = r;
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.result?.value;

async function load(width) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send("Page.navigate", { url });
  await sleep(2500);
  // Load lazy images, make the sticky header static so full-page shots are clean.
  await evaluate(`document.querySelectorAll('img').forEach(i => i.loading = 'eager');
    document.querySelectorAll('header').forEach(h => h.style.position = 'static'); 1`);
  await sleep(1500);
}

await send("Page.enable");
let cookieHeader = "";
if (args.preview) {
  await send("Page.navigate", { url: args.preview });
  await sleep(6000);
  const { result } = await send("Network.getCookies", { urls: [url] });
  cookieHeader = (result?.cookies ?? []).map((c) => `${c.name}=${c.value}`).join("; ");
  console.log("Draft mode:", cookieHeader.includes("__prerender_bypass") ? "on" : "NOT on");
}
const report = { url, widths: [], links: [] };

// ---------- 1. Widths: overflow, H1, alt text ----------
for (const w of widths) {
  await load(w);
  const r = await evaluate(`(() => {
    const vw = ${w};
    // Elements wider than the screen that are NOT inside a horizontal scroller (those are allowed).
    const inScroller = (el) => { for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
    const over = [...document.querySelectorAll('body *')]
      .filter(e => e.getBoundingClientRect().right > vw + 0.5 && !inScroller(e))
      .slice(0, 5).map(e => e.tagName + '.' + String(e.className.baseVal ?? e.className).slice(0, 40));
    return {
      width: vw,
      scrollWidth: document.documentElement.scrollWidth,
      h1: document.querySelectorAll('h1').length,
      imagesWithoutAlt: [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length,
      overflowing: over,
      pageHeight: document.documentElement.scrollHeight,
    };
  })()`);
  report.widths.push(r);
}

// ---------- 2. Full-page screenshots at the mock widths ----------
async function fullShot(width, file) {
  await load(width);
  const h = await evaluate("document.documentElement.scrollHeight");
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: h, scale: 1 },
  });
  writeFileSync(file, Buffer.from(shot.result.data, "base64"));
}
await fullShot(1280, join(out, "render-1280.png"));
await fullShot(390, join(out, "render-390.png"));

// ---------- 3. Links ----------
await load(1280);
const links = await evaluate(`[...new Set([...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')))]`);
const ids = await evaluate(`[...document.querySelectorAll('[id]')].map(e => e.id)`);
const base = new URL(url);
for (const href of links) {
  if (href.startsWith("#")) {
    report.links.push({ href, status: ids.includes(href.slice(1)) ? "ok" : "MISSING ANCHOR" });
  } else if (href.startsWith("/")) {
    const res = await fetch(new URL(href, base), { redirect: "manual", headers: cookieHeader ? { cookie: cookieHeader } : {} }).catch(() => null);
    report.links.push({ href, status: res ? res.status : "ERROR" });
  } else {
    report.links.push({ href, status: "external" });
  }
}

ws.close();
proc.kill();

// ---------- 4. Side-by-side: MOCK | RENDER, scaled to a common width, in chunks ----------
const chunks = {};
for (const [w, mockPath] of Object.entries(mocks)) {
  if (!mockPath || !existsSync(mockPath)) continue;
  const name = Number(w) >= 768 ? "desktop" : "mobile";
  const colW = Number(w) >= 768 ? 640 : 390; // desktop shown at half size
  const mock = await sharp(mockPath).resize({ width: colW }).png().toBuffer();
  const render = await sharp(join(out, `render-${w}.png`)).resize({ width: colW }).png().toBuffer();
  const mh = (await sharp(mock).metadata()).height;
  const rh = (await sharp(render).metadata()).height;
  const H = Math.max(mh, rh);
  const full = await sharp({ create: { width: colW * 2 + 10, height: H, channels: 3, background: "#999999" } })
    .composite([
      { input: mock, top: 0, left: 0 },
      { input: render, top: 0, left: colW + 10 },
    ])
    .png()
    .toBuffer();
  const step = 1600;
  chunks[name] = [];
  for (let i = 0; i * step < H; i++) {
    const file = join(out, `${name}-${i}.png`);
    await sharp(full).extract({ left: 0, top: i * step, width: colW * 2 + 10, height: Math.min(step, H - i * step) }).toFile(file);
    chunks[name].push(file);
  }
  report[`${name}Heights`] = { mock: Math.round((mh * Number(w)) / colW), render: Math.round((rh * Number(w)) / colW) };
}
report.chunks = chunks;

// ---------- 5. Full-size section comparison (desktop): MOCK above | RENDER below ----------
// Sections are found by background colour bands at the left edge (white / off-white /
// navy / dark), then paired in order. Small differences only show at full size.
async function bands(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const cls = (y) => {
    let r = 0, g = 0, b = 0;
    for (const x of [4, 6, 8, 10, 12]) {
      const i = (y * info.width + x) * 3;
      r += data[i]; g += data[i + 1]; b += data[i + 2];
    }
    r /= 5; g /= 5; b /= 5;
    const sum = r + g + b;
    if (sum >= 757) return "white";
    if (sum >= 700) return "offwhite";
    if (b > r + 25) return "navy";
    return "dark";
  };
  const runs = [];
  for (let y = 0; y < info.height; y++) {
    const c = cls(y);
    if (runs.length && runs.at(-1).c === c) runs.at(-1).end = y + 1;
    else runs.push({ c, start: y, end: y + 1 });
  }
  // merge short runs (anti-aliasing, curves) into the previous band
  const merged = [];
  for (const r of runs) {
    if (merged.length && (r.end - r.start < 40 || merged.at(-1).c === r.c)) merged.at(-1).end = r.end;
    else merged.push({ ...r });
  }
  return { list: merged, width: info.width };
}
if (mocks[1280] && existsSync(mocks[1280])) {
  const mb = await bands(mocks[1280]);
  const rb = await bands(join(out, "render-1280.png"));
  const n = Math.min(mb.list.length, rb.list.length);
  report.sections = { mockBands: mb.list.map((b) => b.c), renderBands: rb.list.map((b) => b.c), files: [] };
  for (let i = 0; i < n; i++) {
    const m = mb.list[i], r = rb.list[i];
    const mh = m.end - m.start, rh = r.end - r.start;
    const a = await sharp(mocks[1280]).extract({ left: 0, top: m.start, width: Math.min(1280, mb.width), height: mh }).png().toBuffer();
    const b = await sharp(join(out, "render-1280.png")).extract({ left: 0, top: r.start, width: 1280, height: rh }).png().toBuffer();
    const file = join(out, `section-${i}-${m.c}.png`);
    await sharp({ create: { width: 1280, height: mh + rh + 12, channels: 3, background: "#ff00ff" } })
      .composite([{ input: a, top: 0, left: 0 }, { input: b, top: mh + 12, left: 0 }])
      .toFile(file);
    report.sections.files.push(file);
  }
}
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2));

// ---------- summary ----------
console.log(`Page check: ${url}`);
for (const r of report.widths) {
  const ok = r.scrollWidth <= r.width && r.h1 === 1 && r.imagesWithoutAlt === 0 && r.overflowing.length === 0;
  console.log(
    `${ok ? "ok  " : "FAIL"} ${String(r.width).padStart(4)}px  scrollWidth=${r.scrollWidth} h1=${r.h1} noAlt=${r.imagesWithoutAlt}` +
      (r.overflowing.length ? ` overflow=${r.overflowing.join(", ")}` : ""),
  );
}
const bad = report.links.filter((l) => !(l.status === "ok" || l.status === "external" || (l.status >= 200 && l.status < 400)));
console.log(`links: ${report.links.length} checked, ${bad.length} broken${bad.length ? ": " + bad.map((l) => `${l.href} (${l.status})`).join(", ") : ""}`);
for (const k of ["desktop", "mobile"]) {
  if (report[`${k}Heights`]) console.log(`${k} page height: mock ${report[`${k}Heights`].mock}px, render ${report[`${k}Heights`].render}px`);
  if (chunks[k]) console.log(`${k} comparison images (MOCK left | RENDER right):\n  ${chunks[k].join("\n  ")}`);
}
if (report.sections) {
  const same = report.sections.mockBands.join() === report.sections.renderBands.join();
  console.log(
    `full-size sections (MOCK above | RENDER below, magenta line between): ${same ? "band order matches" : "BAND ORDER DIFFERS, pair by eye"}` +
      `\n  mock:   ${report.sections.mockBands.join(" → ")}\n  render: ${report.sections.renderBands.join(" → ")}\n  ${report.sections.files.join("\n  ")}`,
  );
}
console.log(`report: ${join(out, "report.json")}`);
