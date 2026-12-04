// Render index.html to entry.png (1024x1024) with headless Chromium via playwright-core.
// Usage: node render.mjs [out.png]
import { chromium } from 'playwright-core';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] || join(here, 'entry.png');

// Locate the Playwright Chromium binary in the local cache.
function findChromium() {
  const cache = join(homedir(), '.cache', 'ms-playwright');
  for (const dir of readdirSync(cache).filter(d => d.startsWith('chromium'))) {
    for (const sub of ['chrome-linux/chrome', 'chrome-linux/headless_shell']) {
      const p = join(cache, dir, sub);
      if (existsSync(p)) return p;
    }
  }
  throw new Error('Chromium not found under ' + cache);
}

const browser = await chromium.launch({ executablePath: findChromium(), args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(here, 'index.html'));
await page.waitForTimeout(400);
await page.screenshot({ path: out, type: 'png' });
await browser.close();
console.log('wrote', out, statSync(out).size, 'bytes');
