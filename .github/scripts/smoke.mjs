#!/usr/bin/env node
// Post-deployment smoke test of the live site (docs/AUTONOMY.md). Usage: node smoke.mjs <url> <expected-sha>
// 1. Waits (bounded) until <url>version.json reports <expected-sha> (Pages / CDN propagation).
// 2. Checks the manifest, the service worker and the icons answer 200.
// 3. Loads the app in headless Chromium: no page errors, no console errors, no failed same-origin requests, the Home
//    path renders, a lesson opens, and the Puzzles tab renders.
// Exit 0 = healthy, 1 = not. Needs a global or local `playwright`.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import path from 'node:path';

const [rawUrl, sha] = process.argv.slice(2);
if (!rawUrl || !sha) {
  console.error('usage: node smoke.mjs <url> <expected-sha>');
  process.exit(2);
}
const url = rawUrl.endsWith('/') ? rawUrl : `${rawUrl}/`;
const problems = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try {
    return require('playwright');
  } catch {
    return require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
  }
}

async function get(u) {
  const res = await fetch(`${u}${u.includes('?') ? '&' : '?'}smoke=${Date.now()}`, { cache: 'no-store' });
  return res;
}

// 1. The intended release is live.
let live = '';
for (let i = 0; i < 40; i++) {
  try {
    const res = await get(`${url}version.json`);
    if (res.ok) live = String((await res.json()).sha ?? '');
  } catch {
    // retry
  }
  if (live === sha) break;
  await sleep(15_000);
}
if (live !== sha) problems.push(`version.json reports "${live || 'nothing'}", expected ${sha}`);

// 2. Critical resources.
for (const p of ['', 'manifest.webmanifest', 'sw.js', 'icons/icon-192.png', 'icons/icon-512.png']) {
  try {
    const res = await get(`${url}${p}`);
    if (!res.ok) problems.push(`${url}${p} answered ${res.status}`);
  } catch (e) {
    problems.push(`${url}${p} failed: ${e.message}`);
  }
}

// 3. The app runs in a browser.
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
  const origin = new URL(url).origin;
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console error: ${m.text()}`);
  });
  page.on('requestfailed', (r) => {
    if (r.url().startsWith(origin)) problems.push(`request failed: ${r.url()} (${r.failure()?.errorText})`);
  });
  page.on('response', (r) => {
    if (r.url().startsWith(origin) && r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
  const lessonButton = page.locator('[data-lesson-id] button').first();
  await lessonButton.waitFor({ timeout: 30_000 }).catch(() => problems.push('Home: no lesson on the path'));
  if (await lessonButton.count()) {
    await lessonButton.click();
    // The lesson player replaces the path.
    await page
      .waitForFunction(() => document.querySelectorAll('[data-lesson-id]').length === 0, null, { timeout: 30_000 })
      .catch(() => problems.push('the first lesson did not open'));
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
  }
  const puzzles = page.getByRole('button', { name: /puzzles|câu đố/i }).first();
  if (await puzzles.count()) {
    await puzzles.click();
    await page.waitForTimeout(1_000);
  } else {
    problems.push('no Puzzles tab');
  }
} finally {
  await browser.close();
}

if (problems.length) {
  console.error(`SMOKE FAILED for ${url} (${sha}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`SMOKE PASSED for ${url} (${sha})`);
